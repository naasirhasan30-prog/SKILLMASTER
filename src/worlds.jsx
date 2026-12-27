import React,{useState,useEffect} from "react";
import {L,card,btn,field} from "./data";
const PY=`import json
log=[]
class Robot:
    x=0
    def move(s): s.x+=1; log.append(["move",s.x])
    def jump(s): s.x+=2; log.append(["jump",s.x])
    def say(s,t): log.append(["say",str(t)])
    def rock_ahead(s): return s.x==2
exec(src,{"robot":Robot(),"print":lambda *a: log.append(["say"," ".join(map(str,a))])})
json.dumps(log[:50])`;
const WORKER=`importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");
onmessage=async e=>{try{const p=await loadPyodide();postMessage({ready:1});p.globals.set("src",e.data);postMessage({r:await p.runPythonAsync(${JSON.stringify(PY)})})}catch(x){postMessage({err:x.message})}}`;

export function Python({id,T,submit}){
 const [code,setCode]=useState(L[id].code),[log,setLog]=useState([]),[step,setStep]=useState(0),[msg,setMsg]=useState("");
 useEffect(()=>{if(step<log.length){const i=setTimeout(()=>setStep(step+1),450);return()=>clearTimeout(i)}},[step,log]);
 const run=()=>{setMsg(T(["Loading Python…","Python wuu soo dhacayaa…"]));setLog([]);setStep(0);
  const w=new Worker(URL.createObjectURL(new Blob([WORKER])));let timer;
  w.onmessage=({data})=>{if(data.ready){timer=setTimeout(()=>{w.terminate();setMsg(T(["Stopped: check for an endless loop.","Waa la joojiyay: eeg loop aan dhammaan."]))},5000);return}
   clearTimeout(timer);w.terminate();if(data.err){setMsg(data.err.split("\n").slice(-3).join("\n"));return}
   const r=JSON.parse(data.r);setLog(r);setMsg("");submit(r)}};
  w.postMessage(code)};
 const seen=log.slice(0,step),x=seen.filter(e=>e[0]!=="say").at(-1)?.[1]||0,said=seen.filter(e=>e[0]==="say").at(-1)?.[1];
 return <div className="grid md:grid-cols-2 gap-3">
  <div className={card+" relative h-48 overflow-hidden"}>{said&&<p className="bg-white text-slate-900 rounded-xl px-3 py-1 inline-block">{said}</p>}
   <div className="absolute bottom-4 inset-x-4 grid grid-cols-7 border-b-4 border-blue-500 text-3xl text-center">
    {[0,1,2,3,4,5,6].map(i=><div key={i} className="h-12">{i===Math.min(x,6)?"🤖":i===3&&id==="py2"?"🪨":""}</div>)}</div></div>
  <div><textarea aria-label="Python code" spellCheck="false" className={field+" font-mono h-36"} value={code} onChange={e=>setCode(e.target.value)}/>
   <button className={btn} onClick={run}>▶ {T(["Run code","Ku socodsii"])}</button><pre className="text-amber-300 whitespace-pre-wrap text-sm">{msg}</pre></div>
 </div>}

