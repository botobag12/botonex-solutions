import {DatabaseSync} from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

// Botonex operational database. SQLite (Node built-in, no dependency) is the
// local/small-deployment store; BOTONEX_DB_PATH must point at persistent
// storage in production (a serverless ephemeral filesystem would lose data,
// so deployment requires a persistent volume or a Postgres migration first).
const MIGRATIONS=[
{version:1,sql:`
CREATE TABLE IF NOT EXISTS orders(
 id INTEGER PRIMARY KEY AUTOINCREMENT, customer_name TEXT NOT NULL, customer_email TEXT NOT NULL,
 package_name TEXT NOT NULL DEFAULT '', service_slug TEXT NOT NULL DEFAULT '',
 total_cents INTEGER NOT NULL DEFAULT 0, paid_cents INTEGER NOT NULL DEFAULT 0, currency TEXT NOT NULL DEFAULT 'USD',
 status TEXT NOT NULL DEFAULT 'enquiry', payment_status TEXT NOT NULL DEFAULT 'unpaid',
 progress_done INTEGER NOT NULL DEFAULT 0, progress_total INTEGER NOT NULL DEFAULT 0,
 notes TEXT NOT NULL DEFAULT '', due_date TEXT NOT NULL DEFAULT '',
 created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS messages(
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL,
 subject TEXT NOT NULL DEFAULT '', body TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new',
 created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS blog_posts(
 id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL,
 excerpt TEXT NOT NULL DEFAULT '', category TEXT NOT NULL DEFAULT 'Technical SEO',
 tags TEXT NOT NULL DEFAULT '', author TEXT NOT NULL DEFAULT 'Rahat Hussain',
 status TEXT NOT NULL DEFAULT 'draft', published_at TEXT NOT NULL DEFAULT '',
 blocks_json TEXT NOT NULL DEFAULT '[]', seo_title TEXT NOT NULL DEFAULT '', seo_desc TEXT NOT NULL DEFAULT '',
 created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS services(
 id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL,
 desc TEXT NOT NULL DEFAULT '', price_label TEXT NOT NULL DEFAULT '',
 deliverables_json TEXT NOT NULL DEFAULT '[]', outcomes_json TEXT NOT NULL DEFAULT '[]',
 active INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS packages(
 id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL DEFAULT 'website', name TEXT NOT NULL,
 price_label TEXT NOT NULL DEFAULT '', price_cents INTEGER NOT NULL DEFAULT 0, period TEXT NOT NULL DEFAULT '',
 for_text TEXT NOT NULL DEFAULT '', items_json TEXT NOT NULL DEFAULT '[]',
 featured INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0,
 UNIQUE(kind,name));
CREATE TABLE IF NOT EXISTS promotions(
 id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, body TEXT NOT NULL DEFAULT '',
 cta_label TEXT NOT NULL DEFAULT '', cta_url TEXT NOT NULL DEFAULT '', slot TEXT NOT NULL DEFAULT 'home',
 active INTEGER NOT NULL DEFAULT 1, priority INTEGER NOT NULL DEFAULT 0,
 starts_at TEXT NOT NULL DEFAULT '', ends_at TEXT NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS audit_events(
 id INTEGER PRIMARY KEY AUTOINCREMENT, actor TEXT NOT NULL, action TEXT NOT NULL,
 entity TEXT NOT NULL DEFAULT '', entity_id TEXT NOT NULL DEFAULT '', detail TEXT NOT NULL DEFAULT '',
 created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_messages_status ON messages(status);
CREATE INDEX IF NOT EXISTS idx_posts_status ON blog_posts(status,published_at);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_events(created_at);
`}];

let db=null;
export function getDb(){
 if(db)return db;
 const file=process.env.BOTONEX_DB_PATH||path.join(process.cwd(),".data","botonex.sqlite");
 if(file!==":memory:")fs.mkdirSync(path.dirname(file),{recursive:true});
 db=new DatabaseSync(file);
 db.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;");
 db.exec("CREATE TABLE IF NOT EXISTS schema_migrations(version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT (datetime('now')))");
 const applied=new Set(db.prepare("SELECT version FROM schema_migrations").all().map(r=>r.version));
 for(const m of MIGRATIONS){if(!applied.has(m.version)){db.exec("BEGIN");try{db.exec(m.sql);db.prepare("INSERT INTO schema_migrations(version) VALUES(?)").run(m.version);db.exec("COMMIT");}catch(e){db.exec("ROLLBACK");throw e;}}}
 return db;
}
export function closeDb(){if(db){db.close();db=null;}}
