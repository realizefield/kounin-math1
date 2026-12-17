/* =========================================================
   高認数学 例題の「音声解説＋ポップ」共通ライブラリ
   音声：VOICEVOX:四国めたん（audio/ に1文1ファイル）
   使い方（各単元のHTML）：
     <div id="ex1"></div>
     NARR.mount('ex1', {
       fig: (el)=>{ ...el に図をかく... },        // 最初の図
       steps: [{label:'① …', html:'説明', show:(el)=>{…}}, …],
       segs:  [{k:0, t:'テロップ', s:'読み', pop:{x:30,y:20,c:'#色',h:'ポップ'}, show:(el)=>{…}}, …],
       audio: 'audio/tr02_ex1_', theme:'#7c3aed'
     });
   ========================================================= */
(function(){
  const css = `
.nx{--nx:#7c3aed;--nx2:#ede9fe;--nx3:#f5f3ff}
.nx-bar{display:flex;align-items:center;gap:10px;background:var(--nx3);border:2px solid var(--nx2);border-radius:12px;padding:8px 10px;margin:6px 0 2px;}
.nx-btn{flex-shrink:0;padding:9px 14px;border:none;border-radius:20px;background:var(--nx);color:#fff;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;}
.nx-track{flex:1;height:8px;background:var(--nx2);border-radius:4px;overflow:hidden;}
.nx-prog{height:100%;width:0;background:var(--nx);opacity:.55;transition:width .4s;}
.nx-credit{font-size:10px;color:#9ca3af;text-align:right;margin-bottom:4px;}
.nx-fig{position:relative;max-width:440px;margin:0 auto;}
.nx-fig svg{display:block;width:100%;height:auto;font-family:'BIZ UDPGothic',sans-serif;}
.nx-pop{position:absolute;transform:translate(-50%,-50%) scale(0);background:#fff;border:3px solid;border-radius:12px;padding:6px 12px;font-size:17px;font-weight:700;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.15);pointer-events:none;opacity:0;z-index:2;line-height:1.4;}
.nx-pop.show{animation:nxpop .35s cubic-bezier(.3,1.6,.6,1) forwards;}
@keyframes nxpop{0%{transform:translate(-50%,-50%) scale(0);opacity:0}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}
.nx-telop{min-height:30px;text-align:center;font-size:15px;font-weight:700;color:#1f2937;background:#fef9c3;border-radius:8px;padding:6px 10px;margin:4px 0;line-height:1.5;opacity:0;transition:opacity .3s;}
.nx-telop.on{opacity:1;}
.nx-steps{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:8px 0;}
.nx-step{padding:8px 12px;border-radius:10px;border:2px solid var(--nx2);background:#fff;font-family:inherit;font-size:14px;font-weight:700;color:var(--nx);cursor:pointer;}
.nx-step.active{background:var(--nx);color:#fff;border-color:var(--nx);}
.nx-step.seen{background:var(--nx3);}
.nx-explain{background:#fffbeb;border:2px solid #fde68a;border-radius:10px;padding:12px 14px;font-size:15px;line-height:1.9;color:#374151;min-height:60px;}
.nx-fig .side,.nx-fig .hlg{transition:opacity .25s;}
.nx-fig .dim{opacity:.15;}
.nx-fig .glow line,.nx-fig .glow path.ln{filter:drop-shadow(0 0 5px rgba(250,204,21,.95));}
.nx .frac,.nx-pop .frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 3px;line-height:1.25;}
.nx .frac .num,.nx-pop .frac .num{border-bottom:2px solid currentColor;padding:0 3px;}
`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  const C={hyp:'#7c3aed',opp:'#dc2626',adj:'#2563eb',th:'#d97706'};
  const f1=v=>(+v).toFixed(1);

  /* 直角三角形（θ=左下、直角=右下）
     o={deg:30, lab:{hyp,opp,adj}, tag:true, theta:'θ', hl:['opp','hyp'], glow:true, vtx:{th:'A',rt:'C',top:'B'}, W:380,H:250} */
  function tri(o){
    const W=o.W||380,H=o.H||250,deg=o.deg||34,r=deg*Math.PI/180;
    const cb=Math.cos(r),sa=Math.sin(r);
    const s=Math.min(250/cb,(H-90)/sa);
    const bw=cb*s,bh=sa*s, x0=(W-bw)/2-14, y0=H-54;
    const P={x:x0,y:y0},R={x:x0+bw,y:y0},T={x:x0+bw,y:y0-bh};
    const hl=o.hl, on=k=>!hl||hl.includes(k);
    const cls=k=>'side'+(on(k)?'':' dim')+(hl&&on(k)&&o.glow!==false?' glow':'');
    const lab=o.lab||{}, tag=o.tag!==false;
    const ln=(a,b,col)=>`<line x1="${f1(a.x)}" y1="${f1(a.y)}" x2="${f1(b.x)}" y2="${f1(b.y)}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`;
    const ang=-Math.atan2(bh,bw)*180/Math.PI;
    const hm={x:(P.x+T.x)/2,y:(P.y+T.y)/2}, nx=-Math.sin(r), ny=-Math.cos(r); // 斜辺の外向き法線
    let g='';
    g+=`<polygon points="${f1(P.x)},${f1(P.y)} ${f1(R.x)},${f1(R.y)} ${f1(T.x)},${f1(T.y)}" fill="#faf7ff"/>`;
    g+=`<g class="${cls('adj')}" data-side="adj">${ln(P,R,C.adj)}`+
       (lab.adj?`<text x="${f1((P.x+R.x)/2)}" y="${f1(y0+27)}" text-anchor="middle" font-size="22" font-weight="700" fill="${C.adj}">${lab.adj}</text>`:'')+
       (tag?`<text x="${f1((P.x+R.x)/2)}" y="${f1(y0+(lab.adj?46:26))}" text-anchor="middle" font-size="13" font-weight="700" fill="${C.adj}">隣辺</text>`:'')+`</g>`;
    g+=`<g class="${cls('opp')}" data-side="opp">${ln(R,T,C.opp)}`+
       (lab.opp?`<text x="${f1(R.x+12)}" y="${f1((R.y+T.y)/2+4)}" font-size="22" font-weight="700" fill="${C.opp}">${lab.opp}</text>`:'')+
       (tag?`<text x="${f1(R.x+12)}" y="${f1((R.y+T.y)/2+(lab.opp?24:4))}" font-size="13" font-weight="700" fill="${C.opp}">対辺</text>`:'')+`</g>`;
    g+=`<g class="${cls('hyp')}" data-side="hyp">${ln(P,T,C.hyp)}`+
       (lab.hyp?`<text x="${f1(hm.x+nx*(22+Math.max(0,String(lab.hyp).length-3)*6*Math.abs(nx)))}" y="${f1(hm.y+ny*22+8)}" text-anchor="middle" font-size="22" font-weight="700" fill="${C.hyp}">${lab.hyp}</text>`:'')+
       (tag?`<text x="${f1(hm.x+nx*(lab.hyp?22:16)-Math.cos(r)*46)}" y="${f1(hm.y+ny*(lab.hyp?22:16)+Math.sin(r)*46+5)}" text-anchor="middle" font-size="13" font-weight="700" fill="${C.hyp}" transform="rotate(${f1(ang)},${f1(hm.x+nx*(lab.hyp?22:16)-Math.cos(r)*46)},${f1(hm.y+ny*(lab.hyp?22:16)+Math.sin(r)*46+5)})">斜辺</text>`:'')+`</g>`;
    g+=`<polyline points="${f1(R.x-16)},${f1(R.y)} ${f1(R.x-16)},${f1(R.y-16)} ${f1(R.x)},${f1(R.y-16)}" fill="none" stroke="#6b7280" stroke-width="2"/>`;
    const rr=38, e={x:P.x+rr*Math.cos(r),y:P.y-rr*Math.sin(r)};
    g+=`<path d="M${f1(P.x)},${f1(P.y)} L${f1(P.x+rr)},${f1(P.y)} A${rr} ${rr} 0 0 0 ${f1(e.x)},${f1(e.y)}Z" fill="#fde68a" stroke="${C.th}" stroke-width="2"/>`;
    const tl=o.theta===undefined?'θ':o.theta;
    if(tl){const m=r/2;g+=`<text x="${f1(P.x+(rr+20)*Math.cos(m))}" y="${f1(P.y-(rr+20)*Math.sin(m)+7)}" text-anchor="middle" font-size="${tl.length>2?17:21}" font-weight="700" fill="#b45309" ${tl==='θ'?'font-style="italic" font-family="serif"':''}>${tl}</text>`;}
    if(o.top){const ux=(P.x-T.x),uy=(P.y-T.y),L=Math.hypot(ux,uy),bx=ux/L,by=uy/L+1,BL=Math.hypot(bx,by),dd=Math.max(40,14/Math.sin(Math.atan2(bw,bh)/2));
      if(deg>50)g+=`<text x="${f1(T.x-12)}" y="${f1(T.y+2)}" text-anchor="end" font-size="15" font-weight="700" fill="#6b7280">${o.top}</text>`;
      else g+=`<text x="${f1(T.x+bx/BL*dd)}" y="${f1(T.y+by/BL*dd+5)}" text-anchor="middle" font-size="15" font-weight="700" fill="#6b7280">${o.top}</text>`;}
    if(o.vtx){const v=o.vtx;
      if(v.th)g+=`<text x="${f1(P.x-20)}" y="${f1(P.y+12)}" font-size="19" font-weight="700" fill="#1f2937">${v.th}</text>`;
      if(v.rt)g+=`<text x="${f1(R.x+8)}" y="${f1(R.y+22)}" font-size="19" font-weight="700" fill="#1f2937">${v.rt}</text>`;
      if(v.top)g+=`<text x="${f1(T.x+8)}" y="${f1(T.y+4)}" font-size="19" font-weight="700" fill="#1f2937">${v.top}</text>`;}
    return `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`;
  }

  /* 高解像度画面でも canvas の図をくっきり表示 */
  function sharpenCanvas(){
    const dpr=Math.min(window.devicePixelRatio||1,3); if(dpr<=1)return;
    const orig=HTMLCanvasElement.prototype.getContext;
    const DW=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width');
    const DH=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'height');
    HTMLCanvasElement.prototype.getContext=function(type,...a){
      if(type!=='2d'||this._nxSharp)return orig.call(this,type,...a);
      this._nxSharp=true;const cv=this;let w=DW.get.call(cv),h=DH.get.call(cv);
      if(!cv.style.width){cv.style.width=w+'px';cv.style.maxWidth='100%';cv.style.height='auto';}
      DW.set.call(cv,w*dpr);DH.set.call(cv,h*dpr);
      const ctx=orig.call(cv,type,...a);ctx.scale(dpr,dpr);
      // プログラムからは元の大きさに見えるようにする
      Object.defineProperty(cv,'width',{configurable:true,get:()=>w,set:v=>{w=v;DW.set.call(cv,v*dpr);sT(dpr,0,0,dpr,0,0);}});
      Object.defineProperty(cv,'height',{configurable:true,get:()=>h,set:v=>{h=v;DH.set.call(cv,v*dpr);sT(dpr,0,0,dpr,0,0);}});
      const sT=ctx.setTransform.bind(ctx);
      ctx.setTransform=function(a1,b1,c1,d1,e1,f1){if(typeof a1==='number')return sT(a1*dpr,b1*dpr,c1*dpr,d1*dpr,e1*dpr,f1*dpr);return sT(a1);};
      ctx.resetTransform=()=>sT(dpr,0,0,dpr,0,0);
      return ctx;
    };
  }

  const players={};
  function mount(id,o){
    const box=document.getElementById(id); if(!box)return;
    box.classList.add('nx'); if(o.theme){box.style.setProperty('--nx',o.theme);if(o.theme2)box.style.setProperty('--nx2',o.theme2);if(o.theme3)box.style.setProperty('--nx3',o.theme3);}
    box.innerHTML=
      `<div class="nx-bar"><button class="nx-btn">▶ 音声で解説を聞く</button><div class="nx-track"><div class="nx-prog"></div></div></div>`+
      `<div class="nx-credit">音声：VOICEVOX:四国めたん</div>`+
      `<div class="nx-fig"><div class="nx-figbody"></div><div class="nx-pop"></div></div>`+
      `<div class="nx-telop"></div>`+
      `<div class="nx-steps">${o.steps.map((s,i)=>`<button class="nx-step" data-k="${i}">${s.label}</button>`).join('')}</div>`+
      `<div class="nx-explain">${o.intro||'「▶ 音声で解説を聞く」を押すか，ボタンを順に押してみよう。'}</div>`;
    const q=s=>box.querySelector(s), fig=q('.nx-figbody'), pop=q('.nx-pop'), tel=q('.nx-telop'), btn=q('.nx-btn'), prog=q('.nx-prog'), ex=q('.nx-explain');
    const P={i:-1,au:null,playing:false};
    const setStep=k=>{box.querySelectorAll('.nx-step').forEach(b=>{const i=+b.dataset.k;b.classList.toggle('active',i===k);if(i<k)b.classList.add('seen');});
      if(k>=0&&o.steps[k]){ex.innerHTML=o.steps[k].html;}};
    const hidePop=()=>{pop.classList.remove('show');tel.classList.remove('on');};
    const stop=done=>{P.playing=false;if(P.au){P.au.onended=null;P.au.pause();}btn.innerHTML=done?'↺ もう一度聞く':'▶ 音声で解説を聞く';if(done)P.i=-1;};
    const show=i=>{const n=o.segs[i];
      if(n.k!==undefined&&n.k>=0)setStep(n.k);
      if(n.show)n.show(fig);
      if(n.pop){pop.style.left=n.pop.x+'%';pop.style.top=n.pop.y+'%';pop.style.borderColor=n.pop.c||'#374151';pop.style.color=n.pop.c||'#374151';pop.innerHTML=n.pop.h;
        pop.classList.remove('show');void pop.offsetWidth;pop.classList.add('show');}else pop.classList.remove('show');
      tel.innerHTML=n.t;tel.classList.add('on');prog.style.width=((i+1)/o.segs.length*100)+'%';};
    const play=i=>{if(i>=o.segs.length){stop(true);return;}
      P.i=i;show(i);const au=new Audio(o.audio+i+'.mp3');P.au=au;
      const next=()=>{if(P.playing)setTimeout(()=>play(i+1),350);};
      au.onended=next;au.onerror=()=>setTimeout(next,2500);au.play().catch(()=>setTimeout(next,2500));};
    btn.onclick=()=>{
      if(P.playing){P.playing=false;if(P.au)P.au.pause();btn.innerHTML='▶ つづきを聞く';return;}
      P.playing=true;btn.innerHTML='⏸ 一時停止';
      if(P.au&&P.i>=0&&!P.au.ended&&P.au.currentTime>0){P.au.play();return;}
      play(P.i>=0&&P.i<o.segs.length-1?P.i+1:0);};
    box.querySelectorAll('.nx-step').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;stop(false);hidePop();setStep(k);if(o.steps[k].show)o.steps[k].show(fig);});
    if(o.fig)o.fig(fig);
    players[id]={show,stop,play,fig,segs:o.segs,audio:o.audio};
    return players[id];
  }
  /* canvas の図を SVG の図に置きかえる（canvas は隠して残す） */
  function replaceCanvas(id,svg,maxw){const cv=document.getElementById(id);if(!cv)return;cv.style.display='none';
    let d=cv.nextElementSibling;if(!d||!d.classList.contains('nx-rep')){d=document.createElement('div');d.className='nx-fig nx-rep';cv.parentNode.insertBefore(d,cv.nextSibling);}
    d.style.maxWidth=(maxw||340)+'px';d.style.width='100%';d.innerHTML=svg;}

  /* 直角三角形で「どの三角比を使うか→式→計算」の例題を自動で作る
     cfg={deg:50, V:{th:'B',rt:'C',top:'A'}, known:{side:'hyp',name:'AB',val:'5 m',say:'5メートル'},
          ask:{side:'opp',name:'AC'}, result:{val:'4 m',t:'…',s:'…'}(任意), audio:'audio/..', theme:'#16a34a', intro:'…'} */
  const SN={hyp:'斜辺',opp:'対辺',adj:'隣辺'}, SR={hyp:'斜辺',opp:'たいへん',adj:'りんぺん'};
  const FN={sin:'サイン',cos:'コサイン',tan:'タンジェント'};
  const rd=t=>String(t).replace(/[A-D]/g,c=>({A:'エー',B:'ビー',C:'シー',D:'ディー'}[c]));
  function sideEx(id,c){
    const V=c.V||{th:'B',rt:'C',top:'A'}, k=c.known, a=c.ask, pair=[k.side,a.side].sort().join();
    const fn={'hyp,opp':'sin','adj,hyp':'cos','adj,opp':'tan'}[pair];
    const den={sin:'hyp',cos:'hyp',tan:'adj'}[fn], num={sin:'opp',cos:'adj',tan:'opp'}[fn];
    const mul=k.side===den, th=c.deg+'°', thS=c.deg+'度';
    const col={sin:'#dc2626',cos:'#2563eb',tan:'#059669'}[fn];
    const lab0={}; lab0[k.side]=k.val; lab0[a.side]=a.name+'=?';
    const lab1=Object.assign({},lab0); if(c.result)lab1[a.side]=c.result.val;
    const fig=o=>tri(Object.assign({deg:c.deg,lab:lab0,theta:th,vtx:V},o));
    const Fr=(n,d)=>`<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
    const form=mul?`${a.name} ＝ ${k.num||k.val.replace(/\s*m$/,'')} × ${fn} ${th}`:`${a.name} ＝ ${k.num||k.val.replace(/\s*m$/,'')} ÷ ${fn} ${th}`;
    const formS=mul?`${rd(a.name)}は、${k.numSay||k.say} かける ${FN[fn]}${thS}です。`:`${rd(a.name)}は、${k.numSay||k.say} わる ${FN[fn]}${thS}です。`;
    const rule=mul?`${SN[den]} × ${fn} θ ＝ ${SN[num]}`:`${SN[num]} ÷ ${fn} θ ＝ ${SN[den]}`;
    const ruleS=mul?`${SR[den]} かける ${FN[fn]} が ${SR[num]} なので、`:`${SR[num]} わる ${FN[fn]} が ${SR[den]} なので、`;
    const P={x:24,y:14}, hl2=[k.side,a.side];
    const steps=[
      {label:'① 使う三角比',html:`角${V.th}から見て，<b style="color:${C[k.side]}">${SN[k.side]}</b>${k.name}がわかり，<b style="color:${C[a.side]}">${SN[a.side]}</b>${a.name}を求めたい → <b style="color:${col}">${fn}</b>`,show:el=>el.innerHTML=fig({hl:hl2})},
      {label:'② 式を立てる',html:`${rule} より<br><b style="color:${col};font-size:17px">${form}</b>`,show:el=>el.innerHTML=fig({hl:hl2})}];
    if(c.result)steps.push({label:'③ 計算する',html:c.result.html||`<b>${a.name} ＝ ${c.result.val}</b>`,show:el=>el.innerHTML=fig({hl:[a.side],lab:lab1})});
    const segs=[
      {k:0,t:`わかっているのは ${k.name}（${SN[k.side]}）＝${k.val} と 角${V.th}＝${th}。求めたいのは ${a.name} です。`,
           s:`わかっているのは、${rd(k.name)}が${k.say}と、かく${rd(V.th)}が${thS}。求めたいのは、${rd(a.name)}です。`,show:el=>el.innerHTML=fig({}),pop:{...P,c:'#374151',h:`${k.name} ＝ ${k.val}・${th}`}},
      {k:0,t:`角${V.th}から見ると，${k.name}は${SN[k.side]}，${a.name}は${SN[a.side]}。${SN[num]}と${SN[den]}を使うのは ${fn} です。`,
           s:`かく${rd(V.th)}から見ると、${rd(k.name)}は${SR[k.side]}、${rd(a.name)}は${SR[a.side]}です。${SR[num]}と${SR[den]}を使うのは、${FN[fn]}です。`,show:el=>el.innerHTML=fig({hl:hl2}),pop:{...P,c:col,h:`${fn} ＝ ${Fr(SN[num],SN[den])}`}},
      {k:1,t:`${rule} なので，${form}。`,s:ruleS+formS,show:el=>el.innerHTML=fig({hl:hl2}),pop:{...P,c:col,h:form}}];
    if(c.result)segs.push({k:2,t:c.result.t,s:c.result.s,show:el=>el.innerHTML=fig({hl:[a.side],lab:lab1}),pop:{...P,c:C[a.side],h:`${a.name} ＝ ${c.result.val}`}});
    return mount(id,{audio:c.audio,theme:c.theme,theme2:c.theme2,theme3:c.theme3,intro:c.intro,fig:el=>el.innerHTML=fig({}),steps,segs});
  }

  /* 放物線 y=a(x-p)²+q のグラフ
     o={a,p,q, win:{x0,x1,y0,y1}, vtx:'頂点(1,2)', axis:true, roots:[x1,x2], dom:[s,t], pts:[{x,y,t,c}],
        xr:[{from,to,c}](x軸上を色で強調), eq:'y=…', col:'#7c3aed', fill:[s,t,'above'|'below'] } */
  function para(o){
    const W=o.W||380,H=o.H||260,w=o.win||{x0:o.p-4,x1:o.p+4,y0:Math.min(0,o.q)-2,y1:Math.max(0,o.q)+6};
    const X=x=>30+(x-w.x0)/(w.x1-w.x0)*(W-50), Y=y=>H-24-(y-w.y0)/(w.y1-w.y0)*(H-44), f=v=>v.toFixed(1);
    const F=x=>o.a*(x-o.p)*(x-o.p)+o.q, col=o.col||'#7c3aed';
    let g='';
    // 目盛り線
    const step=(w.x1-w.x0)>16?2:1;
    for(let x=Math.ceil(w.x0);x<=w.x1;x+=step)g+=`<line x1="${f(X(x))}" y1="${f(Y(w.y0))}" x2="${f(X(x))}" y2="${f(Y(w.y1))}" stroke="#f1f5f9" stroke-width="1"/>`;
    const ys=(w.y1-w.y0)>16?2:1;
    for(let y=Math.ceil(w.y0);y<=w.y1;y+=ys)g+=`<line x1="${f(X(w.x0))}" y1="${f(Y(y))}" x2="${f(X(w.x1))}" y2="${f(Y(y))}" stroke="#f1f5f9" stroke-width="1"/>`;
    // 軸
    if(w.y0<=0&&w.y1>=0)g+=`<line x1="${f(X(w.x0))}" y1="${f(Y(0))}" x2="${f(X(w.x1))}" y2="${f(Y(0))}" stroke="#6b7280" stroke-width="1.6"/><text x="${f(X(w.x1)-4)}" y="${f(Y(0)+16)}" font-size="13" fill="#6b7280" font-style="italic">x</text>`;
    if(w.x0<=0&&w.x1>=0)g+=`<line x1="${f(X(0))}" y1="${f(Y(w.y0))}" x2="${f(X(0))}" y2="${f(Y(w.y1))}" stroke="#6b7280" stroke-width="1.6"/><text x="${f(X(0)+6)}" y="${f(Y(w.y1)+12)}" font-size="13" fill="#6b7280" font-style="italic">y</text><text x="${f(X(0)-12)}" y="${f(Y(0)+15)}" font-size="12" fill="#6b7280">O</text>`;
    // x軸上の強調
    (o.xr||[]).forEach(r=>{const a=Math.max(r.from,w.x0),b=Math.min(r.to,w.x1);g+=`<line x1="${f(X(a))}" y1="${f(Y(0))}" x2="${f(X(b))}" y2="${f(Y(0))}" stroke="${r.c||'#dc2626'}" stroke-width="7" stroke-linecap="round" opacity=".85"/>`;});
    // 放物線
    const pts=[];for(let i=0;i<=160;i++){const x=w.x0+(w.x1-w.x0)*i/160,y=F(x);if(y>=w.y0-3&&y<=w.y1+3)pts.push(f(X(x))+','+f(Y(Math.max(Math.min(y,w.y1+3),w.y0-3))));}
    if(!o.hide)g+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="${o.dom||o.ghost?2.5:4}" opacity="${o.dom||o.ghost?.35:1}"${o.ghost?' stroke-dasharray="6 6"':''}/>`;
    if(o.dom){const [s0,t0]=o.dom,dp=[];for(let i=0;i<=80;i++){const x=s0+(t0-s0)*i/80;dp.push(f(X(x))+','+f(Y(F(x))));}
      g+=`<polyline points="${dp.join(' ')}" fill="none" stroke="${col}" stroke-width="5"/>`+
         `<line x1="${f(X(s0))}" y1="${f(Y(w.y0))}" x2="${f(X(s0))}" y2="${f(Y(w.y1))}" stroke="#94a3b8" stroke-dasharray="4 4"/><line x1="${f(X(t0))}" y1="${f(Y(w.y0))}" x2="${f(X(t0))}" y2="${f(Y(w.y1))}" stroke="#94a3b8" stroke-dasharray="4 4"/>`;}
    // 軸（対称の軸）
    if(o.axis)g+=`<line x1="${f(X(o.p))}" y1="${f(Y(w.y0))}" x2="${f(X(o.p))}" y2="${f(Y(w.y1))}" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="7 5"/><text x="${f(X(o.p)+6)}" y="${f(Y(w.y1)+30)}" font-size="14" font-weight="700" fill="#d97706">軸 x＝${o.p}</text>`;
    (o.roots||[]).forEach(r=>{g+=`<circle cx="${f(X(r))}" cy="${f(Y(0))}" r="6" fill="#fff" stroke="#dc2626" stroke-width="3"/><text x="${f(X(r))}" y="${f(Y(0)+22)}" text-anchor="middle" font-size="15" font-weight="700" fill="#dc2626" stroke="#fff" stroke-width="4" paint-order="stroke">${(o.rootLab&&o.rootLab[r])||String(r).replace('-','−')}</text>`;});
    (o.pts||[]).forEach(q=>{g+=`<circle cx="${f(X(q.x))}" cy="${f(Y(q.y))}" r="6" fill="${q.c||'#2563eb'}"/>`+(q.t?`<text x="${f(X(q.x)+(q.dx||8))}" y="${f(Y(q.y)+(q.dy||-10))}" text-anchor="${q.anc||'start'}" font-size="15" font-weight="700" fill="${q.c||'#2563eb'}">${q.t}</text>`:'');});
    if(o.vtx)g+=`<circle cx="${f(X(o.p))}" cy="${f(Y(o.q))}" r="7" fill="#dc2626"/><text x="${f(X(o.p)+10)}" y="${f(Y(o.q)+(o.a>0?20:-10))}" font-size="16" font-weight="700" fill="#dc2626">${o.vtx}</text>`;
    if(o.eq){const L=!(w.x0<=0&&w.x1>=0)||X(0)-X(w.x0)>150;g+=`<text x="${f(L?X(w.x0)+6:X(w.x1)-22)}" y="${f(Y(w.y0)-8)}" text-anchor="${L?'start':'end'}" font-size="15" font-weight="700" fill="${col}" stroke="#fff" stroke-width="4" paint-order="stroke">${o.eq}</text>`;}
    return `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`;
  }
  window.NARR={tri,para,mount,sideEx,sharpenCanvas,replaceCanvas,players,C};
  sharpenCanvas();
})();
