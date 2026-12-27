import React,{useState} from "react";
import {Chart} from "./worlds";

const green="w-full rounded-xl bg-green-500 hover:bg-green-400 py-2 font-bold";
const START=`<h1 style="color:#007bff">Hello SkillMaster!</h1>
<p>Learn. Practice. Master.</p>`;

function Panel({icon,title,sub,color,tabs,children}){
 return <section className="rounded-2xl border p-3 space-y-2 bg-[#0c1438]" style={{borderColor:color}}>
  <header className="flex items-center gap-3 rounded-xl p-3" style={{background:`linear-gradient(90deg,${color}88,#0c1438)`}}><span className="text-4xl">{icon}</span><div><h2 className="text-xl font-bold">{title}</h2><p className="text-xs">{sub}</p></div></header>
  <div className="flex gap-2 text-sm">{tabs.map(([n,fn],i)=><button key={n} onClick={fn} className={"flex-1 rounded-lg py-2 border border-white/10 "+(i?"":"bg-blue-600")}>{n}</button>)}</div>{children}</section>}
const Done=({ok,text,xp,coins})=>ok?<p role="status" className="rounded-xl border border-green-500 bg-green-950 p-2 text-sm">✅ {text} <b className="text-amber-300">+{xp} XP 🪙 +{coins}</b></p>:null;

