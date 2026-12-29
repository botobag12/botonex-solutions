"use server";
import {headers} from "next/headers";
import {redirect} from "next/navigation";
import {saveMessage,audit} from "../../lib/store";

const hits=new Map();
export async function sendMessage(fd){
 const ip=(await headers()).get("x-forwarded-for")?.split(",")[0]||"local";
 const now=Date.now();const list=(hits.get(ip)||[]).filter(t=>now-t<3600*1000);
 if(list.length>=5)redirect("/contact?error=rate-limited");
 const name=String(fd.get("name")||"").trim().slice(0,200);
 const email=String(fd.get("email")||"").trim().slice(0,200);
 const subject=String(fd.get("subject")||"Project enquiry").trim().slice(0,300);
 const body=String(fd.get("body")||"").trim().slice(0,5000);
 if(fd.get("website"))redirect("/contact?sent=1"); // honeypot: silently drop bots
 if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||body.length<10)redirect("/contact?error=invalid");
 list.push(now);hits.set(ip,list);
 const id=saveMessage({name,email,subject,body});
 audit(email,"create","message",id,subject);
 redirect("/contact?sent=1");
}
