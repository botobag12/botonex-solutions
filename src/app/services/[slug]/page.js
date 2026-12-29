import {getService,getServices} from "../../../lib/store";
import {notFound} from "next/navigation";
export const dynamic="force-dynamic";
export function generateMetadata({params}){const s=getService(params.slug);return s?{title:s.title,description:s.desc,alternates:{canonical:`/services/${s.slug}`}}:{}}
export default function P({params}){const s=getService(params.slug);if(!s)notFound();
const related=getServices().filter(x=>x.slug!==s.slug).slice(0,3);
return <><div className="pagehead"><div className="eyebrow">Botonex Solutions · Service</div><h1>{s.title}</h1><p>{s.desc}</p>{s.price_label&&<p><strong>{s.price_label}</strong></p>}</div>
<section><div className="grid two"><article className="card"><h2>What is included</h2><ul className="ticks">{s.deliverables.map(d=><li key={d}>{d}</li>)}</ul></article>
<article className="card"><h2>What you can expect</h2><ul className="ticks">{s.outcomes.map(d=><li key={d}>{d}</li>)}</ul></article></div>
<div className="prose" style={{marginTop:32}}><h2>Custom scope, honest pricing</h2><p>Every engagement is customised to your pages, features and timeline. SEO Starter is $50 per month for 20–30 quality articles and SEO Growth is $120 per month for 60 quality articles; website packages start from $249. Your final cost, timeline and review milestones are confirmed after project confirmation, in writing, before work begins. We do not guarantee rankings or AdSense approval.</p></div>
<div className="cta" style={{marginTop:32}}><h2>Discuss this service</h2><p>Tell us the goal and deadline. You will get scope, deliverables and cost drivers before any commitment.</p><a className="btn" href="/contact">Start a project</a> <a className="btn ghost light" href="/pricing">See packages</a></div>
<h2 style={{marginTop:44}}>Related services</h2><div className="grid">{related.map(r=><article className="card" key={r.slug}><h3>{r.title}</h3><p>{r.desc}</p><a className="link" href={`/services/${r.slug}`}>Explore service →</a></article>)}</div>
</section></>}
