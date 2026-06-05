import { useState, useRef, useEffect } from "react";

const FONTS = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap";

const CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --void:#080808;--parchment:#F0EBE3;--ash:rgba(232,224,212,0.55);
  --ghost:rgba(255,255,255,0.035);--ghost-b:rgba(255,255,255,0.06);
  --gold:#C8A96E;--gold-w:#B5924C;--gold-m:rgba(200,169,110,0.18);
  --gold-g:rgba(200,169,110,0.06);--ed:#1D9E75;--hype:#D85A30;
  --arc:#7F77DD;--trust:#EF9F27;
}
html,body{background:var(--void);color:var(--parchment);min-height:100vh;overflow-x:hidden;}
body{font-family:'DM Sans',sans-serif;}
.cg{font-family:'Cormorant Garamond',Georgia,serif;}
.eg{font-family:'EB Garamond',Georgia,serif;}
.sm{font-family:'Space Mono',monospace;}
@keyframes fU{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
@keyframes fI{from{opacity:0;}to{opacity:1;}}
@keyframes ink{from{opacity:0;filter:blur(6px);letter-spacing:.45em;}to{opacity:1;filter:blur(0);letter-spacing:.1em;}}
@keyframes dot{0%,80%,100%{opacity:.2;transform:scale(.8);}40%{opacity:1;transform:scale(1);}}
.fu{animation:fU .7s ease both;}
.fu1{animation:fU .7s .15s ease both;}
.fu2{animation:fU .7s .3s ease both;}
.fu3{animation:fU .7s .45s ease both;}
.fu4{animation:fU .7s .6s ease both;}
.fi{animation:fI .5s ease both;}
.fi1{opacity:0;animation:fI .5s .25s ease both;animation-fill-mode:both;}
.fi2{opacity:0;animation:fI .5s .5s ease both;animation-fill-mode:both;}
.fi3{opacity:0;animation:fI .5s .75s ease both;animation-fill-mode:both;}
hr.rule{height:1px;background:var(--gold-m);border:none;width:100%;display:block;}
.btn{font-family:'DM Sans',sans-serif;font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;padding:13px 28px;transition:all .18s ease;outline:none;display:inline-block;}
.bg{background:transparent;border:1px solid var(--gold);color:var(--gold);}
.bg:hover{background:var(--gold);color:var(--void);}
.bg:disabled{opacity:.35;pointer-events:none;}
.bgh{background:transparent;border:1px solid var(--ghost-b);color:var(--ash);}
.bgh:hover{border-color:var(--gold-m);color:var(--gold);}
.inp{background:transparent;border:none;border-bottom:1px solid var(--ghost-b);color:var(--parchment);font-family:'EB Garamond',Georgia,serif;font-size:20px;padding:10px 0;width:100%;outline:none;transition:border-color .2s;display:block;}
.inp::placeholder{color:var(--ash);font-style:italic;}
.inp:focus{border-bottom-color:var(--gold);}
textarea.inp{resize:none;line-height:1.65;}
input[type=range].rs{-webkit-appearance:none;appearance:none;width:100%;height:1px;background:var(--ghost-b);outline:none;cursor:pointer;}
input[type=range].rs::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:var(--gold);box-shadow:0 0 14px rgba(200,169,110,.45);cursor:pointer;}
input[type=range].rs::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--gold);border:none;box-shadow:0 0 14px rgba(200,169,110,.45);cursor:pointer;}
.bt{height:2px;background:var(--ghost-b);border-radius:1px;flex:1;overflow:hidden;}
.bf{height:100%;background:linear-gradient(90deg,var(--gold-w),var(--gold));border-radius:1px;transition:width 1.2s cubic-bezier(.4,0,.2,1);}
nav.mn{position:fixed;bottom:0;left:0;right:0;background:rgba(8,8,8,.97);backdrop-filter:blur(16px);border-top:1px solid var(--ghost-b);display:flex;z-index:200;}
.nb{flex:1;display:flex;flex-direction:column;align-items:center;padding:10px 8px 14px;background:none;border:none;cursor:pointer;gap:4px;}
.nb .ni{font-size:18px;opacity:.4;transition:opacity .18s;display:block;}
.nb .nl{font-family:'DM Sans',sans-serif;font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:var(--ash);transition:color .18s;display:block;}
.nb.active .ni{opacity:1;color:var(--gold);}
.nb.active .nl{color:var(--gold);}
.masonry{columns:2;column-gap:10px;padding:12px;}
.card{background:var(--ghost);border:1px solid var(--ghost-b);padding:16px;break-inside:avoid;margin-bottom:10px;cursor:pointer;transition:border-color .18s;}
.card:hover{border-color:var(--gold-m);}
.card img{width:100%;display:block;margin-bottom:12px;object-fit:cover;max-height:180px;}
.buser{background:var(--ghost);border:1px solid var(--ghost-b);padding:12px 16px;max-width:78%;align-self:flex-end;font-family:'DM Sans',sans-serif;font-size:14px;line-height:1.6;color:var(--parchment);}
.bmuse{max-width:100%;align-self:flex-start;padding:2px 0;}
.mlbl{font-family:'Space Mono',monospace;font-size:8px;color:var(--gold);letter-spacing:.2em;margin-bottom:6px;}
.mtxt{font-family:'EB Garamond',Georgia,serif;font-size:16px;line-height:1.85;color:var(--parchment);}
.procard{border-left:2px solid var(--gold);padding:12px 16px;background:var(--gold-g);margin-top:10px;}
.prolbl{font-family:'Space Mono',monospace;font-size:8px;color:var(--gold);letter-spacing:.2em;margin-bottom:5px;}
.protxt{font-family:'EB Garamond',Georgia,serif;font-size:14px;line-height:1.75;color:var(--ash);}
select.ms{background:var(--ghost);border:1px solid var(--ghost-b);color:var(--ash);padding:9px 12px;font-family:'DM Sans',sans-serif;font-size:11px;outline:none;cursor:pointer;}
::-webkit-scrollbar{width:2px;}::-webkit-scrollbar-track{background:var(--void);}::-webkit-scrollbar-thumb{background:var(--gold-m);}
`;

const ARCHETYPES = [
  {id:"luxurian",name:"The Luxurian",tagline:"Every edit is deliberate. Every absence is a choice.",editorial:"The Luxurian understands the difference between invisible quality and absent effort. Everything is considered. Nothing announces itself.",lineage:["Japanese minimalism — Issey Miyake era","Phoebe Philo's architectural ease","The New Austerity · 2024 editorial"],dims:["restrained","understated","structure"]},
  {id:"sartorialist",name:"The Sartorialist",tagline:"Tailoring as a philosophy, not a dress code.",editorial:"For the Sartorialist, construction is conviction. Every shoulder seam is an argument. Every lapel, a considered position.",lineage:["Neapolitan tailoring tradition","Armani era — 1980s Italian suiting","London contemporary bespoke"],dims:["structure","classic","referenced"]},
  {id:"classicist",name:"The Classicist",tagline:"Permanence over novelty. The anti-trend.",editorial:"The Classicist is not nostalgic — they are clear. What will still look right in thirty years? That is the only question that matters.",lineage:["American prep canon","Ralph Lauren's myth-making machine","The endurance of the navy blazer"],dims:["classic","restrained","functional"]},
  {id:"flaneur",name:"The Flâneur",tagline:"Dressed for watching the world, never to be watched.",editorial:"The Flâneur moves through cities and contexts with a studied invisibility that is, paradoxically, the most sophisticated style position available.",lineage:["19th-century Parisian street culture","Comme des Garçons — anti-spectacle","The uniform as liberation"],dims:["referenced","individual","understated"]},
  {id:"provocateur",name:"The Provocateur",tagline:"Fashion as argument. Every outfit a proposition.",editorial:"The Provocateur does not dress for comfort or approval — they dress to make a point. The clothes are the thesis. The person wearing them is the proof.",lineage:["Vivienne Westwood — punk as critique","Alexander McQueen — darkness as beauty","Rei Kawakubo — fashion as philosophy"],dims:["architectural","individual","referenced"]},
  {id:"romantic_pragmatist",name:"The Romantic Pragmatist",tagline:"Structure with feeling. Architecture with a pulse.",editorial:"Neither pure construction nor pure sentiment. The Romantic Pragmatist finds the precise point where utility and emotion intersect — and stays there.",lineage:["Jil Sander — functionalism with warmth","Margaret Howell — English pragmatism","Workwear tradition elevated"],dims:["structure","restrained","functional"]},
  {id:"understated",name:"The Understated",tagline:"The artful crumple. Precisely engineered.",editorial:"What looks effortless takes the most effort. Every deliberate untuck, every slightly-too-long sleeve — each is a decision made to look like none was made at all.",lineage:["Early Céline under Phoebe Philo","1990s Antwerp minimalism","Italian sprezzatura — the artful rumple"],dims:["understated","individual","classic"]},
  {id:"formalist",name:"The Formalist",tagline:"Ceremony returned to everyday life.",editorial:"The Formalist believes that structure is a form of respect — for the occasion, for other people, for themselves. Getting dressed is never casual.",lineage:["Japanese formal culture","Dries Van Noten — ceremony and excess","The dinner jacket as daily armor"],dims:["structure","referenced","classic"]},
  {id:"organic_modernist",name:"The Organic Modernist",tagline:"Natural materials. Contemporary shapes.",editorial:"The Organic Modernist refuses the binary of nature versus construction. Linen in precise cuts. Cotton in sharp silhouettes. The body as a sculptural problem solved in organic materials.",lineage:["Issey Miyake — material experimentation","Rick Owens — the organic sublime","Lemaire — material intelligence"],dims:["functional","architectural","classic"]},
  {id:"functionalist",name:"The Functionalist",tagline:"What works, elevated by precision.",editorial:"The Functionalist asks one question of every garment: does it work? The precision of that pursuit produces something that, against all expectation, becomes beautiful.",lineage:["Military utilitarian tradition","A.P.C. — utility elevated","The workwear canon"],dims:["functional","structure","classic"]},
  {id:"revisionist",name:"The Revisionist",tagline:"Classic codes, contemporary lens.",editorial:"The Revisionist inherits the codes and breaks them precisely enough to own them. Tweed in August. The suit without a tie. The dress code as creative constraint.",lineage:["British heritage — Barbour, Harris Tweed","Westwood — tradition subverted","The post-prep moment"],dims:["referenced","classic","individual"]},
  {id:"maximalist",name:"The Maximalist",tagline:"More, but measured. Volume with intention.",editorial:"Not chaos — choreography. The Maximalist accumulates with editorial intelligence. Every addition is a decision. The excess is the point, made precisely.",lineage:["Dries Van Noten — pattern and depth","Alessandro Michele's Gucci era","The New Opulence · 2023–24"],dims:["referenced","individual","architectural"]},
  {id:"sensualist",name:"The Sensualist",tagline:"Less clothing, more presence.",editorial:"The body is the statement. The Sensualist understands that the most powerful thing clothing can do is disappear — leaving only the person wearing it.",lineage:["Azzedine Alaïa — the body as architecture","Helmut Lang — restraint as revelation","The minimalist redux · 2024"],dims:["understated","architectural","individual"]},
  {id:"eccentric",name:"The Eccentric",tagline:"Fashion as autobiography. Every piece a chapter.",editorial:"The Eccentric dresses from the inside out. Each garment carries a story. The resulting outfit is not an outfit — it is a self-portrait in fabric.",lineage:["Comme des Garçons — autobiography in clothing","The vintage collector tradition","Street style as memoir"],dims:["individual","referenced","restrained"]},
  {id:"undecided",name:"Still Finding It",tagline:"The most honest category.",editorial:"Style is not a destination. The person who is still figuring it out — who experiments, changes their mind, sometimes fails publicly — is doing exactly what fashion is supposed to enable.",lineage:["The full breadth of fashion history","Everyone who ever changed their mind","You, right now"],dims:[]}
];

const TASTE_DIMS = [
  {id:"structure",label:"Structure",a:"Fluid",b:"Architectural"},
  {id:"classic",label:"Classic",a:"Contemporary",b:"Timeless"},
  {id:"restrained",label:"Restrained",a:"Expressive",b:"Edited"},
  {id:"referenced",label:"Referenced",a:"Culturally Now",b:"Historically Grounded"},
  {id:"functional",label:"Functional",a:"Theatrical",b:"Pragmatic"},
  {id:"understated",label:"Understated",a:"Bold",b:"Private"},
  {id:"architectural",label:"Architectural",a:"Organic",b:"Geometric"},
  {id:"individual",label:"Individual",a:"Tribal",b:"Singular"}
];

const SEED = [
  {id:"s1",name:"Priya K.",initials:"PK",archetype:"The Sartorialist",credibility:74,trustTier:"close_friend",trustWeight:.82,tasteCompat:.76,brands:[
    {brand:"Toteme",cs:4.2,es:4.0,gap:.2,brief:"Scandinavian pragmatism — clothes that reward close attention, not distance."},
    {brand:"Lemaire",cs:4.7,es:4.6,gap:.1,brief:"French ease editorial consensus has tracked for a decade. Consistent, precise."}
  ]},
  {id:"s2",name:"Marcus B.",initials:"MB",archetype:"The Revisionist",credibility:61,trustTier:"style_admiration",trustWeight:.68,tasteCompat:.61,brands:[
    {brand:"Stone Island",cs:4.0,es:2.8,gap:1.2,brief:"Technically excellent, editorially underexplored. Your circle is ahead of the critics."},
    {brand:"Margaret Howell",cs:4.5,es:4.7,gap:.2,brief:"Consistent editorial standing — pragmatism as a philosophical position, 40 years running."}
  ]},
  {id:"s3",name:"Camille D.",initials:"CD",archetype:"The Flâneur",credibility:88,trustTier:"close_friend",trustWeight:.91,tasteCompat:.84,brands:[
    {brand:"Our Legacy",cs:3.9,es:3.5,gap:.4,brief:"Gaining editorial traction — Scandinavian-but-not, in a way critics are paying attention to."},
    {brand:"Bottega Veneta",cs:4.8,es:4.9,gap:.1,brief:"One of the most consistent editorial institutions of the 2020s. Practically no gap between your circle and the critics."}
  ]}
];

const STMTS = [
  "There's something in how you hold yourself that reaches for structure — the clean line of a collar, the deliberate fold. Clothes that know exactly what they are.",
  "You're drawn to what looks careless but costs a great deal of care. The artful crumple. The sleeve that's half an inch too long on purpose.",
  "For you, a garment's history matters more than its season. The worn quality isn't age — it's proof of something worth keeping.",
  "Color, for you, is not the point. The point is the cut, the weight, the way fabric moves through a room without announcing itself.",
  "You believe getting dressed is a decision — not a daily task. Even the most practical outfit is, for you, a considered one.",
  "There's a part of you that finds comfort in the consistent. A wardrobe that doesn't need explaining. The same things, worn better over time."
];

async function callClaude({messages,system,useRedpine=false,maxTokens=1000}){
  const body={model:"claude-sonnet-4-20250514",max_tokens:maxTokens,messages};
  if(system)body.system=system;
  if(useRedpine)body.mcp_servers=[{type:"url",url:"https://api.redpine.ai/mcp",name:"redpine"}];
  const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":import.meta.env.VITE_ANTHROPIC_API_KEY||"","anthropic-version":"2023-06-01","anthropic-beta":"interleaved-thinking-2025-05-14"},body:JSON.stringify(body)});
  const data=await res.json();
  if(data.error)throw new Error(data.error.message||"API error");
  return data.content.filter(b=>b.type==="text"||b.type==="mcp_tool_result").map(b=>b.type==="text"?b.text:(b.content?.[0]?.text||"")).filter(Boolean).join("\n");
}

function Constellation({pts,conns}){
  const ref=useRef(null);
  useEffect(()=>{
    const c=ref.current;if(!c)return;
    const ctx=c.getContext("2d");
    let raf,t=0;
    const resize=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight;};
    resize();
    window.addEventListener("resize",resize);
    const draw=()=>{
      ctx.clearRect(0,0,c.width,c.height);
      conns.forEach(([i,j])=>{
        if(i<pts.length&&j<pts.length){
          ctx.beginPath();
          ctx.strokeStyle=`rgba(200,169,110,${.12+.06*Math.sin(t+i*.5)})`;
          ctx.lineWidth=.5;
          ctx.moveTo(pts[i].x*c.width,pts[i].y*c.height);
          ctx.lineTo(pts[j].x*c.width,pts[j].y*c.height);
          ctx.stroke();
        }
      });
      pts.forEach((p,i)=>{
        const o=.35+.3*Math.sin(t*.7+i*.9);
        ctx.beginPath();ctx.fillStyle=`rgba(200,169,110,${o})`;
        ctx.arc(p.x*c.width,p.y*c.height,2,0,Math.PI*2);ctx.fill();
      });
      t+=.018;raf=requestAnimationFrame(draw);
    };
    draw();
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);};
  },[pts,conns]);
  return <canvas ref={ref} style={{position:"fixed",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:0,opacity:.5}} />;
}

function FilmGrain(){
  return <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9000,opacity:.025,backgroundImage:'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',backgroundSize:"128px 128px"}} />;
}

function Entry({onBegin}){
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"48px 28px",textAlign:"center",position:"relative"}}>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 35%, rgba(200,169,110,.05) 0%, transparent 65%)",pointerEvents:"none"}}/>
      <div className="fu" style={{marginBottom:52}}>
        <span className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".45em",opacity:.8}}>MUSE</span>
      </div>
      <h1 className="cg fu1" style={{fontSize:"clamp(34px,9vw,54px)",fontWeight:300,lineHeight:1.15,marginBottom:20,maxWidth:500}}>
        Your style is a language.<br/>Let's learn to speak it.
      </h1>
      <p className="eg fu2" style={{fontSize:17,fontStyle:"italic",color:"var(--ash)",marginBottom:52,lineHeight:1.75,maxWidth:340}}>
        Taste intelligence from real editorial, filtered through the only people who matter — yours.
      </p>
      <button className="btn bg fu3" onClick={onBegin} style={{minWidth:200}}>Find your style →</button>
      <p className="fu4" style={{marginTop:48,fontSize:10,color:"var(--ash)",opacity:.5,letterSpacing:".12em",fontFamily:"'DM Sans',sans-serif"}}>
        Powered by People Inc. editorial intelligence
      </p>
    </div>
  );
}

function NameStep({onNext}){
  const [name,setName]=useState("");
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",padding:"64px 28px",maxWidth:480,margin:"0 auto"}}>
      <span className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".3em",display:"block",marginBottom:52}}>01 · MUSE</span>
      <h2 className="cg" style={{fontSize:36,fontWeight:300,marginBottom:12,lineHeight:1.2}}>What do people call you?</h2>
      <p className="eg" style={{color:"var(--ash)",fontSize:16,marginBottom:48,lineHeight:1.75,fontStyle:"italic"}}>
        Your profile is yours alone. No public feed. No follower counts. No strangers.
      </p>
      <input className="inp" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&name.trim()&&onNext(name.trim())} autoFocus style={{fontSize:26,marginBottom:40}}/>
      <button className="btn bg" disabled={!name.trim()} onClick={()=>name.trim()&&onNext(name.trim())} style={{alignSelf:"flex-start"}}>Continue →</button>
    </div>
  );
}

function CircleStep({onNext}){
  const [peers,setPeers]=useState(["","",""]);
  const [tiers,setTiers]=useState(["close_friend","close_friend","close_friend"]);
  const add=()=>{if(peers.length<20){setPeers(p=>[...p,""]);setTiers(t=>[...t,"style_admiration"]);}};
  const remove=i=>{if(peers.length>3){setPeers(p=>p.filter((_,x)=>x!==i));setTiers(t=>t.filter((_,x)=>x!==i));}};
  const valid=peers.filter(p=>p.trim()).length>=3;
  const submit=()=>{
    const uc=peers.map((n,i)=>n.trim()?{id:`u${i}`,name:n.trim(),initials:n.trim().split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2),archetype:null,credibility:50,trustTier:tiers[i],trustWeight:tiers[i]==="close_friend"?.78:.60,tasteCompat:.5,brands:[]}:null).filter(Boolean);
    onNext([...uc,...SEED]);
  };
  return(
    <div style={{minHeight:"100vh",padding:"60px 24px 120px",maxWidth:520,margin:"0 auto"}}>
      <span className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".3em",display:"block",marginBottom:44}}>02 · YOUR PEOPLE</span>
      <h2 className="cg" style={{fontSize:32,fontWeight:300,marginBottom:10,lineHeight:1.3}}>Who do you trust when it comes to style?</h2>
      <p className="eg" style={{color:"var(--ash)",fontSize:15,lineHeight:1.75,marginBottom:6}}>
        Add 3 to 20 people whose taste you genuinely respect — friends, family, anyone. Their opinions shape your feed. No one else's do.
      </p>
      <p style={{color:"var(--gold)",fontSize:11,opacity:.75,marginBottom:40,letterSpacing:".06em",fontFamily:"'DM Sans',sans-serif"}}>No influencers. No strangers. No algorithm.</p>
      <div style={{display:"flex",flexDirection:"column",gap:14,marginBottom:20}}>
        {peers.map((peer,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"flex-end"}}>
            <input className="inp" placeholder={`Person ${i+1}`} value={peer} onChange={e=>{const p=[...peers];p[i]=e.target.value;setPeers(p);}} style={{fontSize:16,flex:1}}/>
            <select className="ms" value={tiers[i]} onChange={e=>{const t=[...tiers];t[i]=e.target.value;setTiers(t);}}>
              <option value="close_friend">Close friend</option>
              <option value="style_admiration">Style admirer</option>
            </select>
            {peers.length>3&&<button onClick={()=>remove(i)} style={{background:"none",border:"none",color:"var(--ash)",cursor:"pointer",fontSize:18,padding:"0 4px",lineHeight:1}}>×</button>}
          </div>
        ))}
      </div>
      {peers.length<20&&<button className="btn bgh" onClick={add} style={{marginBottom:40,fontSize:10}}>+ Add another ({peers.length}/20)</button>}
      <hr className="rule" style={{marginBottom:24}}/>
      <p style={{fontSize:11,color:"var(--ash)",marginBottom:28,lineHeight:1.7,opacity:.8,fontFamily:"'DM Sans',sans-serif"}}>We've pre-added 3 demo voices so your feed has content right away. Swap them out any time.</p>
      <button className="btn bg" disabled={!valid} onClick={submit}>Build my profile →</button>
    </div>
  );
}

function Fingerprint({userName,onComplete}){
  const [round,setRound]=useState(0);
  const [slider,setSlider]=useState(50);
  const [note,setNote]=useState("");
  const [busy,setBusy]=useState(false);
  const [history,setHistory]=useState([]);
  const [pts,setPts]=useState([]);
  const [conns,setConns]=useState([]);
  const total=STMTS.length;
  const lbl=v=>v<20?"Not me at all":v<40?"Not really me":v<60?"Somewhere between":v<80?"This resonates":"This is exactly me";
  const addPt=()=>{
    const np={x:.15+Math.random()*.7,y:.15+Math.random()*.7};
    setPts(prev=>{
      const next=[...prev,np];
      const i=next.length-1;
      if(i>0){const j=Math.floor(Math.random()*i);setConns(c=>{const nc=[...c,[i,j]];if(i>1&&Math.random()>.45){const k=Math.floor(Math.random()*i);if(k!==j)nc.push([i,k]);}return nc;});}
      return next;
    });
  };
  const next=async()=>{
    setBusy(true);addPt();
    const entry={r:round+1,stmt:STMTS[round],score:slider,note};
    const hist=[...history,entry];
    setHistory(hist);
    if(round+1>=total){
      const histStr=hist.map(h=>`Round ${h.r}: "${h.stmt}"\nResonance: ${h.score}/100${h.note?`\nNote: ${h.note}`:""}`).join("\n\n");
      try{
        const raw=await callClaude({messages:[{role:"user",content:`Taste elicitation for ${userName}:\n\n${histStr}\n\nRespond ONLY with valid JSON, no markdown:\n{"tasteVector":{"structure":50,"classic":50,"restrained":50,"referenced":50,"functional":50,"understated":50,"architectural":50,"individual":50},"archetypeId":"luxurian","editorialSignature":"2-3 precise sentences about this specific person","aestheticLineage":["one","two","three"]}`}],system:`You build precise, honest fashion taste profiles from resonance data. Do not flatter. Be specific. Choose archetypeId from: luxurian, sartorialist, classicist, flaneur, provocateur, romantic_pragmatist, understated, formalist, organic_modernist, functionalist, revisionist, maximalist, sensualist, eccentric, undecided. All tasteVector values must be 0-100 integers.`});
        let profile;
        try{profile=JSON.parse(raw.replace(/```json|```/g,"").trim());}
        catch{profile={tasteVector:{structure:65,classic:70,restrained:72,referenced:58,functional:55,understated:68,architectural:60,individual:65},archetypeId:"classicist",editorialSignature:`${userName} dresses with purpose — not trend-driven, and not interested in performing style. The consideration is real.`,aestheticLineage:["European tailoring tradition","American prep canon","Contemporary minimalism"]};}
        onComplete(profile);
      }catch{
        onComplete({tasteVector:{structure:65,classic:70,restrained:72,referenced:58,functional:55,understated:68,architectural:60,individual:65},archetypeId:"classicist",editorialSignature:`${userName} dresses with purpose — not trend-driven, and not interested in performing style.`,aestheticLineage:["European tailoring tradition","American prep canon","Contemporary minimalism"]});
      }
    }else{setRound(r=>r+1);setSlider(50);setNote("");setBusy(false);}
  };
  return(
    <div style={{minHeight:"100vh",position:"relative",overflow:"hidden"}}>
      <Constellation pts={pts} conns={conns}/>
      <div style={{position:"relative",zIndex:1,minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",padding:"64px 28px",maxWidth:560,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:56}}>
          <span className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".3em"}}>{String(round+1).padStart(2,"0")} · {String(total).padStart(2,"0")}</span>
          <span style={{fontSize:10,color:"var(--ash)",letterSpacing:".12em",fontFamily:"'DM Sans',sans-serif"}}>TASTE FINGERPRINT</span>
        </div>
        <blockquote className="eg" style={{fontSize:"clamp(17px,4.5vw,22px)",fontStyle:"italic",lineHeight:1.85,color:"var(--parchment)",marginBottom:52,borderLeft:"1px solid var(--gold-m)",paddingLeft:24}}>
          "{STMTS[round]}"
        </blockquote>
        <div style={{marginBottom:12}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
            <span style={{fontSize:10,color:"var(--ash)",letterSpacing:".07em",fontFamily:"'DM Sans',sans-serif"}}>Not me</span>
            <span style={{fontSize:10,color:"var(--ash)",letterSpacing:".07em",fontFamily:"'DM Sans',sans-serif"}}>Exactly me</span>
          </div>
          <input type="range" className="rs" min={0} max={100} value={slider} onChange={e=>setSlider(+e.target.value)}/>
          <p style={{textAlign:"center",marginTop:10,fontSize:11,color:"var(--gold)",letterSpacing:".14em",fontFamily:"'DM Sans',sans-serif"}}>{lbl(slider)}</p>
        </div>
        <textarea className="inp" placeholder="Say more, if you like..." value={note} onChange={e=>setNote(e.target.value)} rows={2} style={{marginTop:28,marginBottom:40,fontSize:15,lineHeight:1.65}}/>
        <button className="btn bg" onClick={next} disabled={busy} style={{alignSelf:"flex-start",opacity:busy?.55:1}}>
          {busy?"Building profile...":round+1>=total?"Reveal my style →":"Next →"}
        </button>
      </div>
    </div>
  );
}

function BriefReveal({userName,profile,onEnter}){
  const arc=ARCHETYPES.find(a=>a.id===profile.archetypeId)||ARCHETYPES[0];
  const [show,setShow]=useState(false);
  const tv=profile.tasteVector||{};
  useEffect(()=>{const t=setTimeout(()=>setShow(true),1800);return()=>clearTimeout(t);},[]);
  return(
    <div style={{minHeight:"100vh",padding:"56px 24px 120px",maxWidth:520,margin:"0 auto"}}>
      <span className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".38em",display:"block",marginBottom:40}}>A PORTRAIT OF YOUR TASTE</span>
      <hr className="rule" style={{marginBottom:36}}/>
      <h2 className="cg" style={{fontSize:"clamp(30px,8vw,50px)",fontWeight:300,letterSpacing:".1em",marginBottom:10,animation:"ink 1.3s ease both"}}>{arc.name.toUpperCase()}</h2>
      <p className="eg fi1" style={{fontSize:16,fontStyle:"italic",color:"var(--ash)",marginBottom:40,lineHeight:1.7}}>"{arc.tagline}"</p>
      {show&&<>
        <hr className="rule fi" style={{marginBottom:36}}/>
        <div className="fi1" style={{marginBottom:40}}>
          <p className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",marginBottom:22}}>TASTE COORDINATES</p>
          {TASTE_DIMS.map(d=>{
            const v=tv[d.id]||50;
            return(
              <div key={d.id} style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}>
                <span style={{fontSize:10,color:"var(--ash)",width:90,letterSpacing:".05em",fontFamily:"'DM Sans',sans-serif"}}>{d.label}</span>
                <div className="bt"><div className="bf" style={{width:`${v}%`}}/></div>
                <span className="sm" style={{fontSize:10,color:"var(--gold)",width:32,textAlign:"right"}}>{v}</span>
              </div>
            );
          })}
        </div>
        <div className="fi2" style={{marginBottom:40}}>
          <p className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",marginBottom:16}}>AESTHETIC LINEAGE</p>
          {(profile.aestheticLineage||arc.lineage).map((l,i)=>(
            <p key={i} className="eg" style={{fontSize:13,color:"var(--ash)",marginBottom:7,paddingLeft:14}}>↳ {l}</p>
          ))}
        </div>
        <hr className="rule fi2" style={{marginBottom:36}}/>
        <div className="fi3" style={{marginBottom:52}}>
          <p className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",marginBottom:18}}>EDITORIAL GROUNDING</p>
          <blockquote style={{borderLeft:"1px solid var(--gold-m)",paddingLeft:20}}>
            <p className="eg" style={{fontSize:16,fontStyle:"italic",lineHeight:1.85,color:"var(--parchment)",marginBottom:10}}>{profile.editorialSignature||arc.editorial}</p>
            <span className="sm" style={{fontSize:9,color:"var(--ash)",letterSpacing:".12em"}}>— grounded in People Inc. editorial corpus</span>
          </blockquote>
        </div>
        <div className="fi3" style={{display:"flex",gap:14,flexWrap:"wrap"}}>
          <button className="btn bg" onClick={onEnter} style={{flex:1,minWidth:150}}>Enter Muse →</button>
          <button className="btn bgh" style={{flex:1,minWidth:150}}>Share my Brief</button>
        </div>
      </>}
    </div>
  );
}

function FeedCard({item}){
  const [open,setOpen]=useState(false);
  const gap=Math.abs((item.cs||0)-(item.es||0));
  return(
    <div className="card fi" onClick={()=>setOpen(o=>!o)}>
      {item.image&&<img src={item.image} alt=""/>}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:7}}>
        <span className="cg" style={{fontSize:13,fontWeight:400,color:"var(--parchment)"}}>{item.member}</span>
        <span style={{fontSize:11,color:"var(--ash)",letterSpacing:".05em",fontFamily:"'DM Sans',sans-serif"}}>{item.brand}</span>
      </div>
      <div className="sm" style={{fontSize:10,color:"var(--gold)",marginBottom:9}}>
        Circle: {item.cs} · Editorial: {item.es}
        {gap>1&&<span style={{color:item.cs>item.es?"var(--ed)":"var(--hype)",marginLeft:8}}>{item.cs>item.es?"↑ ahead":"↓ hype gap"}</span>}
      </div>
      <p className="eg" style={{fontSize:13,fontStyle:"italic",color:"var(--ash)",lineHeight:1.65}}>"{item.brief}"</p>
      {open&&<div style={{marginTop:14}}>
        <hr className="rule" style={{marginBottom:14}}/>
        <p className="eg" style={{fontSize:14,lineHeight:1.8,color:"var(--parchment)"}}>{item.provenance||"The editorial record on this brand is developing. Your circle is one of the early voices."}</p>
        <button className="btn bgh" style={{marginTop:12,fontSize:10,padding:"8px 16px"}} onClick={e=>e.stopPropagation()}>Rate this →</button>
      </div>}
    </div>
  );
}

function HomeTab({user}){
  const feed=[];
  user.circle.forEach(m=>{(m.brands||[]).forEach(b=>{feed.push({id:`${m.id}_${b.brand}`,member:m.name,brand:b.brand,cs:b.cs,es:b.es,gap:b.gap||0,brief:b.brief,provenance:b.provenance||null,image:null});});});
  const bigGap=feed.find(f=>f.gap>1);
  return(
    <div style={{paddingBottom:80}}>
      <div style={{padding:"20px 18px 14px",borderBottom:"1px solid var(--ghost-b)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <span className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",display:"block",marginBottom:4}}>YOUR FEED</span>
            <h2 className="cg" style={{fontSize:22,fontWeight:300}}>{user.name}'s Circle</h2>
          </div>
          <button className="btn bgh" style={{fontSize:10,padding:"9px 16px"}}>+ Rate a brand</button>
        </div>
      </div>
      {bigGap&&(
        <div style={{margin:"12px 14px 0",padding:"14px 18px",background:"var(--gold-g)",borderLeft:"1px solid var(--gold)"}}>
          <span className="sm" style={{fontSize:8,color:"var(--gold)",letterSpacing:".22em",display:"block",marginBottom:5}}>YOUR CIRCLE IS AHEAD</span>
          <p className="eg" style={{fontSize:13,color:"var(--ash)",lineHeight:1.65}}>Your people are rating {bigGap.brand} higher than editorial consensus by {bigGap.gap.toFixed(1)} points. Last time this happened consistently, the editors caught up within a season.</p>
        </div>
      )}
      <div className="masonry" style={{paddingTop:14}}>
        {feed.map(item=><FeedCard key={item.id} item={item}/>)}
        {feed.length===0&&<div style={{padding:"48px 16px",textAlign:"center"}}><p className="eg" style={{fontSize:16,color:"var(--ash)",fontStyle:"italic"}}>Your feed fills up as your circle rates things. Ask Muse for a recommendation to get started.</p></div>}
      </div>
    </div>
  );
}

function MuseTab({user}){
  const arc=ARCHETYPES.find(a=>a.id===user.profile?.archetypeId)||ARCHETYPES[0];
  const [msgs,setMsgs]=useState(()=>[{id:0,role:"muse",text:`${user.name}, based on your taste profile, there's something worth knowing right now.`,proactive:`The editorial conversation around ${arc.name.toLowerCase().replace("the ","")} dressing has shifted this season — People Inc. has been tracking how precision and ease are being reframed. Away from restraint as identity statement, toward restraint as practical decision. If you've ever reached for the cleaner option not because you had to but because it felt right: you're ahead of where the conversation is going. Ask me anything — fashion, style, life decisions, recommendations — and I'll answer it through your taste.`}]);
  const [input,setInput]=useState("");
  const [busy,setBusy]=useState(false);
  const [tasteNotes,setTasteNotes]=useState([]);
  const endRef=useRef(null);
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"});},[msgs]);
  const send=async()=>{
    if(!input.trim()||busy)return;
    const text=input.trim();setInput("");
    setMsgs(m=>[...m,{id:Date.now(),role:"user",text}]);
    setBusy(true);
    const apiHist=msgs.slice(1).map(m=>({role:m.role==="muse"?"assistant":"user",content:m.text+(m.proactive?`\n\n[PROACTIVE NOTE SHARED: ${m.proactive}]`:"")}));
    apiHist.push({role:"user",content:text});
    const tv=user.profile?.tasteVector;
    const sys=`You are Muse — a personal style intelligence for ${user.name}. You are not a chatbot. You are the most knowledgeable, direct, and tasteful friend they have.

