"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, CircleHelp, Mail, CalendarDays, Contact, Eye, ShieldCheck, WandSparkles, Users, Ban, Undo2, Search, Send, LayoutTemplate, ClipboardCheck, Megaphone, FileSearch, PenLine, ShoppingCart, X, LockKeyhole, ArrowUp, MessageSquare } from "lucide-react";

type Plan={name:string;price:number;subtitle:string;features:string[];recommended?:boolean;icons:number};
const business:Plan[]=[
{name:"Pro Light",price:39,subtitle:"A simple, professional email foundation.",icons:4,features:["10 GB email storage (approx 50,000 emails)","One-click import of your emails and contacts","Share calendars and contacts with your team","Advanced Anti-Spam / Anti-Virus tools"]},
{name:"Pro Plus",price:89,subtitle:"Everything you need to work smarter.",icons:8,recommended:true,features:["Everything in Pro Light, plus:","30 GB total email storage (approx 1,50,000 emails)","AI writing tools","Multi-account support","Block Sender / Allowlist","Undo Send","Turbo Search"]},
{name:"Premium",price:149,subtitle:"More control for growing teams.",icons:8,features:["Everything in Pro Plus, plus:","50 GB total email storage (approx 2,50,000 emails)","Send as email alias","Unlimited Email Templates","Unlimited Read Receipts","Unlimited Contact Groups","Priority Inbox"]},
{name:"Ultra",price:269,subtitle:"Advanced tools for ambitious teams.",icons:8,features:["Everything in Premium, plus:","100 GB total email storage (approx 5,00,000 emails)","AI writing tools, unlimited","Appointment Booking","Email Campaigns","Advanced Tracking"]}
];
const microsoft:Plan[]=[
{name:"Microsoft 365 Basic",price:99,subtitle:"Professional email and essential tools.",icons:4,features:["Professional business email","50 GB mailbox storage","Web and mobile versions of Office apps","Calendar and contacts"]},
{name:"Microsoft 365 Standard",price:199,subtitle:"Work from anywhere with Office apps.",icons:8,recommended:true,features:["Everything in Basic, plus:","Desktop Office apps","1 TB cloud storage per user","Business-class email","Online meetings"]},
{name:"Microsoft 365 Premium",price:349,subtitle:"Security and productivity for teams.",icons:8,features:["Everything in Standard, plus:","Advanced cyberthreat protection","Device management","Access controls","Priority support"]},
{name:"Microsoft 365 Plus",price:499,subtitle:"A complete productivity suite.",icons:8,features:["Everything in Premium, plus:","Advanced compliance tools","Enhanced identity protection","Expanded collaboration","Premium support"]}
];
const iconSet=[Mail,CalendarDays,Contact,Eye,ClipboardCheck,WandSparkles,Users,Ban,Undo2,Search,Send,LayoutTemplate,Megaphone,FileSearch,PenLine,ShieldCheck];
export default function Home(){
 const [tab,setTab]=useState<"business"|"microsoft">("business");
 const [term,setTerm]=useState<"1-year"|"2-year">("1-year");
 const [cart,setCart]=useState<Plan[]>([]);
 const [checkout,setCheckout]=useState(false);
 const [confirmed,setConfirmed]=useState(false);
 const plans=tab==="business"?business:microsoft;
 const total=useMemo(()=>cart.reduce((s,p)=>s+p.price*(term==="1-year"?1:2),0),[cart,term]);
 const add=(p:Plan)=>setCart(old=>[...old,p]);
 const remove=(i:number)=>setCart(old=>old.filter((_,n)=>n!==i));
 return <main className="min-h-screen bg-white text-[#111]">
  <div className="sticky top-0 z-30 border-b border-[#e5e5e5] bg-white">
   <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6"><a href="#" className="text-[23px] font-extrabold tracking-tight">CloudStack<span className="text-[#18c8c8]">.</span></a><div className="hidden items-center gap-8 text-sm font-medium md:flex"><a href="#plans">Email plans</a><a href="#how">How it works</a><a href="#faq">FAQ</a></div><button onClick={()=>setCheckout(true)} className="relative rounded-full bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-[#292929]"><ShoppingCart className="mr-2 inline h-4 w-4"/>Cart ({cart.length})</button></div>
   <div className="border-t border-[#ededed]"><div className="mx-auto flex max-w-[1440px] items-center gap-7 overflow-x-auto px-6 py-3 text-sm"><b className="whitespace-nowrap">Email and Microsoft 365</b><a href="#plans" className="whitespace-nowrap rounded-md bg-[#f1f1f1] px-3 py-2">Business Email</a><button onClick={()=>setTab("microsoft")} className="whitespace-nowrap">Microsoft 365</button><a href="#how" className="whitespace-nowrap">CloudStack App</a></div></div>
  </div>
  <div className="mx-auto max-w-[1440px] px-6">
   <div className="sticky top-[128px] z-20 flex w-fit items-center gap-2 rounded-full bg-[#f5f6f7] p-1.5 text-xs font-semibold shadow-sm"><a href="#plans" className="rounded-full px-3 py-2">↑</a><a href="#plans" className="rounded-full bg-black px-5 py-2.5 text-white">Plans and Pricing</a><a href="#how" className="rounded-full px-4 py-2.5">Copilot</a><a href="#how" className="rounded-full px-4 py-2.5">How It Works</a></div>
   <section id="plans" className="pb-24 pt-10">
    <h1 className="text-center text-4xl font-bold tracking-tight md:text-5xl">Choose the plan that suits your business</h1>
    <div className="mx-auto mt-9 flex w-fit rounded-full border border-[#dedede] p-1">
     <button onClick={()=>setTab("business")} className={`rounded-full px-7 py-3 text-center text-sm font-semibold ${tab==="business"?"bg-black text-white":"bg-white text-black"}`}>Business Email<small className="block font-normal">Powerful, flexible, and secure</small></button>
     <button onClick={()=>setTab("microsoft")} className={`rounded-full px-7 py-3 text-center text-sm font-semibold ${tab==="microsoft"?"bg-black text-white":"bg-white text-black"}`}>Microsoft 365 Email<small className="block font-normal">Get trusted productivity tools</small></button>
    </div>
    <div className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full bg-[#f5f5f5] p-1 text-sm"><button onClick={()=>setTerm("1-year")} className={`rounded-full px-5 py-2 ${term==="1-year"?"bg-white shadow":""}`}>1-year term</button><button onClick={()=>setTerm("2-year")} className={`rounded-full px-5 py-2 ${term==="2-year"?"bg-white shadow":""}`}>2-year term</button></div>
    <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
     {plans.map((p,idx)=><article key={p.name} className={`relative mt-5 flex flex-col rounded-2xl border bg-white px-6 pb-6 pt-8 ${p.recommended?"border-[#19c9c9] border-2 shadow-lg":"border-[#dedede]"}`}>
      {p.recommended&&<div className="absolute -top-9 left-0 right-0 rounded-t-xl bg-[#20caca] py-2.5 pl-6 text-xs font-bold">RECOMMENDED</div>}
      <div className="mb-7 grid grid-cols-4 gap-3">{iconSet.slice(0,p.icons).map((I,i)=><span key={i} className={`grid h-9 w-9 place-items-center rounded-md text-white ${["bg-blue-600","bg-amber-400","bg-violet-500","bg-green-600","bg-yellow-400","bg-purple-700","bg-emerald-600","bg-sky-700"][i%8]}`}><I className="h-5 w-5"/></span>)}</div>
      <h2 className="text-2xl font-bold">{p.name}</h2><div className="mt-3 flex items-baseline gap-1"><span className="text-4xl font-bold">₹ {p.price.toFixed(2)}</span><span className="text-xs font-semibold">per mailbox/mo</span></div><p className="text-xs text-[#555]">For first {term==="1-year"?"1-year":"2-year"} term*</p>
      <button onClick={()=>add(p)} className="mt-5 rounded-md bg-black py-3 text-sm font-semibold text-white hover:bg-[#282828]">Add to Cart</button>
      <p className="mt-5 text-sm font-medium">{idx===0?"Pro Light includes:":`Everything in ${plans[idx-1].name}, plus:`}</p>
      <ul className="mt-2 space-y-2 text-sm leading-5">{p.features.map((f,i)=><li key={f} className="flex gap-2"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border border-[#ddd]"><Check className="h-3.5 w-3.5"/></span><span>{f} <CircleHelp className="ml-1 inline h-3.5 w-3.5 text-[#777]"/></span></li>)}</ul>
     </article>)}
    </div>
    <p className="mt-6 text-center text-xs text-[#666]">*Illustrative demo pricing for this CloudStack prototype. Renewal pricing and taxes are not charged.</p>
   </section>
  </div>
  <section id="how" className="border-y border-[#eee] bg-[#fafafa] py-20"><div className="mx-auto max-w-6xl px-6"><h2 className="text-3xl font-bold">Email that works for your business</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{[["Choose a plan","Compare features and select the mailbox plan that fits your team."],["Add mailboxes","Build a cart with the number of plans you need."],["Review your order","Check the demo order summary before continuing."]].map(([a,b])=><div key={a} className="rounded-xl border border-[#e5e5e5] bg-white p-6"><h3 className="font-bold">{a}</h3><p className="mt-2 text-sm leading-6 text-[#666]">{b}</p></div>)}</div></div></section>
  <section id="faq" className="mx-auto max-w-4xl px-6 py-20"><h2 className="text-3xl font-bold">Frequently asked questions</h2>{[["Can I add more than one plan?","Yes. Add multiple plan items to your demo cart."],["Are these live subscriptions?","No. This is a non-production demonstration storefront. No mailbox or paid subscription is provisioned."],["Does checkout charge a card?","No. The checkout is a visual demo only and never requests or processes payment credentials."]].map(([q,a])=><details key={q} className="border-b border-[#e5e5e5] py-5"><summary className="cursor-pointer font-semibold">{q}<ChevronDown className="float-right h-5 w-5"/></summary><p className="mt-3 text-sm text-[#666]">{a}</p></details>)}</section>
  <footer className="border-t border-[#eee] py-8 text-center text-sm text-[#666]">© 2026 CloudStack · Independent demo storefront. Not affiliated with GoDaddy or Microsoft.</footer>
  <div className="fixed bottom-5 right-6 z-30"><button onClick={()=>setCheckout(true)} className="rounded-full border border-[#ddd] bg-white px-5 py-3 text-sm font-semibold shadow-lg"><MessageSquare className="mr-2 inline h-4 w-4"/>Contact Us</button></div>
  {checkout&&<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"><div className="w-full max-w-lg rounded-2xl bg-white p-6 text-[#111] shadow-2xl"><div className="flex items-center justify-between"><h2 className="text-2xl font-bold">{confirmed?"Demo complete":"Your cart"}</h2><button onClick={()=>{setCheckout(false);setConfirmed(false)}}><X/></button></div>
   {confirmed?<div className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50 p-5"><Check className="h-8 w-8 text-emerald-600"/><h3 className="mt-3 font-bold">Demo confirmation recorded</h3><p className="mt-2 text-sm text-emerald-800">No payment was processed. No real order or subscription has been created.</p></div>:<><div className="mt-4 rounded-lg border-2 border-amber-400 bg-amber-50 p-3 text-sm font-semibold text-amber-900">DEMO CHECKOUT — NO REAL PAYMENT. Do not enter card or banking details.</div><div className="mt-5 space-y-3">{cart.length===0?<p className="py-8 text-center text-sm text-[#666]">Your cart is empty. Add a plan to continue.</p>:cart.map((p,i)=><div key={i} className="flex items-center justify-between border-b pb-3 text-sm"><div><b>{p.name}</b><p className="text-[#666]">₹{p.price.toFixed(2)} / mailbox / month</p></div><button onClick={()=>remove(i)} className="text-red-600">Remove</button></div>)}</div><div className="mt-5 flex justify-between text-lg font-bold"><span>Demo estimate</span><span>₹{total.toFixed(2)}</span></div><p className="mt-2 text-xs text-[#666]">Illustrative total only. No payment gateway is connected.</p><button disabled={!cart.length} onClick={()=>setConfirmed(true)} className="mt-6 w-full rounded-lg bg-black py-3 font-semibold text-white disabled:opacity-40">Confirm demo step (no charge)</button></>}
  </div></div>}
 </main>
}
