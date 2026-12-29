"use server";
import {cookies,headers} from "next/headers";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {getDb} from "../../lib/db";
import {seed,audit} from "../../lib/store";
import {validateBlocks} from "../../lib/blocks";
import {adminConfigured,adminEmails,verifyPassword,createSession,verifySession,verifyCsrf,loginRateLimited,recordLoginFailure} from "../../lib/auth";

const s=(fd,k,max=2000)=>String(fd.get(k)||"").trim().slice(0,max);
const n=(fd,k)=>{const v=Number(fd.get(k));return Number.isFinite(v)?v:0;};
const cents=(fd,k)=>Math.max(0,Math.round(n(fd,k)*100));
const lines=(fd,k)=>s(fd,k,4000).split("\n").map(x=>x.trim()).filter(Boolean);
const slugify=v=>v.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,120);

export async function currentAdmin(){
 const token=(await cookies()).get("botonex_admin")?.value;
 return verifySession(token);
}
async function guard(fd){
 const token=(await cookies()).get("botonex_admin")?.value;
 const admin=verifySession(token);
 if(!admin)redirect("/admin/login");
 if(!verifyCsrf(token,s(fd,"csrf",200)))throw new Error("Invalid CSRF token. Reload the page and try again.");
 seed();return admin;
}
function done(path){revalidatePath("/","layout");redirect(path);}

