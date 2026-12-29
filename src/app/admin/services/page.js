import {AdminShell,requireAdmin,adminMetadata,Field,Area,Check} from "../../../components/AdminUI";
import {adminList} from "../../../lib/store";
import {saveService,deleteService} from "../actions";
export const metadata=adminMetadata;
const lines=j=>{try{return JSON.parse(j).join("\n");}catch{return "";}};
export default async function P({searchParams}){const {admin,csrf}=await requireAdmin();const sp=await searchParams;
 const rows=adminList.services();const edit=rows.find(r=>r.id===Number(sp?.edit))||{};
 return <AdminShell admin={admin} csrf={csrf} title="Services">
 <p className="sub">Edit, add or delete services. Inactive services disappear from the public site and sitemap.</p>
 <form action={saveService} className="form card"><h3>{edit.id?"Edit service":"New service"}</h3>
 <input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={edit.id||""}/>
 <div className="form-grid">
 <Field label="Title" name="title" required defaultValue={edit.title}/>
 <Field label="Slug (blank = from title)" name="slug" defaultValue={edit.slug}/>
 <Field label="Price label (optional)" name="price_label" placeholder="from $50/month" defaultValue={edit.price_label}/>
 <Field label="Sort order" name="sort" type="number" defaultValue={edit.sort??0}/>
 <Area label="Description" name="desc" rows={3} defaultValue={edit.desc}/>
 <Area label="Deliverables (one per line)" name="deliverables" rows={5} defaultValue={edit.deliverables_json?lines(edit.deliverables_json):""}/>
 <Area label="Outcomes (one per line)" name="outcomes" rows={5} defaultValue={edit.outcomes_json?lines(edit.outcomes_json):""}/>
 <Check label="Active on public site" name="active" defaultChecked={edit.id?!!edit.active:true}/>
 </div><button className="btn" type="submit">{edit.id?"Save service":"Create service"}</button>
 {edit.id&&<a className="link" href="/admin/services" style={{marginLeft:14}}>Cancel edit</a>}</form>
 <div className="table-wrap"><table className="table"><thead><tr><th>Service</th><th>Price</th><th>Active</th><th></th></tr></thead>
 <tbody>{rows.map(r=><tr key={r.id}><td>{r.title}<br/><span className="meta">/services/{r.slug}</span></td><td>{r.price_label||"—"}</td><td>{r.active?"Yes":"No"}</td>
 <td className="row-actions"><a className="link" href={`/admin/services?edit=${r.id}`}>Edit</a>
 <form action={deleteService}><input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={r.id}/>
 <button className="danger" type="submit">Delete</button></form></td></tr>)}</tbody></table></div>
 </AdminShell>;
}
