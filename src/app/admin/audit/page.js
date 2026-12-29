import {AdminShell,requireAdmin,adminMetadata} from "../../../components/AdminUI";
import {adminList} from "../../../lib/store";
export const metadata=adminMetadata;
export default async function P(){const {admin,csrf}=await requireAdmin();const rows=adminList.audit();
 return <AdminShell admin={admin} csrf={csrf} title="Audit log">
 <div className="table-wrap"><table className="table"><thead><tr><th>When (UTC)</th><th>Actor</th><th>Action</th><th>Entity</th><th>Detail</th></tr></thead>
 <tbody>{rows.map(r=><tr key={r.id}><td>{r.created_at}</td><td>{r.actor}</td><td>{r.action}</td><td>{r.entity} {r.entity_id}</td><td>{r.detail}</td></tr>)}</tbody></table></div>
 {!rows.length&&<p className="sub">No audit events yet.</p>}
 </AdminShell>;
}
