import fs from 'fs';
import path from 'path';
import os from 'os';

const candidates = [
  path.join(process.env.APPDATA || '', 'com.vercel.cli', 'Data', 'auth.json'),
  path.join(os.homedir(), '.vercel', 'auth.json'),
];
const authPath = candidates.find((p) => p && fs.existsSync(p));
if (!authPath) {
  console.error('NOT_LOGGED_IN');
  process.exit(1);
}
const { token } = JSON.parse(fs.readFileSync(authPath, 'utf8'));
const headers = { Authorization: `Bearer ${token}` };

const projsRes = await fetch('https://api.vercel.com/v9/projects', { headers });
const projs = await projsRes.json();
const proj = (projs.projects || []).find((p) => p.name.toLowerCase().includes('vidvisual'));
if (!proj) {
  console.error('PROJECT_NOT_FOUND');
  process.exit(1);
}

const domRes = await fetch(`https://api.vercel.com/v9/projects/${proj.id}/domains`, { headers });
const doms = await domRes.json();
console.log('=== VERCEL DOMAINS ===');
console.log(JSON.stringify((doms.domains || []).map((d) => ({
  name: d.name,
  redirect: d.redirect,
  redirectStatusCode: d.redirectStatusCode,
  verified: d.verified,
})), null, 2));

const fwRes = await fetch(`https://api.vercel.com/v1/security/firewall/config/active?projectId=${proj.id}`, { headers });
const fw = fwRes.ok ? await fwRes.json() : await fwRes.text();
console.log('=== VERCEL FIREWALL ===');
console.log(JSON.stringify({
  firewallEnabled: fw.firewallEnabled,
  managedRules: fw.managedRules,
  rules: fw.rules,
  ips: fw.ips,
  projectSecurity: proj.security,
}, null, 2));

const googlebotHeaders = { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' };
for (const url of [
  'https://vidvisual.xyz/',
  'https://vidvisual.xyz/robots.txt',
  'https://vidvisual.xyz/sitemap.xml',
  'https://www.vidvisual.xyz/',
  'https://www.vidvisual.xyz/sitemap.xml',
]) {
  const r = await fetch(url, { headers: googlebotHeaders, redirect: 'manual' });
  console.log('Googlebot check:', url, '->', r.status, r.headers.get('location') || '', r.headers.get('content-type') || '');
  if (url === 'https://vidvisual.xyz/sitemap.xml' && r.ok) {
    const body = await r.text();
    console.log('sitemap.xml length:', body.length, 'first 300 chars:\n', body.slice(0, 300));
  }
  if (url === 'https://vidvisual.xyz/robots.txt' && r.ok) {
    const body = await r.text();
    console.log('robots.txt:\n', body);
  }
}
