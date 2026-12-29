import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const MANIFEST = 'app/publications-approved.json';
const LOGO = 'public/images/vantaa-yhdessa-virallinen-logo.jpeg';
const LOGO_HASH = 'a2b593780eef3c84a8588c328c0d6e0513ada8da5f9f28307bd22b850f5c0986';
const PROFILE = 'default';
const INSTAGRAM = 'vantaayhdessary';
const FACEBOOK_PAGE = '2090160381080782';
const API = 'https://api.upload-post.com/api';
const MAX_BYTES = 8 * 1024 * 1024;
const hash = data => createHash('sha256').update(data).digest('hex');
const invariant = (ok, message) => { if (!ok) throw new Error(message); };
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const manifestAt = root => JSON.parse(readFileSync(resolve(root, MANIFEST), 'utf8'));

export function validateManifest(records, root = process.cwd()) {
  invariant(Array.isArray(records), 'Julkaisulistan on oltava taulukko.');
  invariant(hash(readFileSync(resolve(root, LOGO))) === LOGO_HASH, 'Virallinen logo ei vastaa hyväksyttyä alkuperäistä.');
  const ids = new Set();
  for (const p of records) {
    invariant(p && typeof p === 'object' && !Array.isArray(p), 'Virheellinen julkaisu.');
    invariant(/^[a-z0-9][a-z0-9-]{2,79}$/.test(p.id || ''), 'Julkaisutunnus puuttuu tai on virheellinen.');
    invariant(!ids.has(p.id), 'Sama julkaisutunnus on kahdesti.');
    ids.add(p.id);
    invariant(p.approved === true && p.brandChecked === true, 'Hyväksyntä ja visuaalinen logotarkistus vaaditaan.');
    invariant(p.logoSha256 === LOGO_HASH, 'Väärä logoversio.');
    invariant(typeof p.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.date) &&
      !Number.isNaN(Date.parse(p.date)) && new Date(p.date).toISOString().slice(0,10) === p.date, 'Päiväys on virheellinen.');
    invariant(typeof p.title === 'string' && p.title.trim() && p.title.length <= 160, 'Otsikko puuttuu tai on liian pitkä.');
    invariant(typeof p.caption === 'string' && p.caption.trim() && p.caption.length <= 2200, 'Kuvatekstin on oltava 1–2200 merkkiä.');
    invariant(!/\bnurku(n|ssa|lle|sta)?\b/i.test([p.title,p.caption,p.summary||''].join(' ')), 'Nurkun toimintaa ei julkaista yhdistyksen nimissä.');
    invariant(typeof p.summary === 'string' && p.summary.trim() && p.summary.length <= 2200, 'Kotisivun kuvaus puuttuu.');
    invariant(typeof p.image === 'string' && /^\/images\/[a-z0-9][a-z0-9._-]+\.(jpg|jpeg|png)$/i.test(p.image), 'Julisteen on oltava paikallinen kuva.');
    invariant(p.image !== '/images/vantaa-yhdessa-virallinen-logo.jpeg', 'Valitse valmis juliste, ei pelkkää logoa.');
    const path = resolve(root, 'public' + p.image);
    const st = statSync(path);
    invariant(st.isFile() && st.size > 0 && st.size <= MAX_BYTES, 'Julisteen koko on virheellinen (enintään 8 Mt).');
    const data = readFileSync(path);
    invariant(hash(data) === p.imageSha256, 'Juliste on muuttunut visuaalisen tarkistuksen jälkeen.');
    invariant((data[0] === 255 && data[1] === 216 && data[2] === 255) ||
      data.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])), 'Juliste ei ole JPEG- tai PNG-kuva.');
  }
  return records;
}

export function onlyNewRecords(before, current) {
  const prior = new Set(before.map(p => p.id));
  const added = current.filter(p => !prior.has(p.id));
  invariant(added.length <= 1, 'Lisää vain yksi uusi hyväksytty julkaisu kerrallaan.');
  return added;
}

export function verifyAccount(info, profile) {
  const quota = info.api_usage;
  invariant(info.success === true && String(info.plan).toLowerCase() === 'default' &&
    info.auto_upgrade_enabled === false, 'Julkaisu pysäytetty: maksuton Default-tili ja poiskytketty automaattipäivitys vaaditaan.');
  invariant(quota && quota.limit === 10 && Number.isInteger(quota.remaining), 'Maksuttoman käyttörajan vahvistus epäonnistui.');
  invariant(profile.success === true, 'Yhdistyksen profiilia ei saatu varmennettua.');
  const p = profile.profile, s = p?.social_accounts;
  invariant(p?.username === PROFILE || p?.profile_username === PROFILE || !p?.username, 'Väärä julkaisuprofiili.');
  invariant(s?.instagram && (s.instagram.handle || s.instagram.username) === INSTAGRAM && s.instagram.reauth_required !== true, 'Instagram-yhteys puuttuu tai on väärä.');
  invariant(s?.facebook && s.facebook.reauth_required !== true && String(p.facebook_page_id) === FACEBOOK_PAGE, 'Vantaa yhdessä ry:n Facebook-sivu ei ole valittuna.');
  return quota.remaining;
}

