const fs=require('node:fs');
const assert=require('node:assert/strict');
const sitemap=fs.readFileSync('sitemap.xml','utf8');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(urls).size,urls.length,'Duplicate sitemap URL');
for(const url of urls){const u=new URL(url);assert.equal(u.origin,'https://sangkarakarya.my.id');const file='.'+u.pathname+'index.html';assert.ok(fs.existsSync(file),file);if(u.pathname.startsWith('/blog/')){const html=fs.readFileSync(file,'utf8');assert.ok(html.includes('rel="canonical" href="'+url+'"'));assert.equal((html.match(/<h1>/g)||[]).length,1);for(const m of html.matchAll(/href="(\/(?!\/)[^"#?]*\/)(?:#[^"]*)?"/g))assert.ok(fs.existsSync('.'+m[1]+'index.html'),m[1]);}}
console.log('Validated '+urls.length+' sitemap URLs');
