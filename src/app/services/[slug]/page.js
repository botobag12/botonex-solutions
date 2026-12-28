import {services} from "../../../lib/data";
import {notFound} from "next/navigation";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export function generateMetadata({params}){const s=services.find(x=>x.slug===params.slug);return s?{title:s.title,description:s.desc,alternates:{canonical:`/services/${s.slug}`}}:{}}
export default function P({params}){const s=services.find(x=>x.slug===params.slug);if(!s)notFound();
return <><div className="pagehead"><div className="eyebrow">Botonex Solutions · Service</div><h1>{s.title}</h1><p>{s.desc}</p></div>
<section><div className="grid two"><article className="card"><h2>What is included</h2><ul className="ticks">{s.deliverables.map(d=><li key={d}>{d}</li>)}</ul></article>
<article className="card"><h2>What you can expect</h2><ul className="ticks">{s.outcomes.map(d=><li key={d}>{d}</li>)}</ul></article></div>
<div className="prose" style={{marginTop:32}}><h2>Custom scope, honest pricing</h2><p>Every engagement is customised to your pages, features and timeline. Starting prices are listed on the pricing page; your final cost, timeline and review milestones are confirmed after project confirmation, in writing, before work begins. We do not guarantee rankings or AdSense approval.</p></div>
<div className="cta" style={{marginTop:32}}><h2>Discuss this service</h2><p>Tell us the goal and deadline. You will get scope, deliverables and cost drivers before any commitment.</p><a className="btn" href="/contact">Start a project</a> <a className="btn ghost light" href="/pricing">See packages</a></div></section></>}
