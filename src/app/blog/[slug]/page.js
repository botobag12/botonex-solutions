import {getPost,getPosts} from "../../../lib/store";
import Blocks from "../../../components/Blocks";
import {notFound} from "next/navigation";
export const dynamic="force-dynamic";
export function generateMetadata({params}){const p=getPost(params.slug);return p?{title:p.seo_title||p.title,description:p.seo_desc||p.excerpt,alternates:{canonical:`/blog/${p.slug}`},openGraph:{type:"article",title:p.title,description:p.excerpt}}:{}}
export default function P({params}){const p=getPost(params.slug);if(!p)notFound();
const related=getPosts().filter(x=>x.slug!==p.slug).slice(0,2);
const base=process.env.NEXT_PUBLIC_SITE_URL||"https://botonex-solutions.vercel.app";
const schema={"@context":"https://schema.org","@type":"BlogPosting",headline:p.title,description:p.excerpt,
 datePublished:p.date,author:{"@type":"Person",name:p.author||"Rahat Hussain"},
 publisher:{"@type":"Organization",name:"Botonex Solutions"},mainEntityOfPage:`${base}/blog/${p.slug}`};
return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
<div className="pagehead"><span className="tag teal">{p.category}</span><h1>{p.title}</h1><p>{p.excerpt}</p><p className="meta light">{p.date} · {p.read} · By {p.author||"Rahat Hussain"}, Botonex Solutions</p></div>
<section><article className="prose"><Blocks blocks={p.blocks}/>
<div className="cta" style={{marginTop:36}}><h2>Want this standard on your website?</h2><p>Websites from $249. SEO Starter $50/month for 20–30 quality articles; SEO Growth $120/month for 60. Scoped in writing before work begins, no ranking guarantees.</p><a className="btn" href="/contact">Discuss your project</a></div>
<h2 style={{marginTop:44}}>More from the journal</h2><div className="grid two">{related.map(r=><article className="card" key={r.slug}><span className="tag teal">{r.category}</span><h3><a href={`/blog/${r.slug}`}>{r.title}</a></h3><p>{r.excerpt}</p></article>)}</div>
</article></section></>}
