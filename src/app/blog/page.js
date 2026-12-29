import {blogCategories} from "../../lib/blog";
import {getPosts,getPromotions} from "../../lib/store";
import BlogIndex from "../../components/BlogIndex";
import {Promotions} from "../../components/Blocks";
export const dynamic="force-dynamic";
export const metadata={title:"Blog",description:"Botonex Solutions articles on Next.js, Vercel, Cloudflare, cost engineering and technical SEO.",alternates:{canonical:"/blog"}};
export default function P(){const posts=getPosts();const cats=[...new Set([...blogCategories,...posts.map(p=>p.category)])];
return <><div className="pagehead"><div className="eyebrow">Botonex Journal</div><h1>Engineering, ranking and cost.</h1><p>Practical articles from building live platforms: Next.js, Vercel, Cloudflare, cost engineering and technical SEO.</p></div>
<Promotions items={getPromotions("blog")}/>
<section><BlogIndex posts={posts.map(({slug,title,excerpt,category,date,read})=>({slug,title,excerpt,category,date,read}))} categories={cats}/></section></>}