THEIR PROFILE:
- Archetype: ${arc.name} — ${arc.tagline}
- Editorial signature: ${user.profile?.editorialSignature||"Still developing"}
- Taste coordinates: ${tv?Object.entries(tv).map(([k,v])=>`${k}:${v}`).join(", "):"not yet mapped"}
- Circle: ${user.circle.length} people

You have access to People Inc. and USA Today editorial data via the Redpine tool. Use it for any brand, trend, or fashion question.

Rules:
1. Answer ANYTHING — fashion, life, culture, decisions. Everything gets filtered through their specific taste lens.
2. Be direct. Have opinions. Do not hedge when you have a clear position.
3. For every substantial answer, add a proactive insight the user didn't ask for but genuinely needs. Mark it: [PROACTIVE: your insight here]
4. When a brand is mentioned, reference its editorial standing using Redpine.
5. If the conversation suggests their taste is evolving, say so. Mark it: [EVOLVING: what you noticed]
6. Never use: quiet (as a descriptor), becoming, authentic, curated, genuine. Avoid "it's not X, it's Y" constructions.
7. Speak like a brilliant friend who happens to know everything about fashion — not a search engine.
8. Max 250 words per reply.`;
    try{
      const raw=await callClaude({messages:apiHist,system:sys,useRedpine:true,maxTokens:700});
      let txt=raw,proactive=null;
      const pm=raw.match(/\[PROACTIVE:\s*([\s\S]*?)\]/);
      if(pm){proactive=pm[1].trim();txt=txt.replace(pm[0],"").trim();}
      const em=raw.match(/\[EVOLVING:\s*([\s\S]*?)\]/);
      if(em){setTasteNotes(n=>[...n,em[1].trim()]);txt=txt.replace(em[0],"").trim();}
      setMsgs(m=>[...m,{id:Date.now(),role:"muse",text:txt,proactive}]);
    }catch{
      setMsgs(m=>[...m,{id:Date.now(),role:"muse",text:"I'm having trouble reaching the editorial database. Give it a moment and try again."}]);
    }
    setBusy(false);
  };
  return(
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 56px)"}}>
      <div style={{padding:"16px 18px",borderBottom:"1px solid var(--ghost-b)",flexShrink:0}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <span className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",display:"block",marginBottom:2}}>MUSE AI · REDPINE</span>
            <span className="cg" style={{fontSize:18,fontWeight:300}}>{arc.name}</span>
          </div>
          {tasteNotes.length>0&&(
            <div style={{textAlign:"right"}}>
              <span className="sm" style={{fontSize:8,color:"var(--arc)",letterSpacing:".12em",display:"block"}}>◉ TASTE EVOLVING</span>
              <span style={{fontSize:10,color:"var(--ash)",fontFamily:"'DM Sans',sans-serif"}}>{tasteNotes[tasteNotes.length-1].slice(0,30)}...</span>
            </div>
          )}
        </div>
      </div>
      <div style={{flex:1,overflow:"auto",padding:"20px 16px",display:"flex",flexDirection:"column",gap:22}}>
        {msgs.map(msg=>(
          <div key={msg.id} style={{animation:"fI .35s ease"}}>
            {msg.role==="user"?(
              <div style={{display:"flex",justifyContent:"flex-end"}}><div className="buser">{msg.text}</div></div>
            ):(
              <div className="bmuse">
                <div className="mlbl">MUSE</div>
                <p className="mtxt">{msg.text}</p>
                {msg.proactive&&(
                  <div className="procard">
                    <div className="prolbl">WORTH KNOWING</div>
                    <p className="protxt">{msg.proactive}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        {busy&&(
          <div className="bmuse">
            <div className="mlbl">MUSE</div>
            <div style={{display:"flex",gap:5,alignItems:"center",paddingTop:4}}>
              {[0,1,2].map(i=><span key={i} style={{display:"block",width:6,height:6,borderRadius:"50%",background:"var(--gold)",animation:`dot 1.4s ${i*.2}s ease infinite`}}/>)}
            </div>
          </div>
        )}
        <div ref={endRef}/>
      </div>
      <div style={{padding:"14px 16px 18px",borderTop:"1px solid var(--ghost-b)",background:"rgba(8,8,8,.96)",flexShrink:0}}>
        <div style={{display:"flex",gap:10,alignItems:"flex-end"}}>
          <textarea className="inp" placeholder="Ask Muse anything..." value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}} rows={1} style={{fontSize:15,lineHeight:1.6,flex:1}}/>
          <button className="btn bg" onClick={send} disabled={!input.trim()||busy} style={{padding:"12px 20px",flexShrink:0,opacity:input.trim()&&!busy?1:.35}}>→</button>
        </div>
        <p style={{fontSize:9,color:"var(--ash)",marginTop:7,opacity:.55,letterSpacing:".07em",fontFamily:"'DM Sans',sans-serif"}}>Searches People Inc. editorial intelligence via Redpine</p>
      </div>
    </div>
  );
}

function BriefTab({user}){
  const arc=ARCHETYPES.find(a=>a.id===user.profile?.archetypeId)||ARCHETYPES[0];
  const tv=user.profile?.tasteVector||{};
  return(
    <div style={{padding:"24px 18px 100px",maxWidth:520,margin:"0 auto"}}>
      <span className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".38em",display:"block",marginBottom:36}}>YOUR BRIEF · MUSE</span>
      <h2 className="cg" style={{fontSize:"clamp(28px,7vw,44px)",fontWeight:300,letterSpacing:".08em",marginBottom:8}}>{arc.name.toUpperCase()}</h2>
      <p className="eg" style={{fontSize:15,fontStyle:"italic",color:"var(--ash)",marginBottom:36,lineHeight:1.7}}>"{arc.tagline}"</p>
      <hr className="rule" style={{marginBottom:36}}/>
      <div style={{marginBottom:40}}>
        <p className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",marginBottom:22}}>TASTE COORDINATES</p>
        {TASTE_DIMS.map(d=>{
          const v=tv[d.id]||50;
          return(
            <div key={d.id} style={{marginBottom:18}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontSize:10,color:"var(--ash)",letterSpacing:".05em",fontFamily:"'DM Sans',sans-serif"}}>{d.label}</span>
                <span className="sm" style={{fontSize:10,color:"var(--gold)"}}>{v}</span>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <span style={{fontSize:8,color:"var(--ash)",opacity:.55,width:70,fontFamily:"'DM Sans',sans-serif"}}>{d.a}</span>
                <div className="bt"><div className="bf" style={{width:`${v}%`}}/></div>
                <span style={{fontSize:8,color:"var(--ash)",opacity:.55,width:70,textAlign:"right",fontFamily:"'DM Sans',sans-serif"}}>{d.b}</span>
              </div>
            </div>
          );
        })}
      </div>
      <hr className="rule" style={{marginBottom:36}}/>
      <div style={{marginBottom:40}}>
        <p className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",marginBottom:16}}>AESTHETIC LINEAGE</p>
        {(user.profile?.aestheticLineage||arc.lineage).map((l,i)=><p key={i} className="eg" style={{fontSize:14,color:"var(--ash)",marginBottom:8,paddingLeft:14}}>↳ {l}</p>)}
      </div>
      <hr className="rule" style={{marginBottom:36}}/>
      <div style={{marginBottom:40}}>
        <p className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",marginBottom:18}}>EDITORIAL GROUNDING</p>
        <blockquote style={{borderLeft:"1px solid var(--gold-m)",paddingLeft:20}}>
          <p className="eg" style={{fontSize:16,fontStyle:"italic",lineHeight:1.85,color:"var(--parchment)",marginBottom:10}}>{arc.editorial}</p>
          <span className="sm" style={{fontSize:9,color:"var(--ash)",letterSpacing:".12em"}}>— grounded in People Inc. editorial corpus</span>
        </blockquote>
      </div>
      <hr className="rule" style={{marginBottom:36}}/>
      <div style={{marginBottom:48}}>
        <p className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",marginBottom:16}}>YOUR CIRCLE'S INFLUENCE</p>
        {user.circle.slice(0,4).map((m,i)=><p key={i} className="eg" style={{fontSize:14,color:"var(--ash)",marginBottom:8,paddingLeft:14}}>↳ {m.name} — {m.trustTier==="close_friend"?"highest trust weight":"style admiration tier"}</p>)}
      </div>
      <button className="btn bgh" style={{width:"100%",fontSize:11}}>Share my Brief</button>
    </div>
  );
}

function CircleTab({user}){
  const top=[...user.circle].sort((a,b)=>(b.credibility||50)-(a.credibility||50))[0];
  return(
    <div style={{padding:"24px 16px 100px"}}>
      <div style={{marginBottom:32}}>
        <span className="sm" style={{fontSize:9,color:"var(--gold)",letterSpacing:".28em",display:"block",marginBottom:8}}>YOUR PEOPLE</span>
        <h2 className="cg" style={{fontSize:24,fontWeight:300}}>{user.circle.length} voice{user.circle.length!==1?"s":""} shaping your feed</h2>
      </div>
      {top&&(
        <div style={{background:"var(--ghost)",border:"1px solid var(--ghost-b)",padding:"18px 20px",marginBottom:20}}>
          <p className="sm" style={{fontSize:8,color:"var(--gold)",letterSpacing:".22em",marginBottom:14}}>THIS WEEK'S MOST TRUSTED VOICE</p>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{width:38,height:38,borderRadius:"50%",background:"var(--gold-g)",border:"1px solid var(--gold-m)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Space Mono,monospace",fontSize:10,color:"var(--gold)",flexShrink:0}}>
              {top.initials||top.name.slice(0,2).toUpperCase()}
            </div>
            <div style={{flex:1}}>
              <p className="cg" style={{fontSize:16,fontWeight:400,marginBottom:2}}>{top.name}</p>
              {top.archetype&&<p className="eg" style={{fontSize:11,color:"var(--ash)",fontStyle:"italic"}}>{top.archetype}</p>}
            </div>
            <div style={{textAlign:"right"}}>
              <span className="sm" style={{fontSize:14,color:"var(--trust)",display:"block"}}>{top.credibility||50}</span>
              <span style={{fontSize:8,color:"var(--ash)",letterSpacing:".1em",fontFamily:"'DM Sans',sans-serif"}}>CREDIBILITY</span>
            </div>
          </div>
        </div>
      )}
      <div style={{display:"flex",flexDirection:"column",gap:1}}>
        {user.circle.map((m,i)=>(
          <div key={m.id||i} style={{padding:"15px 18px",background:"var(--ghost)",borderBottom:"1px solid var(--ghost-b)",display:"flex",alignItems:"center",gap:14}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:"var(--gold-g)",border:"1px solid var(--gold-m)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Space Mono,monospace",fontSize:9,color:"var(--gold)",flexShrink:0}}>
              {m.initials||m.name.slice(0,2).toUpperCase()}
            </div>
            <div style={{flex:1}}>
              <p className="cg" style={{fontSize:15,fontWeight:400,marginBottom:1}}>{m.name}</p>
              {m.archetype&&<p className="eg" style={{fontSize:11,color:"var(--ash)",fontStyle:"italic"}}>{m.archetype}</p>}
            </div>
            <div style={{textAlign:"right"}}>
              <span className="sm" style={{fontSize:10,display:"block",color:m.trustTier==="close_friend"?"var(--gold)":"var(--ash)"}}>{m.trustTier==="close_friend"?"Close":"Style"}</span>
              <span className="sm" style={{fontSize:9,color:"var(--ash)",display:"block"}}>×{(m.trustWeight||.5).toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
      {user.circle.length<20&&<button className="btn bgh" style={{width:"100%",marginTop:20}}>+ Add to your circle ({user.circle.length}/20)</button>}
    </div>
  );
}

const TABS=[{id:"home",label:"Feed",icon:"⊞"},{id:"muse",label:"Muse AI",icon:"✦"},{id:"brief",label:"Brief",icon:"◈"},{id:"circle",label:"Circle",icon:"◎"}];

function Nav({tab,setTab}){
  return(
    <nav className="mn">
      {TABS.map(t=>(
        <button key={t.id} className={`nb ${tab===t.id?"active":""}`} onClick={()=>setTab(t.id)}>
          <span className="ni" style={{color:tab===t.id?"var(--gold)":"var(--ash)"}}>{t.icon}</span>
          <span className="nl">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

function MainApp({user,setUser}){
  const [tab,setTab]=useState("home");
  return(
    <div style={{maxWidth:600,margin:"0 auto",position:"relative"}}>
      <div style={{padding:"14px 18px 11px",borderBottom:"1px solid var(--ghost-b)",display:"flex",justifyContent:"space-between",alignItems:"center",background:"rgba(8,8,8,.96)",position:"sticky",top:0,zIndex:100,backdropFilter:"blur(16px)"}}>
        <span className="sm" style={{fontSize:10,color:"var(--gold)",letterSpacing:".4em"}}>MUSE</span>
        <span className="eg" style={{fontSize:13,color:"var(--ash)",fontStyle:"italic"}}>{user.name}</span>
      </div>
      {tab==="home"&&<HomeTab user={user} setUser={setUser}/>}
      {tab==="muse"&&<MuseTab user={user}/>}
      {tab==="brief"&&<BriefTab user={user}/>}
      {tab==="circle"&&<CircleTab user={user}/>}
      <Nav tab={tab} setTab={setTab}/>
    </div>
  );
}

export default function Muse(){
  const [phase,setPhase]=useState("entry");
  const [user,setUser]=useState({name:"",circle:[],profile:null});
  useEffect(()=>{
    const link=document.createElement("link");
    link.rel="stylesheet";link.href=FONTS;link.id="muse-fonts";
    if(!document.getElementById("muse-fonts"))document.head.appendChild(link);
    const style=document.createElement("style");
    style.id="muse-css";style.textContent=CSS;
    if(!document.getElementById("muse-css"))document.head.appendChild(style);
    return()=>{
      const f=document.getElementById("muse-fonts");if(f)document.head.removeChild(f);
      const s=document.getElementById("muse-css");if(s)document.head.removeChild(s);
    };
  },[]);
  return(
    <div>
      <FilmGrain/>
      {phase==="entry"&&<Entry onBegin={()=>setPhase("name")}/>}
      {phase==="name"&&<NameStep onNext={n=>{setUser(u=>({...u,name:n}));setPhase("circle");}}/>}
      {phase==="circle"&&<CircleStep onNext={circle=>{setUser(u=>({...u,circle}));setPhase("fingerprint");}}/>}
      {phase==="fingerprint"&&<Fingerprint userName={user.name} onComplete={profile=>{setUser(u=>({...u,profile}));setPhase("brief");}}/>}
      {phase==="brief"&&user.profile&&<BriefReveal userName={user.name} profile={user.profile} onEnter={()=>setPhase("main")}/>}
      {phase==="main"&&<MainApp user={user} setUser={setUser}/>}
    </div>
  );
}
