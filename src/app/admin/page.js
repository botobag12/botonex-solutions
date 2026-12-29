import {AdminShell,requireAdmin,adminMetadata,money} from "../../components/AdminUI";
import {dashboardStats,adminList} from "../../lib/store";
export const metadata=adminMetadata;
export default async function P(){const {admin,csrf}=await requireAdmin();const st=dashboardStats();
 const orders=adminList.orders().slice(0,8);
 return <AdminShell admin={admin} csrf={csrf} title="Overview">
 <div className="grid">
 {[["Orders / projects",st.orders],["Active projects",st.activeOrders],["New messages",st.newMessages],
  ["Published posts",st.publishedPosts],["Draft posts",st.draftPosts],["Paid (manual record)",money(st.paidCents)],
  ["Outstanding (manual record)",money(st.outstandingCents)]].map(([k,v])=>
  <article className="card" key={k}><p className="meta">{k}</p><div className="amount" style={{fontSize:32,fontWeight:900}}>{v}</div></article>)}
 </div>
 <h3 style={{marginTop:36}}>Recent orders</h3>
 {orders.length?<div className="table-wrap"><table className="table"><thead><tr><th>Customer</th><th>Package</th><th>Status</th><th>Progress</th><th>Paid / total</th></tr></thead>
 <tbody>{orders.map(o=><tr key={o.id}><td>{o.customer_name}<br/><span className="meta">{o.customer_email}</span></td><td>{o.package_name}</td><td>{o.status}</td>
 <td>{o.progress_total?`${o.progress_done}/${o.progress_total}`:"—"}</td><td>{money(o.paid_cents)} / {money(o.total_cents)}</td></tr>)}</tbody></table></div>
 :<p className="sub">No orders yet. Add the first from Orders &amp; projects.</p>}
 </AdminShell>;
}
