import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const root = 'dist';
const expected = ['index.html','about/index.html','services/index.html','contact/index.html','privacy/index.html','404.html','services/product-registration/index.html','services/agricultural-inputs/index.html','services/business-development/index.html','services/import-market-access/index.html','services/technical-support/index.html'];
for(const path of expected){
 const file = join(root,path); assert.ok(existsSync(file), 'Missing '+path);
 const html = readFileSync(file,'utf8'); assert.equal((html.match(/<h1[ >]/gi)||[]).length,1,'Heading '+path);
 assert.ok(!html.includes('agrotech-consultancy.pages.dev'),'Old hosting URL '+path);
 assert.ok(html.includes('mailto:agrobridgeconsultancy@gmail.com'),'Missing email '+path);
 assert.ok(html.includes('tel:+251928234423'),'Missing phone '+path);
 for(const m of html.matchAll(/(?:href|src)="(\/[^\"#?]*)(?:[?#][^\"]*)?"/g)) {const prefix = process.env.GITHUB_PAGES === 'true' ? '/Agrotech-Consultancy' : ''; const raw=m[1]; if(prefix) assert.ok(raw.startsWith(prefix+'/'), 'Missing base path '+raw); const p=prefix ? raw.slice(prefix.length) : raw;assert.ok(existsSync(join(root,p))||existsSync(join(root,p,'index.html')), 'Broken link '+path+' -> '+p);}
}
assert.ok(existsSync(join(root,'robots.txt')));assert.ok(existsSync(join(root,'sitemap.xml')));
console.log('Verified '+expected.length+' pages, internal links, and SEO endpoints.');
