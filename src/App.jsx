import React,{useState,useEffect} from "react";
import {L,W,card,btn,field} from "./data";
import {Python,Chart,Cyber} from "./worlds";
import Home from "./Home";
import WebLab from "./WebLab";

const NAV=[["home","🏠","Dashboard","Bogga hore"],["py","💻","Python World","Dunida Python"],["fx","📊","Forex World","Dunida Forex"],["cy","🛡️","Cyber Security","Amniga"],["challenges","🏆","Challenges","Tartanno"],["certs","🎖️","Certificates","Shahaadooyin"],["board","📶","Leaderboard","Hormuudka"],["profile","👤","Profile","Koontada"],["settings","⚙️","Settings","Dejinta"]];
const ICON={py:"🐍",fx:"📈",cy:"🛡️"};

function download(name,world){
 const c=document.createElement("canvas");c.width=1200;c.height=800;const g=c.getContext("2d");
 g.fillStyle="#070d24";g.fillRect(0,0,1200,800);g.strokeStyle="#fbbf24";g.lineWidth=10;g.strokeRect(40,40,1120,720);g.textAlign="center";
 [["SkillMaster",64,180],["Certificate of completion / Shahaado",36,270],[name,72,430],[world,48,540],[new Date().toLocaleDateString("en-GB"),28,680]].forEach(([t,s,y])=>{g.fillStyle=y===430?"#fbbf24":"#fff";g.font=`bold ${s}px sans-serif`;g.fillText(t,600,y,1040)});
 const a=document.createElement("a");a.href=c.toDataURL();a.download="skillmaster-certificate.png";a.click()}

