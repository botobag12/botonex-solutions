import {cookies} from "next/headers";
import {redirect} from "next/navigation";
import {verifySession,csrfToken} from "../lib/auth";
import {logout} from "../app/admin/actions";

export const adminMetadata={title:"Admin",robots:{index:false,follow:false}};
export async function requireAdmin(){
 const token=(await cookies()).get("botonex_admin")?.value;
 const admin=verifySession(token);
 if(!admin)redirect("/admin/login");
 return{admin,csrf:csrfToken(token)};
}
export function AdminShell({admin,csrf,title,children}){
 const links=[["/admin","Overview"],["/admin/orders","Orders & projects"],["/admin/messages","Messages"],["/admin/blog","Blog"],["/admin/services","Services"],["/admin/packages","Packages & prices"],["/admin/promotions","Promotions"],["/admin/audit","Audit log"]];
 return <section className="admin"><div className="admin-head"><div><div className="kicker">Botonex admin</div><h2>{title}</h2>
 <p className="meta">Signed in as {admin.email} · private, noindex · payment status is manual tracking only, no payment processing.</p></div>
 <form action={logout}><input type="hidden" name="csrf" value={csrf}/><button className="btn ghost" type="submit">Sign out</button></form></div>
 <nav className="admin-nav">{links.map(([href,label])=><a key={href} href={href}>{label}</a>)}
 <a href="https://mail.google.com/mail/u/0/#inbox" target="_blank" rel="noreferrer">Gmail inbox ↗</a>
 <a href="mailto:rahathussain.projects@gmail.com?subject=%5BBotonex%20Solutions%5D%20Admin">Email Botonex</a></nav>
 {children}</section>;
}
export function Field({label,name,defaultValue,type="text",required,placeholder,step}){
 return <label className="field"><span>{label}</span>
 <input name={name} type={type} defaultValue={defaultValue??""} required={required} placeholder={placeholder} step={step}/></label>;
}
export function Area({label,name,defaultValue,rows=4,placeholder}){
 return <label className="field wide"><span>{label}</span>
 <textarea name={name} rows={rows} defaultValue={defaultValue??""} placeholder={placeholder}/></label>;
}
export function Select({label,name,defaultValue,options}){
 return <label className="field"><span>{label}</span><select name={name} defaultValue={defaultValue}>
 {options.map(o=>Array.isArray(o)?<option key={o[0]} value={o[0]}>{o[1]}</option>:<option key={o} value={o}>{o}</option>)}</select></label>;
}
export function Check({label,name,defaultChecked}){
 return <label className="field check"><input type="checkbox" name={name} defaultChecked={defaultChecked}/><span>{label}</span></label>;
}
export const money=c=>`$${(c/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
