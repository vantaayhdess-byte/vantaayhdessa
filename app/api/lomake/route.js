import { forms, validate, toText } from "../../lib/forms";

// Lomakkeet lähetetään yhdistyksen omaan Microsoft 365 -postilaatikkoon. Sivusto ei tallenna tietoja.
// Vercelin ympäristömuuttujat: MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET ja MS_MAILBOX.
const reply = (status, state) => Response.json({ state }, { status, headers: { "Cache-Control": "no-store" } });

async function sendMail(subject, text) {
  const { MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET, MS_MAILBOX } = process.env;
  const signal = AbortSignal.timeout(10000);
  const auth = await fetch(`https://login.microsoftonline.com/${MS_TENANT_ID}/oauth2/v2.0/token`, {
    method: "POST", signal,
    body: new URLSearchParams({ client_id: MS_CLIENT_ID, client_secret: MS_CLIENT_SECRET, scope: "https://graph.microsoft.com/.default", grant_type: "client_credentials" }),
  });
  if (!auth.ok) throw new Error(`token ${auth.status}`);
  const { access_token } = await auth.json();
  const sent = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(MS_MAILBOX)}/sendMail`, {
    method: "POST", signal,
    headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ message: { subject, body: { contentType: "Text", content: text }, toRecipients: [{ emailAddress: { address: MS_MAILBOX } }] }, saveToSentItems: false }),
  });
  if (!sent.ok) throw new Error(`sendMail ${sent.status}`);
}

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

  const ready = ["MS_TENANT_ID", "MS_CLIENT_ID", "MS_CLIENT_SECRET", "MS_MAILBOX"].every((key) => process.env[key]);
  if (!ready) return reply(503, "email");
  try {
    await sendMail(form.subject, toText(form.fields, clean));
    return reply(200, "sent");
  } catch (error) {
    // Lokiin vain virheen tyyppi, ei lomakkeen sisältöä.
    console.error("Lomakkeen lähetys epäonnistui:", error.message);
    return reply(502, "email");
  }
}
