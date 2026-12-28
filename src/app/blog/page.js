import {posts,blogCategories} from "../../lib/blog";
import BlogIndex from "../../components/BlogIndex";
export const metadata={title:"Blog",description:"Botonex Solutions articles on Next.js, Vercel, Cloudflare, cost engineering and technical SEO.",alternates:{canonical:"/blog"}};
export default function P(){return <><div className="pagehead"><div className="eyebrow">Botonex Journal</div><h1>Engineering, ranking and cost.</h1><p>Practical articles from building live platforms: Next.js, Vercel, Cloudflare, cost engineering and technical SEO.</p></div>
<section><BlogIndex posts={posts} categories={blogCategories}/></section></>}
