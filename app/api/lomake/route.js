import { forms, validate, toText } from "../../lib/forms";

// Lomakkeet lähetetään Resend-palvelun kautta osoitteeseen info@vantaayhdessary.fi. Sivusto ei tallenna tietoja.
// Vercelin ympäristömuuttuja RESEND_API_KEY. Ilman sitä lomake avautuu kävijän omaan sähköpostiin.
// Kun oma verkkotunnus on vahvistettu Resendissä, aseta lisäksi FORM_FROM.
const TO = "info@vantaayhdessary.fi";
const FROM = process.env.FORM_FROM || "Kotisivun lomake <onboarding@resend.dev>";
const reply = (status, state) => Response.json({ state }, { status, headers: { "Cache-Control": "no-store" } });

async function sendMail(subject, text, replyTo) {
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST", signal: AbortSignal.timeout(10000),
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [TO], subject, text, ...(replyTo && { reply_to: replyTo }) }),
  });
  if (!sent.ok) throw new Error(`Resend ${sent.status}`);
}
const isEmail = (value) => typeof value === "string" && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(value);

export async function POST(request) {
  const origin = request.headers.get("origin");
  let sameSite = false;
  try { sameSite = Boolean(origin) && new URL(origin).host === request.headers.get("host"); } catch { /* Virheellinen Origin hylätään. */ }
  if (!sameSite) return reply(403, "forbidden");

  const raw = await request.text();
  if (raw.length > 12000) return reply(413, "invalid");
  let body;
  try { body = JSON.parse(raw); } catch { return reply(400, "invalid"); }
  const form = Object.hasOwn(forms, body?.form) ? forms[body.form] : null;
  if (!form || !body.values || typeof body.values !== "object") return reply(400, "invalid");
  // Roskapostisuoja: ihmiselle näkymätön kenttä ja liian nopea täyttö.
  if (body.website || !(Number(body.elapsed) > 2500)) return reply(400, "invalid");

  const { clean, errors } = validate(form.fields, body.values);
  if (errors.length) return reply(422, "invalid");

  if (!process.env.RESEND_API_KEY) return reply(503, "email");
  try {
    await sendMail(form.subject, toText(form.fields, clean), [clean.sahkoposti, clean.yhteys, clean.vastaus].find(isEmail));
    return reply(200, "sent");
  } catch (error) {
    // Lokiin vain virheen tyyppi, ei lomakkeen sisältöä.
    console.error("Lomakkeen lähetys epäonnistui:", error.message);
    return reply(502, "email");
  }
}
