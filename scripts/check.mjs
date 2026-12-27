import fs from 'fs';
const must=['src/app/page.js','src/app/projects/page.js','src/app/services/page.js','src/app/pricing/page.js','src/app/about/page.js','src/app/contact/page.js','src/app/privacy/page.js','src/app/terms/page.js','src/app/sitemap.js','src/app/robots.js'];
for(const f of must){if(!fs.existsSync(f))throw new Error('missing '+f)}
const all=must.map(f=>fs.readFileSync(f,'utf8')).join(' ');
for(const s of ['Botonex','Rahat Hussain','rahathussain.projects@gmail.com','$249','$149','$375','$1,249','MERN Stack']) if(!all.includes(s)&&!fs.readFileSync('src/lib/data.js','utf8').includes(s)) throw new Error('missing '+s);
console.log('checks passed',must.length);