export default function Home({T,me,go,award}){
 const [code,setCode]=useState(START),[shown,setShown]=useState(START),[quiz,setQuiz]=useState(""),[cmd,setCmd]=useState(""),[out,setOut]=useState(["help: nmap 192.168.1.10, block <IP>"]);
 const has=k=>me.done.includes(k);
 const run=()=>{setShown(code);award("site1",code)};
 const term=async e=>{if(e.key!=="Enter")return;const c=cmd.trim();let r="command not found";
  if(c==="nmap 192.168.1.10")r="Open ports: 22/tcp SSH, 80/tcp HTTP, 443/tcp HTTPS\n⚠ Suspicious IP: 192.168.1.50";
  if(c.startsWith("block "))r=await award("net1",c.slice(6))?"Blocked (simulation).":"That is not the suspicious IP.";
  setOut([...out,"$ "+c,r]);setCmd("")};
 const answer=async a=>setQuiz(await award("eng1",a)?"":T(["Not yet, try again.","Weli ma aha, mar kale isku day."]));
 const ring=(name,ids,c)=>{const p=Math.round(ids.filter(has).length/ids.length*100);return <div key={name} className="text-center text-sm"><div className="w-20 h-20 mx-auto rounded-full grid place-items-center" style={{background:`conic-gradient(${c} ${p}%,#1e2a5a 0)`}}><span className="w-16 h-16 rounded-full bg-[#0c1438] grid place-items-center font-bold">{p}%</span></div>{name}</div>};
 const n=me.done.length;
 return <div className="grid xl:grid-cols-2 gap-3 items-start">
  <div className="space-y-3">
   <Panel icon="🐍" title="Python World" sub="Code • Build • Innovate" color="#3b82f6" tabs={[[T(["Website Builder","Dhis Website"]),()=>go("py")],[T(["Robot lessons","Casharrada Robot"]),()=>go("py")]]}>
    <div className="grid sm:grid-cols-2 gap-2"><textarea aria-label="HTML" spellCheck="false" className="h-44 rounded-lg bg-[#070b1f] p-2 font-mono text-xs" value={code} onChange={e=>setCode(e.target.value)}/><iframe title="preview" sandbox="" srcDoc={shown} className="h-44 w-full rounded-lg bg-white"/></div>
    <button className={green} onClick={run}>▶ {T(["Run code","Ku socodsii"])}</button><Done ok={has("site1")} text={T(["Website created!","Website-ka waa la sameeyay!"])} xp={50} coins={30}/></Panel>
   <Panel icon="📊" title="Forex World" sub="Learn • Analyze • Trade" color="#22c55e" tabs={[[T(["Candlestick basics","Aasaaska shumaca"]),()=>go("fx")],[T(["Trading simulator","Tababarka ganacsiga"]),()=>go("fx")]]}>
    <Chart T={T}/>
    <div className="rounded-xl bg-white/5 p-3 text-sm"><b>💡 Bullish Engulfing</b><p>{T(["A green candle fully covers the previous red one. It can hint at a rise, but it is never a guarantee.","Shumac cagaaran oo si buuxda u daboola kii guduudnaa. Waxay tilmaami kartaa kor u kac, balse dammaanad ma aha."])}</p>
     <p className="mt-2 font-bold">{T(["Quiz: which pattern is this?","Su’aal: qaabkee waa kan?"])}</p><div className="flex gap-2">{["doji","engulfing","hammer"].map(a=><button key={a} className="flex-1 rounded-lg bg-blue-600 py-1" onClick={()=>answer(a)}>{a}</button>)}</div><p>{quiz}</p></div>
    <Done ok={has("eng1")} text={T(["Correct!","Sax!"])} xp={40} coins={30}/></Panel></div>
  <div className="space-y-3">
   <Panel icon="🛡️" title="Cyber Security Lab" sub="Hack • Defend • Secure" color="#a855f7" tabs={[["Linux Terminal",()=>go("cy")],[T(["Lessons","Casharro"]),()=>go("cy")]]}>
    <p className="rounded-xl bg-white/5 p-3 text-sm">💡 {T(["Find the open ports and block the suspicious IP.","Raadi albaabada furan, kadibna xir IP-ga shakiga leh."])}</p>
    <div className="grid sm:grid-cols-2 gap-2"><div className="bg-black rounded-xl p-2 font-mono text-xs text-green-400"><pre className="h-36 overflow-auto whitespace-pre-wrap">{out.join("\n")}</pre>$ <input aria-label="Terminal" className="bg-transparent outline-none w-5/6" value={cmd} onChange={e=>setCmd(e.target.value)} onKeyDown={term}/></div>
     <svg viewBox="0 0 200 150" className="rounded-xl bg-[#070b1f]" role="img" aria-label="Network map">{[[30,25],[100,18],[170,25],[30,115],[170,115]].map(([x,y],i)=><g key={i}><path d={`M100 75L${x} ${y}`} stroke="#22d3ee"/><text x={x} y={y+6} fontSize="22" textAnchor="middle">💻</text></g>)}<text x="100" y="85" fontSize="34" textAnchor="middle">🗄️</text><text x="100" y="140" fontSize="10" textAnchor="middle" fill={has("net1")?"#22c55e":"#f87171"}>{has("net1")?"✔ Blocked":"⚠ 192.168.1.50"}</text></svg></div>
    <Done ok={has("net1")} text={T(["Suspicious IP blocked.","IP-ga shakiga leh waa la xiray."])} xp={70} coins={50}/></Panel>
   <section className="rounded-2xl border border-purple-500 bg-[#0c1438] p-3"><h2 className="font-bold mb-2">{T(["Your progress","Horumarkaaga"])}</h2><div className="flex justify-around">{ring("Python",["py1","py2","py3","site1","web1"],"#22c55e")}{ring("Forex",["fx1","fx2","fx3","eng1"],"#14b8a6")}{ring("Cyber",["cy1","cy2","cy3","net1"],"#22d3ee")}</div></section>
   <section className="rounded-2xl border border-purple-500 bg-[#0c1438] p-3 flex justify-around text-center text-sm">{[["⭐","Beginner",1],["🛡️","Pro Learner",5],["👑","Master",13]].map(([i,t,need])=><div key={t} className={n>=need?"":"opacity-30"}><div className="text-4xl">{i}</div>{t}</div>)}</section>
   <section className="rounded-2xl border border-amber-500 bg-gradient-to-r from-purple-900 to-indigo-900 p-4 text-center"><b className="text-amber-300 text-lg">🏆 {n>=13?T(["You are a SkillMaster!","Waxaad tahay SkillMaster!"]):T(["Become a SkillMaster!","Noqo SkillMaster!"])}</b><p className="text-sm">{T(["Keep going to unlock the next level.","Sii wad si aad u furto heerka xiga."])}</p></section></div></div>}
