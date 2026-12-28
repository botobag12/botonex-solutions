"use client";
import {useState} from "react";
export default function BlogIndex({posts,categories}){
 const [q,setQ]=useState("");const [cat,setCat]=useState("All");
 const shown=posts.filter(p=>(cat==="All"||p.category===cat)&&(p.title+p.excerpt+p.category).toLowerCase().includes(q.toLowerCase()));
 return <><div className="blog-tools"><input aria-label="Search articles" placeholder="Search articles…" value={q} onChange={e=>setQ(e.target.value)}/>
 <div className="chips">{["All",...categories].map(c=><button key={c} className={"chip"+(cat===c?" on":"")} onClick={()=>setCat(c)}>{c}</button>)}</div></div>
 <div className="grid">{shown.map(p=><article className="card" key={p.slug}><span className="tag teal">{p.category}</span><h3><a href={`/blog/${p.slug}`}>{p.title}</a></h3><p>{p.excerpt}</p><p className="meta">{p.date} · {p.read}</p><a className="link" href={`/blog/${p.slug}`}>Read article →</a></article>)}</div>
 {shown.length===0&&<p className="sub">No articles match that search yet.</p>}</>}
