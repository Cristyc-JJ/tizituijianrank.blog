const HOST = 'tizituijianrank.blog';
const KEY = '63f5aadf507c42e090fca6bf353f7662';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const keyRes = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(10000) });
const keyText = (await keyRes.text()).trim();
if (!keyRes.ok || keyText !== KEY) {
  console.error(`Key file not ready: status=${keyRes.status}, body="${keyText}"`);
  process.exit(1);
}

const smRes = await fetch(`https://${HOST}/sitemap.xml`, { signal: AbortSignal.timeout(10000) });
const smXml = await smRes.text();
const urlList = [...smXml.matchAll(/<loc>(.*?)<\/loc>/gi)].map(m => m[1].trim()).filter(Boolean);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(15000)
});

const body = await res.text();
console.log(JSON.stringify({ status: res.status, ok: res.ok, submittedCount: urlList.length, response: body || '(empty)' }, null, 2));
if (!res.ok) process.exit(1);
