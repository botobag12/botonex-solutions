import {AdminShell,requireAdmin,adminMetadata,Field,Area,Select,Check} from "../../../components/AdminUI";
import {adminList} from "../../../lib/store";
import {savePackage,deletePackage} from "../actions";
export const metadata=adminMetadata;
const lines=j=>{try{return JSON.parse(j).join("\n");}catch{return "";}};
export default async function P({searchParams}){const {admin,csrf}=await requireAdmin();const sp=await searchParams;
 const rows=adminList.packages();const edit=rows.find(r=>r.id===Number(sp?.edit))||{};
 return <AdminShell admin={admin} csrf={csrf} title="Packages & prices">
 <p className="sub">Website packages and SEO plans shown on the homepage and pricing page. Edit prices here; keep scope honest and never promise rankings or AdSense approval.</p>
 <form action={savePackage} className="form card"><h3>{edit.id?"Edit package":"New package"}</h3>
 <input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={edit.id||""}/>
 <div className="form-grid">
 <Select label="Group" name="kind" defaultValue={edit.kind||"website"} options={[["website","Website package"],["seo","SEO plan"]]}/>
 <Field label="Name" name="name" required defaultValue={edit.name}/>
 <Field label="Price label" name="price_label" placeholder="$50/month" defaultValue={edit.price_label}/>
 <Field label="Price (USD, for records/schema)" name="price" type="number" step="0.01" defaultValue={edit.price_cents?edit.price_cents/100:""}/>
 <Field label="Period / volume" name="period" placeholder="per month · 20–30 quality articles" defaultValue={edit.period}/>
 <Field label="Who it is for" name="for_text" defaultValue={edit.for_text}/>
 <Field label="Sort order" name="sort" type="number" defaultValue={edit.sort??0}/>
 <Area label="Included items (one per line)" name="items" rows={6} defaultValue={edit.items_json?lines(edit.items_json):""}/>
 <Check label="Featured" name="featured" defaultChecked={!!edit.featured}/>
 <Check label="Active on public site" name="active" defaultChecked={edit.id?!!edit.active:true}/>
 </div><button className="btn" type="submit">{edit.id?"Save package":"Create package"}</button>
 {edit.id&&<a className="link" href="/admin/packages" style={{marginLeft:14}}>Cancel edit</a>}</form>
 <div className="table-wrap"><table className="table"><thead><tr><th>Group</th><th>Package</th><th>Price</th><th>Period</th><th>Active</th><th></th></tr></thead>
 <tbody>{rows.map(r=><tr key={r.id}><td>{r.kind}</td><td>{r.name}{r.featured?" ★":""}</td><td>{r.price_label}</td><td>{r.period||"—"}</td><td>{r.active?"Yes":"No"}</td>
 <td className="row-actions"><a className="link" href={`/admin/packages?edit=${r.id}`}>Edit</a>
 <form action={deletePackage}><input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={r.id}/>
 <button className="danger" type="submit">Delete</button></form></td></tr>)}</tbody></table></div>
 </AdminShell>;
}