export async function login(fd){
 const email=s(fd,"email",200).toLowerCase(),password=String(fd.get("password")||"");
 const ip=(await headers()).get("x-forwarded-for")?.split(",")[0]||"local";
 if(!adminConfigured())redirect("/admin/login?error=not-configured");
 if(loginRateLimited(ip+email))redirect("/admin/login?error=rate-limited");
 const ok=adminEmails().includes(email)&&verifyPassword(password,process.env.BOTONEX_ADMIN_PASSWORD_HASH);
 if(!ok){recordLoginFailure(ip+email);audit(email||"unknown","login_failed","admin");redirect("/admin/login?error=invalid");}
 const jar=await cookies();
 jar.set("botonex_admin",createSession(email),{httpOnly:true,sameSite:"lax",path:"/",maxAge:8*3600,secure:process.env.NODE_ENV==="production"&&(process.env.NEXT_PUBLIC_SITE_URL||"").startsWith("https://")});
 audit(email,"login","admin");redirect("/admin");
}
export async function logout(fd){
 const admin=await guard(fd);audit(admin.email,"logout","admin");
 (await cookies()).delete("botonex_admin");redirect("/admin/login");
}
// Orders / projects (manual payment tracking only — no payment processing)
export async function saveOrder(fd){const admin=await guard(fd);const db=getDb();const id=n(fd,"id");
 const vals=[s(fd,"customer_name",200),s(fd,"customer_email",200),s(fd,"package_name",200),s(fd,"service_slug",120),
  cents(fd,"total"),cents(fd,"paid"),s(fd,"currency",10)||"USD",s(fd,"status",30),s(fd,"payment_status",30),
  Math.max(0,n(fd,"progress_done")),Math.max(0,n(fd,"progress_total")),s(fd,"notes",4000),s(fd,"due_date",20)];
 if(!vals[0]||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(vals[1]))throw new Error("Customer name and a valid email are required.");
 if(id){db.prepare(`UPDATE orders SET customer_name=?,customer_email=?,package_name=?,service_slug=?,total_cents=?,paid_cents=?,currency=?,status=?,payment_status=?,progress_done=?,progress_total=?,notes=?,due_date=?,updated_at=datetime('now') WHERE id=?`).run(...vals,id);
  audit(admin.email,"update","order",id);}else{
  const info=db.prepare(`INSERT INTO orders(customer_name,customer_email,package_name,service_slug,total_cents,paid_cents,currency,status,payment_status,progress_done,progress_total,notes,due_date) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(...vals);
  audit(admin.email,"create","order",Number(info.lastInsertRowid));}
 done("/admin/orders");}
export async function deleteOrder(fd){const admin=await guard(fd);const id=n(fd,"id");
 getDb().prepare("DELETE FROM orders WHERE id=?").run(id);audit(admin.email,"delete","order",id);done("/admin/orders");}
// Messages
export async function setMessageStatus(fd){const admin=await guard(fd);const id=n(fd,"id");
 getDb().prepare("UPDATE messages SET status=? WHERE id=?").run(s(fd,"status",20),id);
 audit(admin.email,"status","message",id,s(fd,"status",20));done("/admin/messages");}
export async function deleteMessage(fd){const admin=await guard(fd);const id=n(fd,"id");
 getDb().prepare("DELETE FROM messages WHERE id=?").run(id);audit(admin.email,"delete","message",id);done("/admin/messages");}
// Blog (structured blocks)
export async function savePost(fd){const admin=await guard(fd);const db=getDb();const id=n(fd,"id");
 const title=s(fd,"title",300);if(!title)throw new Error("Title is required.");
 const slug=slugify(s(fd,"slug",120)||title);if(!slug)throw new Error("A valid slug is required.");
 const blocks=JSON.stringify(validateBlocks(s(fd,"blocks",60000)));
 const vals=[slug,title,s(fd,"excerpt",600),s(fd,"category",80)||"Technical SEO",s(fd,"tags",300),s(fd,"author",120)||"Rahat Hussain",
  s(fd,"status",20),s(fd,"published_at",20),blocks,s(fd,"seo_title",300),s(fd,"seo_desc",600)];
 try{
  if(id){db.prepare(`UPDATE blog_posts SET slug=?,title=?,excerpt=?,category=?,tags=?,author=?,status=?,published_at=?,blocks_json=?,seo_title=?,seo_desc=?,updated_at=datetime('now') WHERE id=?`).run(...vals,id);
   audit(admin.email,"update","blog_post",id,slug);}
  else{const info=db.prepare(`INSERT INTO blog_posts(slug,title,excerpt,category,tags,author,status,published_at,blocks_json,seo_title,seo_desc) VALUES(?,?,?,?,?,?,?,?,?,?,?)`).run(...vals);
   audit(admin.email,"create","blog_post",Number(info.lastInsertRowid),slug);}
 }catch(e){if(String(e.message).includes("UNIQUE"))throw new Error("That slug is already used by another post.");throw e;}
 done("/admin/blog");}
export async function deletePost(fd){const admin=await guard(fd);const id=n(fd,"id");
 getDb().prepare("DELETE FROM blog_posts WHERE id=?").run(id);audit(admin.email,"delete","blog_post",id);done("/admin/blog");}
// Services
export async function saveService(fd){const admin=await guard(fd);const db=getDb();const id=n(fd,"id");
 const title=s(fd,"title",200);if(!title)throw new Error("Title is required.");
 const vals=[slugify(s(fd,"slug",120)||title),title,s(fd,"desc",2000),s(fd,"price_label",80),
  JSON.stringify(lines(fd,"deliverables")),JSON.stringify(lines(fd,"outcomes")),fd.get("active")?1:0,n(fd,"sort")];
 try{
  if(id){db.prepare("UPDATE services SET slug=?,title=?,desc=?,price_label=?,deliverables_json=?,outcomes_json=?,active=?,sort=? WHERE id=?").run(...vals,id);
   audit(admin.email,"update","service",id);}
  else{const info=db.prepare("INSERT INTO services(slug,title,desc,price_label,deliverables_json,outcomes_json,active,sort) VALUES(?,?,?,?,?,?,?,?)").run(...vals);
   audit(admin.email,"create","service",Number(info.lastInsertRowid));}
 }catch(e){if(String(e.message).includes("UNIQUE"))throw new Error("That service slug already exists.");throw e;}
 done("/admin/services");}
export async function deleteService(fd){const admin=await guard(fd);const id=n(fd,"id");
 getDb().prepare("DELETE FROM services WHERE id=?").run(id);audit(admin.email,"delete","service",id);done("/admin/services");}
// Packages / prices
export async function savePackage(fd){const admin=await guard(fd);const db=getDb();const id=n(fd,"id");
 const name=s(fd,"name",200);if(!name)throw new Error("Package name is required.");
 const vals=[s(fd,"kind",20)==="seo"?"seo":"website",name,s(fd,"price_label",80),cents(fd,"price"),s(fd,"period",120),
  s(fd,"for_text",300),JSON.stringify(lines(fd,"items")),fd.get("featured")?1:0,fd.get("active")?1:0,n(fd,"sort")];
 try{
  if(id){db.prepare("UPDATE packages SET kind=?,name=?,price_label=?,price_cents=?,period=?,for_text=?,items_json=?,featured=?,active=?,sort=? WHERE id=?").run(...vals,id);
   audit(admin.email,"update","package",id,name);}
  else{const info=db.prepare("INSERT INTO packages(kind,name,price_label,price_cents,period,for_text,items_json,featured,active,sort) VALUES(?,?,?,?,?,?,?,?,?,?)").run(...vals);
   audit(admin.email,"create","package",Number(info.lastInsertRowid),name);}
 }catch(e){if(String(e.message).includes("UNIQUE"))throw new Error("A package with that name already exists in this group.");throw e;}
 done("/admin/packages");}
export async function deletePackage(fd){const admin=await guard(fd);const id=n(fd,"id");
 getDb().prepare("DELETE FROM packages WHERE id=?").run(id);audit(admin.email,"delete","package",id);done("/admin/packages");}
// Promotions
export async function savePromotion(fd){const admin=await guard(fd);const db=getDb();const id=n(fd,"id");
 const url=s(fd,"cta_url",500);
 if(url&&!(url.startsWith("https://")||(url.startsWith("/")&&!url.startsWith("//"))))throw new Error("Promotion link must be https or same-site.");
 const vals=[s(fd,"title",300),s(fd,"body",2000),s(fd,"cta_label",80),url,s(fd,"slot",30)||"home",
  fd.get("active")?1:0,n(fd,"priority"),s(fd,"starts_at",30),s(fd,"ends_at",30)];
 if(!vals[0])throw new Error("Promotion title is required.");
 if(id){db.prepare("UPDATE promotions SET title=?,body=?,cta_label=?,cta_url=?,slot=?,active=?,priority=?,starts_at=?,ends_at=? WHERE id=?").run(...vals,id);
  audit(admin.email,"update","promotion",id);}
 else{const info=db.prepare("INSERT INTO promotions(title,body,cta_label,cta_url,slot,active,priority,starts_at,ends_at) VALUES(?,?,?,?,?,?,?,?,?)").run(...vals);
  audit(admin.email,"create","promotion",Number(info.lastInsertRowid));}
 done("/admin/promotions");}
export async function deletePromotion(fd){const admin=await guard(fd);const id=n(fd,"id");
 getDb().prepare("DELETE FROM promotions WHERE id=?").run(id);audit(admin.email,"delete","promotion",id);done("/admin/promotions");}
