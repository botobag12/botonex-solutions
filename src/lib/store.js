import {getDb} from "./db.js";
import {services as seedServices,websitePackages,seoPlans} from "./data.js";
import {posts as seedPosts} from "./blog.js";
import {validateBlocks} from "./blocks.js";

const parse=(s,f)=>{try{return JSON.parse(s);}catch{return f;}};
let seeded=false;
export function seed(){
 if(seeded)return;seeded=true;const db=getDb();
 const insS=db.prepare("INSERT OR IGNORE INTO services(slug,title,desc,deliverables_json,outcomes_json,sort) VALUES(?,?,?,?,?,?)");
 seedServices.forEach((s,i)=>insS.run(s.slug,s.title,s.desc,JSON.stringify(s.deliverables),JSON.stringify(s.outcomes),i));
 const insP=db.prepare("INSERT OR IGNORE INTO packages(kind,name,price_label,period,for_text,items_json,featured,sort) VALUES(?,?,?,?,?,?,?,?)");
 websitePackages.forEach((p,i)=>insP.run("website",p.name,p.price,"",p.for,JSON.stringify(p.items),p.featured?1:0,i));
 seoPlans.forEach((p,i)=>insP.run("seo",p.name,p.price,p.duration,"",JSON.stringify(p.items),p.featured?1:0,i));
 const insB=db.prepare("INSERT OR IGNORE INTO blog_posts(slug,title,excerpt,category,status,published_at,blocks_json) VALUES(?,?,?,?,?,?,?)");
 for(const p of seedPosts){
  const blocks=[];for(const [h,t] of p.body){blocks.push({type:"heading",level:2,text:h},{type:"paragraph",text:t});}
  insB.run(p.slug,p.title,p.excerpt,p.category,"published",p.date,JSON.stringify(blocks));
 }
 const promo=db.prepare("SELECT COUNT(*) c FROM promotions").get().c;
 if(!promo)db.prepare("INSERT INTO promotions(title,body,cta_label,cta_url,slot,priority) VALUES(?,?,?,?,?,?)")
  .run("SEO Starter — $50/month","20–30 quality articles per month with technical SEO fixes and a monthly Search Console report. 60 articles per month for $120 on SEO Growth. No ranking guarantees, just scoped, measured work.","See SEO pricing","/pricing","home",10);
}
function db(){seed();return getDb();}
export function audit(actor,action,entity="",entityId="",detail=""){
 try{getDb().prepare("INSERT INTO audit_events(actor,action,entity,entity_id,detail) VALUES(?,?,?,?,?)").run(actor,action,entity,String(entityId),String(detail).slice(0,500));}catch{}
}
// Public reads (fall back to static seed data if the DB is unavailable)
export function getServices(){try{return db().prepare("SELECT * FROM services WHERE active=1 ORDER BY sort,id").all()
 .map(r=>({...r,deliverables:parse(r.deliverables_json,[]),outcomes:parse(r.outcomes_json,[])}));}
 catch{return seedServices;}}
export function getService(slug){return getServices().find(s=>s.slug===slug)||null;}
export function getPackages(kind){try{return db().prepare("SELECT * FROM packages WHERE kind=? AND active=1 ORDER BY sort,id").all(kind)
 .map(r=>({name:r.name,price:r.price_label,duration:r.period,for:r.for_text,items:parse(r.items_json,[]),featured:!!r.featured}));}
 catch{return kind==="seo"?seoPlans:websitePackages;}}
export function getPosts(){try{return db().prepare("SELECT * FROM blog_posts WHERE status='published' AND (published_at='' OR published_at<=date('now')) ORDER BY published_at DESC,id DESC").all()
 .map(mapPost);}catch{return seedPosts.map(p=>({...p,blocks:p.body.flatMap(([h,t])=>[{type:"heading",level:2,text:h},{type:"paragraph",text:t}])}));}}
export function getPost(slug){return getPosts().find(p=>p.slug===slug)||null;}
function mapPost(r){const blocks=parse(r.blocks_json,[]);
 const words=JSON.stringify(blocks).split(/\s+/).length;
 return{...r,blocks,date:r.published_at||r.created_at?.slice(0,10),read:`${Math.max(1,Math.round(words/220))} min read`};}
export function getPromotions(slot){try{return db().prepare(`SELECT * FROM promotions WHERE active=1 AND slot=?
 AND (starts_at='' OR starts_at<=datetime('now')) AND (ends_at='' OR ends_at>=datetime('now')) ORDER BY priority DESC,id DESC`).all(slot);}catch{return[];}}
// Admin reads
export const adminList={
 orders:()=>db().prepare("SELECT * FROM orders ORDER BY id DESC").all(),
 messages:()=>db().prepare("SELECT * FROM messages ORDER BY id DESC").all(),
 posts:()=>db().prepare("SELECT * FROM blog_posts ORDER BY id DESC").all(),
 services:()=>db().prepare("SELECT * FROM services ORDER BY sort,id").all(),
 packages:()=>db().prepare("SELECT * FROM packages ORDER BY kind,sort,id").all(),
 promotions:()=>db().prepare("SELECT * FROM promotions ORDER BY priority DESC,id DESC").all(),
 audit:()=>db().prepare("SELECT * FROM audit_events ORDER BY id DESC LIMIT 200").all(),
};
export function dashboardStats(){const d=db();const one=q=>d.prepare(q).get().c;
 return{orders:one("SELECT COUNT(*) c FROM orders"),activeOrders:one("SELECT COUNT(*) c FROM orders WHERE status IN ('confirmed','in_progress','review')"),
  newMessages:one("SELECT COUNT(*) c FROM messages WHERE status='new'"),
  publishedPosts:one("SELECT COUNT(*) c FROM blog_posts WHERE status='published'"),
  draftPosts:one("SELECT COUNT(*) c FROM blog_posts WHERE status='draft'"),
  outstandingCents:one("SELECT COALESCE(SUM(MAX(total_cents-paid_cents,0)),0) c FROM orders WHERE status NOT IN ('cancelled')"),
  paidCents:one("SELECT COALESCE(SUM(paid_cents),0) c FROM orders")};}
export function saveMessage({name,email,subject,body}){
 const info=db().prepare("INSERT INTO messages(name,email,subject,body) VALUES(?,?,?,?)").run(name,email,subject,body);
 return Number(info.lastInsertRowid);
}
export {validateBlocks};
