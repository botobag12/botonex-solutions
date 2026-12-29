// Usage (Windows CMD):  node scripts/hash-password.mjs "your-admin-password"
// Prints BOTONEX_ADMIN_PASSWORD_HASH value. Never commit the password or hash.
import {hashPassword} from "../src/lib/auth.js";
const pw=process.argv[2];
if(!pw||pw.length<12){console.error("Provide a password of at least 12 characters.");process.exit(1);}
console.log(hashPassword(pw));
