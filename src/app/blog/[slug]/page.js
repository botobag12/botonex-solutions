import {posts} from "../../../lib/blog";
import {notFound} from "next/navigation";
export function generateStaticParams(){return posts.map(p=>({slug:p.slug}))}
export function generateMetadata({params}){const p=posts.find(x=>x.slug===params.slug);return p?{title:p.title,description:p.excerpt,alternates:{canonical:`/blog/${p.slug}`},openGraph:{type:"article",title:p.title,description:p.excerpt}}:{}}
export default function P({params}){const p=posts.find(x=>x.slug===params.slug);if(!p)notFound();
const related=posts.filter(x=>x.slug!==p.slug).slice(0,2);
return <><div className="pagehead"><span className="tag teal">{p.category}</span><h1>{p.title}</h1><p>{p.excerpt}</p><p className="meta light">{p.date} · {p.read} · By Rahat Hussain, Botonex Solutions</p></div>
<section><article className="prose">{p.body.map(([h,t])=><div key={h}><h2>{h}</h2><p>{t}</p></div>)}
<div className="cta" style={{marginTop:36}}><h2>Want this standard on your website?</h2><p>Premium web development at competitive starting prices, scoped in writing before work begins.</p><a className="btn" href="/contact">Discuss your project</a></div>
<h2 style={{marginTop:44}}>More from the journal</h2><div className="grid two">{related.map(r=><article className="card" key={r.slug}><span className="tag teal">{r.category}</span><h3><a href={`/blog/${r.slug}`}>{r.title}</a></h3><p>{r.excerpt}</p></article>)}</div>
</article></section></>}
