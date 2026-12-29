export default function Blocks({blocks}){
 return <>{(blocks||[]).map((b,i)=>{
  switch(b.type){
   case "heading":return b.level===3?<h3 key={i}>{b.text}</h3>:<h2 key={i}>{b.text}</h2>;
   case "paragraph":return <p key={i}>{b.text}</p>;
   case "quote":return <blockquote key={i} className="quote">{b.text}</blockquote>;
   case "callout":return <div key={i} className="callout">{b.text}</div>;
   case "list":return <ul key={i} className="ticks">{b.items.map((x,j)=><li key={j}>{x}</li>)}</ul>;
   case "table":return <div key={i} className="table-wrap"><table className="table">
     {b.head?.length>0&&<thead><tr>{b.head.map((h,j)=><th key={j}>{h}</th>)}</tr></thead>}
     <tbody>{b.rows.map((r,j)=><tr key={j}>{r.map((c,k)=><td key={k}>{c}</td>)}</tr>)}</tbody></table></div>;
   case "link":return <p key={i}><a className="link" href={b.url}>{b.text||b.url}</a></p>;
   case "image":return <figure key={i} className="block-img"><img src={b.url} alt={b.alt||""} loading="lazy"/>
     {b.caption&&<figcaption className="meta">{b.caption}</figcaption>}</figure>;
   case "faq":return <div key={i} className="faq">{b.items.map((x,j)=>
     <details key={j}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>;
   default:return null;
  }})}</>;
}
export function Promotions({items}){
 if(!items?.length)return null;
 return <section className="promo-sec">{items.map(p=><div className="cta promo" key={p.id}>
  <h2>{p.title}</h2>{p.body&&<p>{p.body}</p>}
  {p.cta_url&&<a className="btn" href={p.cta_url}>{p.cta_label||"Learn more"}</a>}</div>)}</section>;
}
