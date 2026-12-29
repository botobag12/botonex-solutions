import {AdminShell,requireAdmin,adminMetadata,Select} from "../../../components/AdminUI";
import {adminList} from "../../../lib/store";
import {setMessageStatus,deleteMessage} from "../actions";
export const metadata=adminMetadata;
export default async function P(){const {admin,csrf}=await requireAdmin();const msgs=adminList.messages();
 return <AdminShell admin={admin} csrf={csrf} title="Customer messages">
 <p className="sub">Website enquiries land here. Reply by email, or open the <a className="link" href="https://mail.google.com/mail/u/0/#inbox" target="_blank" rel="noreferrer">Gmail inbox ↗</a> for mail sent directly to rahathussain.projects@gmail.com.</p>
 <div className="grid two">{msgs.map(m=><article className="card" key={m.id}>
 <p className="meta">{m.created_at} · {m.status}</p><h3>{m.subject||"Project enquiry"}</h3>
 <p><strong>{m.name}</strong> · <a className="link" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: [Botonex Solutions] "+(m.subject||"Project enquiry"))}`}>{m.email}</a></p>
 <p>{m.body}</p>
 <div className="row-actions"><a className="btn small" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: [Botonex Solutions] "+(m.subject||"Project enquiry"))}`}>Reply by email</a>
 <form action={setMessageStatus} className="inline-form"><input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={m.id}/>
 <Select label="Status" name="status" defaultValue={m.status} options={["new","replied","in_progress","closed","spam"]}/>
 <button className="btn ghost small" type="submit">Save</button></form>
 <form action={deleteMessage}><input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={m.id}/>
 <button className="danger" type="submit">Delete</button></form></div></article>)}</div>
 {!msgs.length&&<p className="sub">No messages yet. The contact form saves enquiries here.</p>}
 </AdminShell>;
}
