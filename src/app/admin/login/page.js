import {login} from "../actions";
import {adminConfigured} from "../../../lib/auth";
export const metadata={title:"Admin sign in",robots:{index:false,follow:false}};
export default async function P({searchParams}){
 const sp=await searchParams;const err=sp?.error;
 const msgs={"invalid":"Invalid email or password.","rate-limited":"Too many attempts. Try again in 15 minutes.","not-configured":"Admin is not configured yet. Set BOTONEX_ADMIN_EMAILS, BOTONEX_ADMIN_PASSWORD_HASH and BOTONEX_SESSION_SECRET in the server environment (see README)."};
 return <section><div className="admin-login card"><div className="kicker">Botonex admin</div><h2>Authorised sign in</h2>
 {err&&<p className="alert" role="alert">{msgs[err]||msgs.invalid}</p>}
 {!adminConfigured()&&<p className="alert">{msgs["not-configured"]}</p>}
 <form action={login} className="form">
 <label className="field"><span>Email</span><input name="email" type="email" required autoComplete="username"/></label>
 <label className="field"><span>Password</span><input name="password" type="password" required autoComplete="current-password"/></label>
 <button className="btn" type="submit">Sign in</button></form></div></section>;
}
