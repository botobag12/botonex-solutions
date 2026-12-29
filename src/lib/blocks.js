// Structured blog blocks: validated data, never raw HTML. Rendered with React
// escaping; links/images must be https or same-site paths.
const TYPES=["heading","paragraph","list","table","quote","callout","link","image","faq"];
const str=(v,max=4000)=>typeof v==="string"?v.slice(0,max):"";
const safeUrl=u=>typeof u==="string"&&(u.startsWith("https://")||(u.startsWith("/")&&!u.startsWith("//")))?u.slice(0,500):"";
export function validateBlocks(input){
 let blocks=input;
 if(typeof input==="string"){try{blocks=JSON.parse(input);}catch{throw new Error("Blocks must be valid JSON.");}}
 if(!Array.isArray(blocks)||blocks.length>200)throw new Error("Blocks must be a JSON array (max 200).");
 return blocks.map((b,i)=>{
  if(!b||!TYPES.includes(b.type))throw new Error(`Block ${i+1}: type must be one of ${TYPES.join(", ")}.`);
  switch(b.type){
   case "heading":return{type:b.type,level:[2,3].includes(b.level)?b.level:2,text:str(b.text,300)};
   case "paragraph":case "quote":case "callout":return{type:b.type,text:str(b.text)};
   case "list":return{type:b.type,items:(Array.isArray(b.items)?b.items:[]).slice(0,50).map(x=>str(x,500)).filter(Boolean)};
   case "table":return{type:b.type,head:(Array.isArray(b.head)?b.head:[]).slice(0,8).map(x=>str(x,200)),
     rows:(Array.isArray(b.rows)?b.rows:[]).slice(0,50).map(r=>(Array.isArray(r)?r:[]).slice(0,8).map(x=>str(x,500)))};
   case "link":{const url=safeUrl(b.url);if(!url)throw new Error(`Block ${i+1}: link url must be https or same-site.`);return{type:b.type,text:str(b.text,300),url};}
   case "image":{const url=safeUrl(b.url);if(!url)throw new Error(`Block ${i+1}: image url must be https or same-site.`);return{type:b.type,url,alt:str(b.alt,300),caption:str(b.caption,500)};}
   case "faq":return{type:b.type,items:(Array.isArray(b.items)?b.items:[]).slice(0,30).map(x=>({q:str(x?.q,300),a:str(x?.a,2000)})).filter(x=>x.q&&x.a)};
  }
 });
}
export const BLOCK_TEMPLATE=JSON.stringify([
 {type:"heading",level:2,text:"Section heading"},
 {type:"paragraph",text:"Write the article text here."},
 {type:"list",items:["First point","Second point"]},
 {type:"table",head:["Option","Price"],rows:[["SEO Starter","$50/month"]]},
 {type:"faq",items:[{q:"Question?",a:"Answer."}]}
],null,2);
