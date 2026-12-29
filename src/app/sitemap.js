import {getServices,getPosts} from "../lib/store";
export const dynamic="force-dynamic";
export default function sitemap(){const base=process.env.NEXT_PUBLIC_SITE_URL||"https://botonex-solutions.vercel.app";
const core=["","/projects","/services","/pricing","/about","/blog","/contact","/privacy","/terms"];
const svc=getServices().map(s=>`/services/${s.slug}`);const blog=getPosts().map(p=>`/blog/${p.slug}`);
return [...core,...svc,...blog].map(p=>({url:base+p,lastModified:new Date(),changeFrequency:"monthly",priority:p===""?1:.8}))}