async function request(path, { method = 'GET', body, allowNotFound = false, apiKey } = {}) {
  const response = await fetch(API+path, {
    method, body, headers: { Authorization: 'Apikey '+apiKey, Accept: 'application/json' },
    signal: AbortSignal.timeout(60000),
    redirect: 'error',
  });
  const result = await response.json().catch(() => null);
  if (allowNotFound && response.status === 404) return null;
  invariant(response.ok && result && typeof result === 'object', `Upload-Post vastasi HTTP ${response.status}. Julkaisua ei toisteta automaattisesti.`);
  return result;
}

async function preflight(apiKey) {
  const [info, profile] = await Promise.all([
    request('/uploadposts/me',{apiKey}),
    request('/uploadposts/users/'+PROFILE,{apiKey}),
  ]);
  return verifyAccount(info,profile);
}

function resultsOk(result) {
  return ['instagram','facebook'].every(platform => result.results?.[platform]?.success === true && result.results[platform]?.skipped !== true);
}

function summarize(result) {
  for (const platform of ['instagram','facebook']) {
    const item = result.results?.[platform];
    console.log(platform+': '+(item?.success === true && !item.skipped ? 'julkaistu' : 'ei vahvistettu'));
  }
}

async function publish(post, apiKey) {
  // Stable request ID + read-first check: on a retry never submit the same
  // publication again if the provider already has the request.
  const id = hash('vantaa-yhdessa/'+post.id).slice(0,32);
  const statusPath = '/uploadposts/status?request_id='+id;
  let result = await request(statusPath,{apiKey,allowNotFound:true});
  if (result === null) {
    const remaining = await preflight(apiKey);
    invariant(remaining >= 2, 'Käyttöraja: Instagramiin ja Facebookiin tarvitaan kaksi maksutonta julkaisua. Mitään ei lähetetty.');
    const localPath = resolve('public'+post.image);
    const photo = readFileSync(localPath);
    const mime = photo[0] === 255 ? 'image/jpeg' : 'image/png';
    const form = new FormData();
    form.append('user',PROFILE);
    form.append('platform[]','instagram');
    form.append('platform[]','facebook');
    form.append('facebook_page_id', FACEBOOK_PAGE);
    form.append('title',post.caption);
    form.append('photos[]',new Blob([photo],{type:mime}),post.image.split('/').pop());
    form.append('async_upload','true');
    form.append('request_id',id);
    form.append('external_id',post.id);
    result = await request('/upload_photos',{method:'POST',body:form,apiKey});
    invariant(result.success === true, 'Lähetys hylättiin. Tarkista julkaisutilanne ennen mahdollista uutta yritystä.');
    if (result.request_id) invariant(result.request_id === id,'Palvelu palautti odottamattoman tunnisteen: keskeytetty kaksoisjulkaisun estämiseksi.');
    if (resultsOk(result)) { summarize(result); return; }
  } else console.log('Julkaisun tunniste löytyi jo; tarkistetaan aiempi tila, ei uutta lähetystä.');
  for(let i=0;i<60;i++){
    if(resultsOk(result)){summarize(result);return;}
    if(['completed','failed','retryable','pending_approval','draft','rejected','withdrawn','expired'].includes(result.status)){
      summarize(result);
      throw new Error('Kaikkia somejulkaisuja ei vahvistettu. Tarkista Upload-Post; automaatio ei lähetä uudelleen.');
    }
    await sleep(10000);
    result = await request(statusPath,{apiKey});
  }
  throw new Error('Julkaisutilanne ei valmistunut ajoissa. Tarkista Upload-Post, älä lähetä samaa julkaisua uudelleen.');
}

async function main(){
  const current=validateManifest(manifestAt(process.cwd()));
  const mode=process.argv[2]||'--validate';
  if(mode==='--validate'){console.log('Julkaisulista ja virallinen logo hyväksytty. Ei verkkokutsuja.');return;}
  const apiKey=process.env.UPLOAD_POST_API_KEY;
  if(mode==='--check'){invariant(apiKey,'UPLOAD_POST_API_KEY puuttuu. Julkaisua ei lähetetty.');const remaining=await preflight(apiKey);console.log('Maksuton tili ja molemmat oikeat somekanavat vahvistettu. Jäljellä '+remaining+'/10 julkaisukertaa. Testissä ei julkaistu mitään.');return;}
  invariant(mode==='--push','Tuntematon toimintatila.');
  const event=JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,'utf8'));
  invariant(event.ref==='refs/heads/main' && /^[a-f0-9]{40}$/.test(event.before||'') && !/^0+$/.test(event.before),'Julkaisu sallitaan vain hyväksytystä main-haaran päivityksestä.');
  if(!current.length){console.log('Julkaisulista on tyhjä. Mitään ei lähetetty.');return;}
  const previous=JSON.parse(execFileSync('git',['show',event.before+':'+MANIFEST],{encoding:'utf8'}));
  const added=onlyNewRecords(previous,current);
  if(!added.length){console.log('Ei uutta julkaisutunnusta. Mitään ei lähetetty.');return;}
  // Future dated content must be kept in the draft branch, not main.
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Helsinki',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  invariant(added[0].date===today,'Julkaisupäivä ei ole tänään Suomen aikaa. Mitään ei lähetetty.');
  invariant(apiKey,'UPLOAD_POST_API_KEY puuttuu. Julkaisua ei lähetetty.');
  await publish(added[0],apiKey);
}
if(process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error=>{console.error(error.message);process.exitCode=1;});
}
