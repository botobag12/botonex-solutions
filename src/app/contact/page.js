import {sendMessage} from "./actions";
export const metadata={title:"Contact",description:"Contact Botonex Solutions to discuss a website from $249, SEO Starter at $50/month for 20–30 quality articles, or SEO Growth at $120/month for 60 articles.",alternates:{canonical:"/contact"}};
export default async function P({searchParams}){
 const sp=await searchParams;
 return <><div className="pagehead"><h1>Start a project</h1><p>Tell us the goal, current website if any, and deadline. We reply with scope, deliverables and cost drivers. Websites from $249 · SEO Starter $50/month (20–30 quality articles) · SEO Growth $120/month (60 quality articles).</p></div>
 <section><div className="grid two">
 <form action={sendMessage} className="form card"><h2>Send an enquiry</h2>
 {sp?.sent&&<p className="alert ok" role="status">Thank you — your message was received. We reply by email.</p>}
 {sp?.error==="invalid"&&<p className="alert" role="alert">Please add your name, a valid email and a message of at least 10 characters.</p>}
 {sp?.error==="rate-limited"&&<p className="alert" role="alert">Too many messages from this connection. Please email us instead.</p>}
 <label className="field"><span>Name</span><input name="name" required autoComplete="name"/></label>
 <label className="field"><span>Email</span><input name="email" type="email" required autoComplete="email"/></label>
 <label className="field"><span>Subject</span><input name="subject" placeholder="SEO Starter, new website, existing site fix…"/></label>
 <label className="field"><span>Message</span><textarea name="body" rows="6" required placeholder="Goal, current website if any, deadline and budget range."/></label>
 <label className="hp" aria-hidden="true">Website<input name="website" tabIndex="-1" autoComplete="off"/></label>
 <button className="btn" type="submit">Send enquiry</button>
 <p className="meta">Your details are used only to reply to this enquiry. See <a className="link" href="/privacy">Privacy</a>.</p></form>
 <div className="cta"><h2>Email Botonex Solutions</h2><p>Prefer email? Use the subject tag so your enquiry is routed correctly in our inbox.</p>
 <a className="btn" href="mailto:rahathussain.projects@gmail.com?subject=%5BBotonex%20Solutions%5D%20Project%20enquiry">rahathussain.projects@gmail.com</a>
 <p style={{marginTop:20}}>No ranking or AdSense approval guarantees — scoped, measured work, confirmed in writing before we start.</p></div>
 </div></section></>;
}
