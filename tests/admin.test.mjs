import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.BOTONEX_DB_PATH=path.join(fs.mkdtempSync(path.join(os.tmpdir(),"botonex-")),"test.sqlite");
process.env.BOTONEX_ADMIN_EMAILS="rahathussain.projects@gmail.com";
process.env.BOTONEX_SESSION_SECRET="test-secret-at-least-32-characters-long!!";

const {hashPassword,verifyPassword,createSession,verifySession,csrfToken,verifyCsrf}=await import("../src/lib/auth.js");
const {validateBlocks}=await import("../src/lib/blocks.js");
const store=await import("../src/lib/store.js");
const {getDb,closeDb}=await import("../src/lib/db.js");
const {seoPlans,faqs}=await import("../src/lib/data.js");

test("SEO pricing: $50 starter 20-30 articles, $120 growth 60 articles, no guarantees",()=>{
 const starter=seoPlans.find(p=>p.name==="SEO Starter"),growth=seoPlans.find(p=>p.name==="SEO Growth");
 assert.equal(starter.price,"$50/month");assert.match(starter.duration,/20–30 quality articles/);
 assert.equal(growth.price,"$120/month");assert.match(growth.duration,/60 quality articles/);
 const all=JSON.stringify(seoPlans)+JSON.stringify(faqs);
 assert.ok(!all.includes("$149")&&!all.includes("$375"));
 assert.match(all,/never guaranteed|No ranking/);
});

test("auth: scrypt hash, authorised-email session, CSRF",()=>{
 const hash=hashPassword("correct horse battery");
 assert.ok(verifyPassword("correct horse battery",hash));
 assert.ok(!verifyPassword("wrong password here",hash));
 process.env.BOTONEX_ADMIN_PASSWORD_HASH=hash;
 const token=createSession("rahathussain.projects@gmail.com");
 assert.equal(verifySession(token).role,"admin");
 assert.equal(verifySession(createSession("intruder@example.com")),null);
 assert.equal(verifySession(token+"x"),null);
 assert.ok(verifyCsrf(token,csrfToken(token)));
 assert.ok(!verifyCsrf(token,"bogus"));
});

test("blocks: structured validation, unsafe URLs rejected",()=>{
 const blocks=validateBlocks([{type:"heading",text:"H"},{type:"table",head:["A"],rows:[["1"]]},
  {type:"list",items:["x"]},{type:"faq",items:[{q:"Q",a:"A"}]}]);
 assert.equal(blocks.length,4);
 assert.throws(()=>validateBlocks([{type:"link",text:"x",url:"javascript:alert(1)"}]));
 assert.throws(()=>validateBlocks([{type:"raw-html",text:"<script>"}]));
 assert.throws(()=>validateBlocks("not json"));
});

test("database: migrations, seed, CRUD, audit, public reads",()=>{
 store.seed();const db=getDb();
 assert.equal(db.prepare("SELECT COUNT(*) c FROM schema_migrations").get().c,1);
 assert.ok(store.getServices().length>=9);
 assert.equal(store.getPackages("seo")[0].price,"$50/month");
 assert.ok(store.getPosts().length>=4);
 assert.ok(store.getPromotions("home").length>=1);
 const mid=store.saveMessage({name:"Test",email:"t@example.com",subject:"SEO Starter",body:"Hello Botonex"});
 assert.ok(mid>0);
 db.prepare("INSERT INTO orders(customer_name,customer_email,package_name,total_cents,paid_cents,progress_done,progress_total) VALUES(?,?,?,?,?,?,?)")
  .run("Cust","c@example.com","SEO Starter $50/month",5000,5000,12,30);
 const st=store.dashboardStats();
 assert.equal(st.orders,1);assert.equal(st.paidCents,5000);assert.equal(st.newMessages,1);
 store.audit("rahathussain.projects@gmail.com","create","order",1);
 assert.equal(store.adminList.audit().length,1);
 // draft/scheduled posts stay private
 db.prepare("INSERT INTO blog_posts(slug,title,status,published_at,blocks_json) VALUES('draft-x','Draft','draft','','[]')").run();
 db.prepare("INSERT INTO blog_posts(slug,title,status,published_at,blocks_json) VALUES('future-x','Future','published','2999-01-01','[]')").run();
 assert.equal(store.getPost("draft-x"),null);assert.equal(store.getPost("future-x"),null);
 closeDb();
});
