import {AdminShell,requireAdmin,adminMetadata,Field,Area,Select,Check} from "../../../components/AdminUI";
import {adminList} from "../../../lib/store";
import {savePromotion,deletePromotion} from "../actions";
export const metadata=adminMetadata;
export default async function P({searchParams}){const {admin,csrf}=await requireAdmin();const sp=await searchParams;
 const rows=adminList.promotions();const edit=rows.find(r=>r.id===Number(sp?.edit))||{};
 return <AdminShell admin={admin} csrf={csrf} title="Promotions">
 <p className="sub">Homepage, pricing and blog promotion slots with optional start/end windows (UTC, format YYYY-MM-DD HH:MM).</p>
 <form action={savePromotion} className="form card"><h3>{edit.id?"Edit promotion":"New promotion"}</h3>
 <input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={edit.id||""}/>
 <div className="form-grid">
 <Field label="Title" name="title" required defaultValue={edit.title}/>
 <Select label="Slot" name="slot" defaultValue={edit.slot||"home"} options={["home","pricing","blog"]}/>
 <Field label="Button label" name="cta_label" defaultValue={edit.cta_label}/>
 <Field label="Button link (https or /path)" name="cta_url" defaultValue={edit.cta_url}/>
 <Field label="Priority" name="priority" type="number" defaultValue={edit.priority??0}/>
 <Field label="Starts (UTC, optional)" name="starts_at" placeholder="2027-01-01 00:00" defaultValue={edit.starts_at}/>
 <Field label="Ends (UTC, optional)" name="ends_at" placeholder="2027-01-31 23:59" defaultValue={edit.ends_at}/>
 <Area label="Body" name="body" rows={3} defaultValue={edit.body}/>
 <Check label="Active" name="active" defaultChecked={edit.id?!!edit.active:true}/>
 </div><button className="btn" type="submit">{edit.id?"Save promotion":"Create promotion"}</button>
 {edit.id&&<a className="link" href="/admin/promotions" style={{marginLeft:14}}>Cancel edit</a>}</form>
 <div className="table-wrap"><table className="table"><thead><tr><th>Promotion</th><th>Slot</th><th>Active</th><th>Window</th><th></th></tr></thead>
 <tbody>{rows.map(r=><tr key={r.id}><td>{r.title}</td><td>{r.slot}</td><td>{r.active?"Yes":"No"}</td><td>{r.starts_at||"—"} → {r.ends_at||"—"}</td>
 <td className="row-actions"><a className="link" href={`/admin/promotions?edit=${r.id}`}>Edit</a>
 <form action={deletePromotion}><input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={r.id}/>
 <button className="danger" type="submit">Delete</button></form></td></tr>)}</tbody></table></div>
 </AdminShell>;
}
