import {AdminShell,requireAdmin,adminMetadata,Field,Area,Select,money} from "../../../components/AdminUI";
import {adminList} from "../../../lib/store";
import {saveOrder,deleteOrder} from "../actions";
export const metadata=adminMetadata;
const STATUSES=["enquiry","quoted","confirmed","in_progress","review","completed","cancelled"];
const PAY=["unpaid","deposit_paid","partially_paid","paid","refunded"];
export default async function P({searchParams}){const {admin,csrf}=await requireAdmin();const sp=await searchParams;
 const orders=adminList.orders();const edit=orders.find(o=>o.id===Number(sp?.edit))||{};
 return <AdminShell admin={admin} csrf={csrf} title="Orders & projects">
 <p className="sub">Track scope, progress done/left and manual payment status. No payment is processed here.</p>
 <form action={saveOrder} className="form card"><h3>{edit.id?"Edit order":"New order"}</h3>
 <input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={edit.id||""}/>
 <div className="form-grid">
 <Field label="Customer name" name="customer_name" required defaultValue={edit.customer_name}/>
 <Field label="Customer email" name="customer_email" type="email" required defaultValue={edit.customer_email}/>
 <Field label="Package" name="package_name" placeholder="SEO Starter $50/month" defaultValue={edit.package_name}/>
 <Field label="Service slug" name="service_slug" defaultValue={edit.service_slug}/>
 <Field label="Total (USD)" name="total" type="number" step="0.01" defaultValue={edit.total_cents!=null?edit.total_cents/100:""}/>
 <Field label="Paid so far (USD)" name="paid" type="number" step="0.01" defaultValue={edit.paid_cents!=null?edit.paid_cents/100:""}/>
 <Select label="Status" name="status" defaultValue={edit.status||"enquiry"} options={STATUSES}/>
 <Select label="Payment status (manual)" name="payment_status" defaultValue={edit.payment_status||"unpaid"} options={PAY}/>
 <Field label="Work done (units/articles)" name="progress_done" type="number" defaultValue={edit.progress_done??0}/>
 <Field label="Work total (units/articles)" name="progress_total" type="number" defaultValue={edit.progress_total??0}/>
 <Field label="Due date" name="due_date" type="date" defaultValue={edit.due_date}/>
 <Area label="Notes" name="notes" defaultValue={edit.notes}/>
 </div><button className="btn" type="submit">{edit.id?"Save order":"Create order"}</button>
 {edit.id&&<a className="link" href="/admin/orders" style={{marginLeft:14}}>Cancel edit</a>}</form>
 <div className="table-wrap"><table className="table"><thead><tr><th>Customer</th><th>Package</th><th>Status</th><th>Progress done / left</th><th>Payment</th><th>Due</th><th></th></tr></thead>
 <tbody>{orders.map(o=><tr key={o.id}><td>{o.customer_name}<br/><a className="link" href={`mailto:${o.customer_email}?subject=${encodeURIComponent("[Botonex Solutions] Your project")}`}>{o.customer_email}</a></td>
 <td>{o.package_name||"—"}</td><td>{o.status}</td>
 <td>{o.progress_total?`${o.progress_done} done · ${Math.max(o.progress_total-o.progress_done,0)} left of ${o.progress_total}`:"—"}</td>
 <td>{o.payment_status}<br/>{money(o.paid_cents)} / {money(o.total_cents)}</td><td>{o.due_date||"—"}</td>
 <td className="row-actions"><a className="link" href={`/admin/orders?edit=${o.id}`}>Edit</a>
 <form action={deleteOrder}><input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={o.id}/>
 <button className="danger" type="submit">Delete</button></form></td></tr>)}</tbody></table></div>
 {!orders.length&&<p className="sub">No orders yet.</p>}
 </AdminShell>;
}
