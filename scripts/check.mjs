import fs from 'fs';
const must=['src/app/admin/page.js','src/app/admin/login/page.js','src/app/admin/orders/page.js','src/app/admin/messages/page.js','src/app/admin/blog/page.js','src/app/admin/services/page.js','src/app/admin/packages/page.js','src/app/admin/promotions/page.js','src/app/admin/audit/page.js','src/lib/db.js','src/lib/auth.js','src/lib/store.js','src/lib/blocks.js','src/app/page.js','src/app/projects/page.js','src/app/services/page.js','src/app/pricing/page.js','src/app/about/page.js','src/app/contact/page.js','src/app/privacy/page.js','src/app/terms/page.js','src/app/blog/page.js','src/app/blog/[slug]/page.js','src/app/services/[slug]/page.js','src/lib/blog.js','src/app/sitemap.js','src/app/robots.js'];
for(const f of must){if(!fs.existsSync(f))throw new Error('missing '+f)}
const all=must.map(f=>fs.readFileSync(f,'utf8')).join(' ');
for(const s of ['Botonex','Rahat Hussain','rahathussain.projects@gmail.com','$249','$50/month','$120/month','$1,249','MERN Stack']) if(!all.includes(s)&&!fs.readFileSync('src/lib/data.js','utf8').includes(s)) throw new Error('missing '+s);
console.log('checks passed',must.length);

const data=fs.readFileSync('src/lib/data.js','utf8');
if(data.includes('al-qayim-trust.vercel.app'))throw new Error('Al Qayim live link must stay removed');
for(const s of ['cdn.simpleicons.org','TypeScript','WordPress','Shopify','Figma','Google Analytics'])if(!data.includes(s))throw new Error('missing tool '+s);
console.log('luxury framework checks passed');
const data2=fs.readFileSync('src/lib/data.js','utf8');
if(data2.includes('$149')||data2.includes('$375'))throw new Error('old SEO prices must be gone');
for(const s of ['$50/month','$120/month','20–30 quality articles','60 quality articles'])if(!data2.includes(s))throw new Error('missing pricing '+s);
if(!fs.readFileSync('src/app/robots.js','utf8').includes('/admin/'))throw new Error('robots must disallow admin');
console.log('commercial pricing + admin checks passed');
