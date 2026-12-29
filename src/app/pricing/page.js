import {getPackages,getPromotions} from "../../lib/store";
import {Promotions} from "../../components/Blocks";
export const metadata={title:"Pricing",description:"Botonex Solutions website packages from $249. SEO Starter $50/month for 20–30 quality articles, SEO Growth $120/month for 60 quality articles. Scope-dependent, no ranking or AdSense guarantees.",alternates:{canonical:"/pricing"}};
export default function P(){const websitePackages=getPackages("website");const seoPlans=getPackages("seo");
const base=process.env.NEXT_PUBLIC_SITE_URL||"https://botonex-solutions.vercel.app";
const schema={"@context":"https://schema.org","@type":"Organization",name:"Botonex Solutions",url:base,
 email:"rahathussain.projects@gmail.com",founder:{"@type":"Person",name:"Rahat Hussain"},
 makesOffer:[...websitePackages,...seoPlans].map(p=>({"@type":"Offer",name:p.name,priceCurrency:"USD",
  description:[p.duration,p.for,...p.items].filter(Boolean).join(". "),
  ...(p.price.match(/\$([\d,]+)/)?{price:p.price.match(/\$([\d,]+)/)[1].replace(",","")}:{})}))};
return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
<div className="pagehead"><h1>Pricing</h1><p>Clear starting-from prices in USD. Websites from $249. SEO from $50/month for 20–30 quality articles, or $120/month for 60 quality articles. Every project is scoped in writing before work starts.</p></div>
<Promotions items={getPromotions("pricing")}/>
<section><div className="kicker">New websites & platforms</div><h2>Packages you can customise</h2><p className="sub">Start from a package, then customise pages, features and integrations to your demand. Added scope adjusts the price transparently. Timeline, final cost and review milestones are confirmed after project confirmation, in writing, before work begins.</p>
<div className="grid">{websitePackages.map(p=><article className={"card price"+(p.featured?" featured":"")} key={p.name}><h3>{p.name}</h3><div className="amount">{p.price}</div><p>{p.for}</p><ul>{p.items.map(i=><li key={i}>{i}</li>)}</ul><p><a className="link" href="/contact">Discuss this package →</a></p></article>)}</div></section>
<section className="alt"><div className="kicker">Existing websites</div><h2>Monthly SEO with quality articles</h2>
<p className="sub">SEO Starter is $50 per month for 20–30 quality articles. SEO Growth is $120 per month for 60 quality articles. Article topics are scoped to your niche and search intent, published on a staggered schedule with internal linking, technical fixes and a monthly Search Console report. Quality means researched, structured and useful — never thin or duplicated filler.</p>
<div className="grid">{seoPlans.map(p=><article className={"card price"+(p.featured?" featured":"")} key={p.name}><h3>{p.name}</h3><div className="amount">{p.price}</div><p>{p.duration}</p><ul>{p.items.map(i=><li key={i}>{i}</li>)}</ul><p><a className="link" href="/contact">Start with an audit →</a></p></article>)}</div>
<div className="prose" style={{marginTop:36}}><h3>How pricing works</h3>
<p>Prices are starting points. Final cost depends on pages, features, integrations, content volume and timeline, and is confirmed in a written scope before any work begins. Domain registration, hosting and paid third-party services are paid directly by you or charged at cost, so accounts stay in your name.</p>
<p>We build to Google and AdSense published quality criteria from day one and measure indexing before applying. No honest builder can guarantee rankings, traffic or AdSense approval, and we do not promise them.</p></div>
<div className="cta" style={{marginTop:36}}><h2>Not sure which package fits?</h2><p>Send your goal and current site if any. You will get a scoped recommendation and fixed price before any commitment.</p><a className="btn" href="/contact">Contact Botonex</a></div></section>
</>}
