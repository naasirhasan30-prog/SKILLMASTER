import React,{useState,useEffect} from "react";

const START=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial; text-align: center; background: #0b1a55; color: white; }
    .btn { background: #007bff; color: white; padding: 10px; border: none; border-radius: 8px; }
  </style>
</head>
<body>
  <h1>Welcome to SkillMaster!</h1>
  <p>Learn. Practice. Master.</p>
  <button class="btn">Start Learning</button>
</body>
</html>`;
const TEXT="Together we can build amazing skills!";
const box="rounded-xl border border-white/10 bg-[#101a40] p-3";

export default function WebLab({T,user,done,submit}){
 const key="smWeb:"+user;
 const [code,setCode]=useState(()=>localStorage.getItem(key)??START),[shown,setShown]=useState(code),[width,setWidth]=useState("100%"),[result,setResult]=useState("");
 useEffect(()=>localStorage.setItem(key,code),[code]);
 const low=shown.toLowerCase();
 const steps=[["HTML",/<h1[\s>]/.test(low)],["CSS",/<style[\s>]/.test(low)],[T(["Button","Badhan"]),/<button[\s>]/.test(low)],[T(["Challenge","Tartan"]),done]];
 const pct=steps.filter(s=>s[1]).length*25;
 const send=async()=>{setShown(code);const ok=await submit(code);setResult(ok?T(["Great job! Your website works.","Shaqo fiican! Website-kaagu wuu shaqeeyaa."]):T(["Not yet. Check the h1, the button and the new paragraph.","Weli ma aha. Hubi h1, badhanka iyo paragraph-ka cusub."]))};
 return <div className="space-y-3">
  <header className="rounded-2xl p-5 bg-gradient-to-r from-blue-800 via-indigo-600 to-fuchsia-500 flex items-center gap-4">
   <span className="text-5xl">🐍</span><div className="flex-1"><p>Python World</p><h2 className="text-2xl font-bold">{T(["Build a Personal Website","Dhis Website Gaar ah"])}</h2><p className="text-sm">HTML & CSS</p></div>
   <span className="rounded-full bg-blue-900/70 px-4 py-2 text-sm">{T(["Level 1 Basic","Heer 1 Bilow"])}</span></header>
  <div className="grid xl:grid-cols-2 gap-3">
   <div className="space-y-3">
    <div className={box}><b>💡 {T(["Your task","Hawshaada"])}</b><p className="text-sm">{T(["Build a website with a header, a welcome message and a button.","Dhis website leh madax, fariin soo dhoweyn iyo badhan."])}</p></div>
    <div className={box}>
     <div className="flex justify-between items-center mb-2"><b>{"</>"} {T(["Code editor","Qoraha code-ka"])}</b><span className="text-green-400 text-xs">{T(["Auto save","Si toos ah u kaydsan"])} ✔</span><button className="bg-white/10 rounded-lg px-3 py-1 text-sm" onClick={()=>confirm(T(["Clear the code?","Ma tirtirnaa code-ka?"]))&&setCode("")}>🗑 {T(["Clear","Tirtir"])}</button></div>
     <div className="flex h-72 overflow-y-auto bg-[#070b1f] rounded-lg font-mono text-xs leading-5">
      <pre aria-hidden="true" className="p-2 text-right text-slate-500 select-none">{code.split("\n").map((_,i)=>i+1).join("\n")}</pre>
      <textarea aria-label="HTML" wrap="off" spellCheck="false" rows={code.split("\n").length} className="flex-1 bg-transparent p-2 outline-none resize-none overflow-y-hidden self-start" value={code} onChange={e=>setCode(e.target.value)}/></div>
     <button className="w-full mt-2 rounded-xl bg-green-500 hover:bg-green-400 py-3 font-bold" onClick={()=>setShown(code)}>▶ {T(["Run code","Ku socodsii"])}</button></div></div>
   <div className={box+" flex flex-col min-h-[26rem]"}>
    <div className="flex justify-between mb-2"><b>👁 {T(["Live preview","Muuqaalka tooska ah"])}</b><span>{[["🖥","100%"],["📟","70%"],["📱","320px"]].map(([i,w])=><button key={w} aria-label={w} onClick={()=>setWidth(w)} className={"px-2 py-1 rounded-lg "+(width===w?"bg-blue-600":"")}>{i}</button>)}</span></div>
    <iframe title="preview" sandbox="" srcDoc={shown} style={{width}} className="flex-1 mx-auto max-w-full bg-white rounded-lg"/></div></div>
  <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3">
   <div className="rounded-xl border border-purple-500 bg-purple-950/60 p-3"><b>🎯 {T(["Challenge","Tartan"])}</b><p className="text-sm">{T(["Add a new paragraph with the text:","Ku dar paragraph cusub oo leh:"])} “{TEXT}”</p><button className="mt-2 rounded-lg bg-purple-600 px-4 py-2" onClick={send}>{T(["Submit answer","Gudbi jawaabta"])}</button></div>
   <div role="status" className="rounded-xl border border-green-500 bg-green-950/60 p-3"><b>✅ {T(["Result","Natiijada"])}</b><p className="text-sm">{result}</p>{done&&<p className="text-amber-300 font-bold">+50 XP 🪙 +30</p>}</div>
   <div className={box+" flex gap-3 items-center"}><div className="w-20 h-20 shrink-0 rounded-full grid place-items-center" style={{background:`conic-gradient(#22c55e ${pct}%,#1d4ed8 0)`}}><span className="w-16 h-16 rounded-full bg-[#101a40] grid place-items-center font-bold">{pct}%</span></div>
    <ul className="text-sm">{steps.map(([n,ok])=><li key={n}>{ok?"✅":"⬜"} {n}</li>)}</ul></div>
   <div className={"rounded-xl border border-amber-500 bg-amber-950/60 p-3 text-center "+(done?"":"opacity-40")}><div className="text-4xl">{done?"🏆":"🔒"}</div><b className="text-amber-300">{T(["Achievement","Guul"])}</b><p>Web Developer</p></div></div></div>}
