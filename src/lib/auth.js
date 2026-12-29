import crypto from "node:crypto";

// Authorised-email admin sign-in. Fail-closed: admin is disabled until
// BOTONEX_ADMIN_EMAILS, BOTONEX_ADMIN_PASSWORD_HASH and BOTONEX_SESSION_SECRET
// are set in the server environment. Generate the hash with
// `node scripts/hash-password.mjs` (password never stored or committed).
export function adminEmails(){return (process.env.BOTONEX_ADMIN_EMAILS||"").split(",").map(s=>s.trim().toLowerCase()).filter(Boolean);}
export function adminConfigured(){return adminEmails().length>0&&!!process.env.BOTONEX_ADMIN_PASSWORD_HASH&&(process.env.BOTONEX_SESSION_SECRET||"").length>=32;}
export function hashPassword(password){
 const salt=crypto.randomBytes(16);const hash=crypto.scryptSync(password,salt,64);
 return `scrypt$${salt.toString("base64")}$${hash.toString("base64")}`;
}
export function verifyPassword(password,stored){
 try{const [kind,saltB64,hashB64]=(stored||"").split("$");if(kind!=="scrypt")return false;
  const expected=Buffer.from(hashB64,"base64");const actual=crypto.scryptSync(password,Buffer.from(saltB64,"base64"),expected.length);
  return actual.length===expected.length&&crypto.timingSafeEqual(actual,expected);}catch{return false;}
}
function sign(payload){return crypto.createHmac("sha256",process.env.BOTONEX_SESSION_SECRET||"").update(payload).digest("base64url");}
export function createSession(email){
 const payload=Buffer.from(JSON.stringify({email:email.toLowerCase(),role:"admin",exp:Date.now()+8*3600*1000,nonce:crypto.randomBytes(8).toString("hex")})).toString("base64url");
 return `${payload}.${sign(payload)}`;
}
export function verifySession(token){
 if(!token||!adminConfigured())return null;
 const [payload,sig]=token.split(".");if(!payload||!sig)return null;
 const expected=sign(payload);
 if(sig.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(expected)))return null;
 try{const data=JSON.parse(Buffer.from(payload,"base64url").toString());
  if(data.role!=="admin"||data.exp<Date.now()||!adminEmails().includes(data.email))return null;
  return data;}catch{return null;}
}
export function csrfToken(sessionToken){return sign("csrf:"+sessionToken);}
export function verifyCsrf(sessionToken,token){
 if(!sessionToken||!token)return false;const expected=csrfToken(sessionToken);
 return token.length===expected.length&&crypto.timingSafeEqual(Buffer.from(token),Buffer.from(expected));
}
const attempts=new Map();
export function loginRateLimited(key){
 const now=Date.now();const list=(attempts.get(key)||[]).filter(t=>now-t<15*60*1000);
 attempts.set(key,list);return list.length>=8;
}
export function recordLoginFailure(key){const list=attempts.get(key)||[];list.push(Date.now());attempts.set(key,list);}
