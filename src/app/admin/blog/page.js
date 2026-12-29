import {AdminShell,requireAdmin,adminMetadata,Field,Area,Select} from "../../../components/AdminUI";
import {adminList} from "../../../lib/store";
import {BLOCK_TEMPLATE} from "../../../lib/blocks";
import {savePost,deletePost} from "../actions";
export const metadata=adminMetadata;
export default async function P({searchParams}){const {admin,csrf}=await requireAdmin();const sp=await searchParams;
 const posts=adminList.posts();const edit=posts.find(p=>p.id===Number(sp?.edit))||{};
 const blocks=edit.blocks_json?JSON.stringify(JSON.parse(edit.blocks_json),null,2):BLOCK_TEMPLATE;
 return <AdminShell admin={admin} csrf={csrf} title="Blog">
 <p className="sub">Structured blocks (heading, paragraph, list, table, quote, callout, link, image, FAQ) — validated data, never raw HTML. Draft, scheduled (future publish date), published or archived.</p>
 <form action={savePost} className="form card"><h3>{edit.id?"Edit post":"New post"}</h3>
 <input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={edit.id||""}/>
 <div className="form-grid">
 <Field label="Title" name="title" required defaultValue={edit.title}/>
 <Field label="Slug (blank = from title)" name="slug" defaultValue={edit.slug}/>
 <Field label="Category" name="category" defaultValue={edit.category||"Technical SEO"}/>
 <Field label="Tags (comma separated)" name="tags" defaultValue={edit.tags}/>
 <Field label="Author" name="author" defaultValue={edit.author||"Rahat Hussain"}/>
 <Select label="Status" name="status" defaultValue={edit.status||"draft"} options={["draft","published","archived"]}/>
 <Field label="Publish date" name="published_at" type="date" defaultValue={edit.published_at}/>
 <Field label="SEO title (optional)" name="seo_title" defaultValue={edit.seo_title}/>
 <Area label="Excerpt" name="excerpt" rows={2} defaultValue={edit.excerpt}/>
 <Area label="SEO description (optional)" name="seo_desc" rows={2} defaultValue={edit.seo_desc}/>
 <Area label="Content blocks (JSON array)" name="blocks" rows={16} defaultValue={blocks}/>
 </div><button className="btn" type="submit">{edit.id?"Save post":"Create post"}</button>
 {edit.id&&<a className="link" href="/admin/blog" style={{marginLeft:14}}>Cancel edit</a>}</form>
 <div className="table-wrap"><table className="table"><thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Publish date</th><th></th></tr></thead>
 <tbody>{posts.map(p=><tr key={p.id}><td>{p.title}<br/><span className="meta">/blog/{p.slug}</span></td><td>{p.category}</td><td>{p.status}</td><td>{p.published_at||"—"}</td>
 <td className="row-actions"><a className="link" href={`/admin/blog?edit=${p.id}`}>Edit</a>
 {p.status==="published"&&<a className="link" href={`/blog/${p.slug}`}>View</a>}
 <form action={deletePost}><input type="hidden" name="csrf" value={csrf}/><input type="hidden" name="id" value={p.id}/>
 <button className="danger" type="submit">Delete</button></form></td></tr>)}</tbody></table></div>
 </AdminShell>;
}
