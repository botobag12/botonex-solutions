import {services} from "../lib/data";import {posts} from "../lib/blog";
export default function sitemap(){const base=process.env.NEXT_PUBLIC_SITE_URL||"https://botonex-solutions.vercel.app";
const core=["","/projects","/services","/pricing","/about","/blog","/contact","/privacy","/terms"];
const svc=services.map(s=>`/services/${s.slug}`);const blog=posts.map(p=>`/blog/${p.slug}`);
return [...core,...svc,...blog].map(p=>({url:base+p,lastModified:new Date(),changeFrequency:"monthly",priority:p===""?1:.8}))}
