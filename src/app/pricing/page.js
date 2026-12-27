import {websitePackages,seoPlans} from "../../lib/data";
export const metadata={title:"Pricing",description:"Botonex Solutions website packages from $499 and existing-site SEO from $299 for one month, $749 for three months, $2,499 for one year. Scope-dependent, no ranking or AdSense guarantees.",alternates:{canonical:"/pricing"}};
export default function P(){return <>
<div className="pagehead"><h1>Pricing</h1><p>Clear starting-from prices in USD. Every project is scoped in writing before work starts, from first discussion to design, deployment, AdSense policy readiness, content publishing and monetisation preparation.</p></div>
<section><div className="kicker">New websites & platforms</div><h2>Build packages</h2>
<div className="grid">{websitePackages.map(p=><article className={"card price"+(p.featured?" featured":"")} key={p.name}><h3>{p.name}</h3><div className="amount">{p.price}</div><p>{p.for}</p><ul>{p.items.map(i=><li key={i}>{i}</li>)}</ul><p><a className="link" href="/contact">Discuss this package →</a></p></article>)}</div></section>
<section className="alt"><div className="kicker">Existing websites</div><h2>SEO by duration</h2>
<div className="grid">{seoPlans.map(p=><article className={"card price"+(p.featured?" featured":"")} key={p.name}><h3>{p.name}</h3><div className="amount">{p.price}</div><p>{p.duration}</p><ul>{p.items.map(i=><li key={i}>{i}</li>)}</ul><p><a className="link" href="/contact">Start with an audit →</a></p></article>)}</div>
<div className="prose" style={{marginTop:36}}><h3>How pricing works</h3>
<p>Prices are starting points. Final cost depends on pages, features, integrations, content volume and timeline, and is confirmed in a written scope before any work begins. Domain registration, hosting and paid third-party services are paid directly by you or charged at cost, so accounts stay in your name.</p>
<p>We build to Google and AdSense published quality criteria from day one and measure indexing before applying. No honest builder can guarantee rankings, traffic or AdSense approval, and we do not promise them.</p></div>
<div className="cta" style={{marginTop:36}}><h2>Not sure which package fits?</h2><p>Send your goal and current site if any. You will get a scoped recommendation and fixed price before any commitment.</p><a className="btn" href="/contact">Contact Botonex</a></div></section>
</>}