export function Chart({T}){
 const gen=p=>{const c=p+(Math.random()-.48)*10;return{o:p,c,h:Math.max(p,c)+Math.random()*4,l:Math.min(p,c)-Math.random()*4}};
 const [d,setD]=useState(()=>{let a=[],p=100;for(let i=0;i<20;i++){a.push(gen(p));p=a[i].c}return a});
 const [bal,setBal]=useState(1000),[risk,setRisk]=useState(1),[last,setLast]=useState("");
 const hi=Math.max(...d.map(k=>k.h)),lo=Math.min(...d.map(k=>k.l)),y=v=>10+(hi-v)/(hi-lo)*130;
 // Simplified: win or lose the risked amount on the next candle's direction
 const trade=dir=>{const n=gen(d.at(-1).c),win=(n.c>n.o)===(dir>0),amt=bal*risk/100*(win?1:-1);setBal(bal+amt);setD([...d.slice(1),n]);setLast((amt>0?"+":"")+amt.toFixed(2))};
 return <div className={card}><svg viewBox="0 0 400 150" className="w-full" role="img" aria-label="Candlestick chart">
  {[[hi,T(["Resistance","Caabbin"])],[lo,T(["Support","Taageero"])]].map(([v,n])=><g key={n}><line x1="0" x2="400" y1={y(v)} y2={y(v)} stroke="#fbbf24" strokeDasharray="4"/><text x="2" y={y(v)-2} fill="#fbbf24" fontSize="9">{n}</text></g>)}
  {d.map((k,i)=>{const c=k.c>k.o?"#22c55e":"#ef4444",px=i*20+10;return <g key={i} stroke={c} fill={c}><line x1={px} x2={px} y1={y(k.h)} y2={y(k.l)}/><rect x={px-5} width="10" y={y(Math.max(k.o,k.c))} height={Math.max(1,Math.abs(y(k.o)-y(k.c)))}/></g>})}</svg>
  <p>{T(["Virtual balance","Lacagta tababarka"])}: ${bal.toFixed(2)} <b>{last}</b></p>
  <label className="block">{T(["Risk per trade","Khatarta"])}: {risk}%<input type="range" min="1" max="5" value={risk} onChange={e=>setRisk(+e.target.value)} className="w-full"/></label>
  <button className={btn+" !bg-green-600 mr-2"} onClick={()=>trade(1)}>{T(["Buy","Iibso"])}</button><button className={btn+" !bg-red-600"} onClick={()=>trade(-1)}>{T(["Sell","Iibi"])}</button></div>}

export function Cyber({T}){
 const FS={"~":["docs","readme.txt"],"~/docs":[".flag"]},FILE={"~/readme.txt":"Hint: hidden files need ls -a","~/docs/.flag":"SM{linux}"};
 const [cwd,setCwd]=useState("~"),[out,setOut]=useState(["help: ls, ls -a, cd, cat, scan"]),[cmd,setCmd]=useState(""),[pw,setPw]=useState("");
 const run=e=>{if(e.key!=="Enter")return;const [c,a]=cmd.trim().split(" ");let r="command not found";
  if(c==="ls")r=FS[cwd].filter(f=>a==="-a"||f[0]!==".").join("  ");
  if(c==="cd"){const p=a===".."||!a?"~":cwd+"/"+a;if(FS[p]){setCwd(p);r=""}else r="no such folder"}
  if(c==="cat")r=FILE[cwd+"/"+a]||"no such file";
  if(c==="scan")r="SIMULATION: 22 ssh open, 80 http open, 23 telnet open (close it: not encrypted)";
  setOut([...out,cwd+"$ "+cmd,r]);setCmd("")};
 const score=[pw.length>=12,/[A-Z]/.test(pw),/\d/.test(pw),/\W/.test(pw)].filter(Boolean).length;
 return <div className="grid md:grid-cols-2 gap-3">
  <div className="bg-black rounded-2xl p-3 font-mono text-sm text-green-400"><pre className="h-40 overflow-auto whitespace-pre-wrap">{out.join("\n")}</pre>{cwd}$ <input aria-label="Terminal" className="bg-transparent outline-none w-2/3" value={cmd} onChange={e=>setCmd(e.target.value)} onKeyDown={run}/></div>
  <div className={card}><svg viewBox="0 0 200 80" fill="#a855f7" stroke="#a855f7"><path d="M30 40H100L170 15M100 40L170 65" fill="none"/>{[[30,40],[100,40],[170,15],[170,65]].map(([x,y])=><circle key={x+"-"+y} cx={x} cy={y} r="10"/>)}</svg>
   <input className={field} placeholder={T(["Test a made-up password","Tijaabi password male-awaal ah"])} value={pw} onChange={e=>setPw(e.target.value)}/><meter className="w-full" max="4" value={score}/></div></div>}