export default function App(){
 const [so,setSo]=useState(true),[tok,setTok]=useState(()=>localStorage.smToken),[me,setMe]=useState(null),[page,setPage]=useState("home"),[id,setId]=useState(null),[f,setF]=useState({name:"",password:""}),[ans,setAns]=useState(""),[note,setNote]=useState(""),[students,setStudents]=useState([]);
 const T=p=>p[so?1:0];
 const signOut=()=>{delete localStorage.smToken;setTok(null);setMe(null);setStudents([]);setId(null);setPage("home")};
 const api=async(u,body)=>{const r=await fetch("/api/"+u,{method:body?"POST":"GET",headers:{"Content-Type":"application/json",Authorization:"Bearer "+tok},body:body&&JSON.stringify(body)});
  const j=await r.json().catch(()=>({detail:"Server error"}));
  if(!r.ok){if(r.status===401&&u==="me")signOut();throw Error(typeof j.detail==="string"?j.detail:T(["Name: 3+ characters. Password: 8+.","Magaca: 3+ xaraf. Password: 8+."]))}return j};
 const fail=e=>setNote(e.message);
 const load=()=>api("me").then(setMe).catch(fail);
 useEffect(()=>{if(tok)load()},[tok]);
 const auth=k=>api(k,f).then(j=>{localStorage.smToken=j.token;setTok(j.token);setNote("")}).catch(fail);
 const submit=a=>api("complete",{lesson:id,answer:a}).then(r=>{setNote(r.correct?T(["Correct! Level complete.","Sax! Heerka waad dhammaysay."]):T(["Not yet. Try again.","Weli ma aha. Mar kale isku day."]));load()}).catch(fail);
 const lang=<button className="underline text-sm" onClick={()=>setSo(!so)}>{so?"English":"Soomaali"}</button>;
 const brand=<div><h1 className="text-2xl font-black text-sky-300">SkillMaster</h1><p className="text-sm text-slate-400">{T(["Learn • Practice • Master","Baro • Ku celi • Ku xeeldheerow"])}</p></div>;
 if(!tok||!me)return <main className="max-w-sm mx-auto p-6 pt-16 space-y-3">{brand}
  <input className={field} placeholder={T(["Name","Magaca"])} onChange={e=>setF({...f,name:e.target.value})}/><input type="password" className={field} placeholder="Password" onChange={e=>setF({...f,password:e.target.value})}/>
  <button className={btn+" w-full"} onClick={()=>auth("login")}>{T(["Sign in","Gal"])}</button><button className={btn+" w-full !bg-purple-600"} onClick={()=>auth("register")}>{T(["Create account","Samee koonto"])}</button><p role="alert">{note}</p>{lang}</main>;

 const lessons=me.done.filter(k=>/^(py|fx|cy)\d/.test(k)).length,has=k=>me.done.includes(k),count=w=>[1,2,3].filter(n=>has(w+n)).length;
 const open=k=>{setId(k);setNote("");setAns("")};
 const go=p=>{setPage(p);setId(null);setNote("")};
 const nextOf=w=>w+Math.min(count(w)+1,3);
 const worlds=<div className="grid md:grid-cols-3 gap-4">{Object.entries(W).map(([w,[en,s,c]])=><button key={w} onClick={()=>open(nextOf(w))} className="text-left rounded-3xl p-5 border border-white/10 hover:-translate-y-1 transition" style={{background:`linear-gradient(150deg,${c}55,#0b1330 70%)`}}>
   <div className="text-5xl">{ICON[w]}</div><h2 className="text-lg font-bold mt-3">{T([en,s])}</h2><p className="text-sm">{count(w)}/3</p><progress className="w-full h-2" max="3" value={count(w)}/></button>)}</div>;
 const badges=[["🚀",["First step","Tallaabada koowaad"],me.done.length>0],["🔥",["Daily mission","Hawsha maanta"],me.daily],...Object.keys(W).map(w=>[ICON[w],[W[w][0],W[w][1]],count(w)===3]),["👑",["SkillMaster","SkillMaster"],lessons===9]];
 let view;
 if(id){const l=L[id];view=<>
   <button className="underline" onClick={()=>go(page)}>{T(["Back","Dib"])}</button>
   <section className={card}><h2 className="font-bold text-xl">{T(l.t)}</h2><p>{T(l.d)}</p></section>
   {id[0]==="p"?<Python key={id} id={id} T={T} submit={submit}/>:<>{id[0]==="f"?<Chart key={id} T={T}/>:<Cyber key={id} T={T}/>}
    {l.opts?<div className="flex flex-wrap gap-2">{l.opts.map(o=><button key={o} className={btn} onClick={()=>submit(o)}>{o}</button>)}</div>
    :<div className="flex gap-2"><input className={field} aria-label="Answer" value={ans} onChange={e=>setAns(e.target.value)}/><button className={btn} onClick={()=>submit(ans)}>{T(["Check","Hubi"])}</button></div>}</>}
   <p role="status" className="text-lg text-green-300">{note}</p></>}
 else if(page==="home")view=<Home T={T} me={me} go={go} award={(lesson,answer)=>api("complete",{lesson,answer}).then(r=>{load();return r.correct}).catch(e=>{fail(e);return false})}/>;
 else if(W[page])view=<>
   {page==="py"&&<WebLab T={T} user={me.name} done={has("web1")} submit={code=>api("complete",{lesson:"web1",answer:code}).then(r=>{load();return r.correct}).catch(e=>{fail(e);return false})}/>}
   <section className={card}><h2 className="font-bold">{ICON[page]} {T([W[page][0],W[page][1]])}</h2>
   {[1,2,3].map(n=>{const k=page+n,lock=n>1&&!has(page+(n-1));return <button key={k} disabled={lock} onClick={()=>open(k)} className="block w-full text-left py-3 border-t border-white/10 disabled:opacity-40">{has(k)?"✅":lock?"🔒":"▶"} {T(L[k].t)}</button>})}</section><p>{note}</p></>;
 else if(page==="challenges")view=<>
   <section className={card}><h2 className="font-bold">{T(["Daily mission","Hawsha maanta"])}</h2><p>{me.daily?T(["Done for today.","Maanta waad dhammaysay."]):T(["Finish one new lesson today.","Maanta dhammee hal cashar cusub."])}</p></section></>;
 else if(page==="board")view=   <section className={card}><h2 className="font-bold">{T(["Leaderboard","Hormuudka"])}</h2>{me.board.map(([n,x],i)=><p key={n} className="flex justify-between py-2 border-t border-white/10"><span>{["🥇","🥈","🥉"][i]||i+1} {n}</span><b>{x} XP</b></p>)}</section>;
 else if(page==="certs")view=Object.entries(W).map(([w,[en,s]])=><section key={w} className={card+" flex justify-between items-center gap-3"}><span>{ICON[w]} {T([en,s])} ({count(w)}/3)</span>
   <button className={btn+" !bg-amber-500 disabled:opacity-30"} disabled={count(w)<3} onClick={()=>download(me.name,en)}>{T(["Download","Soo deji"])}</button></section>);
 else if(page==="settings")view=<section className={card+" space-y-3"}><div>{lang}</div><button className={btn+" !bg-red-600"} onClick={signOut}>{T(["Sign out","Ka bax"])}</button></section>;
 else view=<>
   <section className={card}><h2 className="text-xl font-bold">{me.name}</h2><p>{me.role}</p></section>
   <div className="grid grid-cols-3 gap-3">{badges.map(([i,n,ok])=><div key={n[0]} className={card+" text-center "+(ok?"!border-amber-400":"opacity-30")}><div className="text-3xl">{i}</div><small>{T(n)}</small></div>)}</div>
   {me.role==="teacher"&&<section className={card}><button className={btn} onClick={()=>api("students").then(setStudents).catch(fail)}>{T(["Show students","Tus ardayda"])}</button>{students.map(n=><p key={n}>{n}</p>)}</section>}
   <button className={btn+" !bg-red-600"} onClick={signOut}>{T(["Sign out","Ka bax"])}</button></>;
 const lv=1+Math.floor(me.xp/300);
 return <div className="md:pl-52 pb-24 md:pb-0">
  <nav className="fixed z-10 bottom-0 inset-x-0 md:top-0 md:right-auto md:w-52 flex md:flex-col gap-1 overflow-auto bg-[#0a1130] border-t md:border-r border-white/10 p-2 md:p-3">
   <div className="hidden md:block text-center mb-3"><div className="text-4xl">🎓</div><h1 className="text-2xl font-black">Skill<span className="text-amber-400">Master</span></h1><p className="text-xs">Learn • Practice • Master</p></div>
   {NAV.map(([p,i,en,so_])=><button key={p} onClick={()=>go(p)} className={"shrink-0 rounded-xl px-3 py-2 md:text-left text-xs md:text-sm "+(page===p?"bg-blue-600 shadow-lg shadow-blue-600/40":"hover:bg-white/10")}>{i} {T([en,so_])}</button>)}
   <div className="hidden md:block mt-3 rounded-xl border border-amber-600 bg-amber-950/60 p-3 text-center"><div className="text-3xl">🏆</div><b className="text-amber-300">{T(["Level","Heer"])} {lv}</b><p className="text-xs">{T(["Next level","Heerka xiga"])}: {lv*300} XP</p><progress className="w-full h-2" max="300" value={me.xp%300}/></div>
   <div className="hidden md:block mt-2 rounded-xl border border-indigo-500 bg-indigo-950 p-3 text-center text-xs font-bold">🚀<br/>{T(["Study today, build a better tomorrow!","Maanta baro, berri wanaagsan dhiso!"])}</div></nav>
  <div className="flex justify-between items-center gap-2 border-b border-white/10 px-4 py-3 text-sm">
   <button onClick={()=>setSo(!so)}>🌐 {so?"Somali":"English"} ▾</button>
   <div className="flex items-center gap-4"><span>🪙 {me.coins} Coins</span><span>⭐ {me.xp} XP</span><button aria-label="Profile" onClick={()=>go("profile")} className="w-9 h-9 rounded-full bg-blue-600 font-bold uppercase">{me.name[0]}</button></div></div>
  <main className="max-w-7xl mx-auto p-4 space-y-4">{view}</main></div>}
