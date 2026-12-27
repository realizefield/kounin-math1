/* =========================================================
   数学 ― データ部分
   単元は units/mNN.js に1ファイルずつ。node build.js で index.html ができます。
   書き方：
     $x^2-5x+4$        … 数式（KaTeX）。読み上げは自動。読みを決めたいときは $式|よみ$
     [[語句]]          … 赤シートで隠れる重要語句（タップで説明）
     [[表示=見出し語]]  … 表示と、説明の見出し語がちがうとき
     {{…}}            … 赤シートで隠すだけ（説明なし。数式も入れられる）
     ((語句))          … 隠さないが、タップで説明が出る語句
     {漢字:よみ} … ふりがな　**太字**
   各カード：h 見出し / p 説明文 / sim さわれる図（SIMS） / ex 例題 {q, steps:[{m:黒板の式, t:説明}]} / point / exam
   4択：c の最初が正解（表示時にシャッフル）。s: はカードの番号（0から）＝そのカードのミニテストに出る。
        t:"n" は試験形式。fig: は図（SVG）。
   音声：VOICEVOX:四国めたん（tools/gen-audio.js）
   ========================================================= */

const TERMS = {};
const UNITS = [];
const SIMS = {};
const GROUPS = [
  ["式の計算", u => u.no <= 5],
  ["不等式", u => u.no >= 6 && u.no <= 8],
  ["集合と命題", u => u.no >= 9 && u.no <= 10],
  ["二次関数", u => u.no >= 11 && u.no <= 17],
  ["三角比", u => u.no >= 18 && u.no <= 25],
  ["データ", u => u.no >= 26]
];
const LEGACY = [];

/* ---------- 数式の読み（音声用） ---------- */
function YOMI(t){
  const KANA={a:"エー",b:"ビー",c:"シー",d:"ディー",f:"エフ",k:"ケー",m:"エム",n:"エヌ",p:"ピー",q:"キュー",r:"アール",s:"エス",x:"エックス",y:"ワイ",z:"ゼット",A:"エー",B:"ビー",C:"シー",D:"ディー",R:"アール",S:"エス",U:"ユー",Q:"キュー",P:"ピー",O:"オー",H:"エイチ",M:"エム",N:"エヌ"};
  const OP={"=":" イコール",":":"たい","<":" 小なり",">":" 大なり"};
  const CMD={cap:" かつ ",cup:" または ",emptyset:"くうしゅうごう",Rightarrow:"ならば、",leqq:" 小なりイコール",geqq:" 大なりイコール",leq:" 小なりイコール",geq:" 大なりイコール",neq:" ノットイコール",times:"かける",div:"わる",pm:"プラスマイナス",cdot:"かける",alpha:"アルファ",beta:"ベータ",theta:"シータ",sin:"サイン",cos:"コサイン",tan:"タンジェント",cap:"かつ",cup:"または",ldots:"てんてんてん",cdots:"てんてんてん",overline:"バー",circ:"度",triangle:"三角形",angle:"角",fallingdotseq:"、およそ、",to:"、",Rightarrow:"、ならば、"};
  let i=0;
  const grp=()=>{while(t[i]===" ")i++;if(t[i]==="{"){let d=0,j=i;for(;j<t.length;j++){if(t[j]==="{")d++;if(t[j]==="}"&&--d===0)break}const g=t.slice(i+1,j);i=j+1;return g}if(t[i]==="\\"){const m=/^\\[A-Za-z]+/.exec(t.slice(i));i+=m[0].length;return m[0]}return t[i++]};
  let out="",prev=null; /* prev: 直前が値かどうか（−の読み分け） */
  while(i<t.length){const c=t[i];
    if(c===" "||c==="&"){i++;continue}
    if(/\d/.test(c)){const m=/^\d+(\.\d+)?/.exec(t.slice(i))[0];out+=m;i+=m.length;prev="v";continue}
    if(c==="-"){out+=prev==="v"?"ひく":"マイナス";i++;prev=null;continue}
    if(c==="+"){out+=prev==="v"?"たす":"プラス";i++;prev=null;continue}
    if(OP[c]){out+=OP[c];i++;prev=null;continue}
    if(c==="("){out+=/^\([^()]*,/.test(t.slice(i))?"":" カッコ ";i++;prev=null;continue}
    if(c===")"){i++;prev="v";out+=" ";continue}
    if(c==="^"){i++;const g=grp();out+=g==="\\circ"?"度":(/(サイン|コサイン|タンジェント)$/.test(out)?"":"の")+YOMI(g)+"乗";prev="v";continue}
    if(c==="_"){i++;out+=YOMI(grp());prev="v";continue}
    if(c===","){out+="、";i++;prev=null;continue}
    if(c==="\\"){const m=/^\\([A-Za-z]+|.)/.exec(t.slice(i));i+=m[0].length;const k=m[1];
      if(k==="frac"||k==="dfrac"||k==="tfrac"){const a=YOMI(grp()),b=YOMI(grp());out+=b+"ぶんの"+a;prev="v"}
      else if(k==="sqrt"){out+="ルート"+YOMI(grp());prev="v"}
      else if(k==="overline"){out+=YOMI(grp())+"バー";prev="v"}
      else if(k==="text"||k==="mathrm"){out+=grp();prev="v"}
      else if(CMD[k]){out+=CMD[k];prev=/^(alpha|beta|theta|circ|ldots|cdots)$/.test(k)?"v":null}
      else if(/^[;,! ]$/.test(k)||k==="quad"||k==="qquad"){out+="、"}
      continue}
    if(KANA[c]){out+=KANA[c];i++;prev="v";continue}
    out+=c;i++;prev="v";
  }
  return out.replace(/ +/g," ").trim().replace(/、+/g,"、").replace(/^、|、$/g,"");
}
/* 文→読み上げ文（画面と tools/gen-audio.js が同じものを使う） */
const SAYFIX=[];
function SAY(x){
  const strip=s=>s.replace(/\{([^:{}]+):[^{}]+\}/g,"$1").replace(/\*\*/g,"");
  let s=x.replace(/ ?\$([^$|]+)(?:\|([^$]*))?\$ ?/g,(m,t,y)=>y||YOMI(t))
   .replace(/\{\{(.+?)\}\}/g,"$1")
   .replace(/\[\[(.+?)\]\]/g,(m,a)=>{const [t,k]=a.split("=");return strip(t)})
   .replace(/\(\((.+?)\)\)/g,(m,a)=>a.split("=")[0]).replace(/\{([^:{}]+):([^{}]+)\}/g,"$2").replace(/\*\*/g,"")
   .replace(/「〜/g,"「なになに").replace(/[●○]/g,"").replace(/→/g,"、").replace(/[＝=]/g,"は、").replace(/[「」『』（）()]/g," ").replace(/〜/g,"から")
   .replace(/×/g,"かける").replace(/÷/g,"わる").replace(/−/g,"マイナス").replace(/°/g,"度").replace(/＋/g,"プラス")
   .replace(/＜/g,"小なり").replace(/＞/g,"大なり").replace(/≦/g,"小なりイコール").replace(/≧/g,"大なりイコール");
  SAYFIX.concat([["小なり","しょうなり"],["大なり","だいなり"],["x軸","エックスじく"],["y軸","ワイじく"],["2乗","にじょう"],["または"," または "],["①","1、"],["②","2、"],["③","3、"],["④","4、"]]).forEach(([a,b])=>{s=s.split(a).join(b)});
  s=s.replace(/前とうしろ/g,"まえと、うしろ").replace(/前どうし(?=[、・])/g,"まえ同士").replace(/前どうし/g,"まえどうし").replace(/内どうし/g,"ウチどうし").replace(/なって消え/g,"なって、消え");
  s=s.replace(/角(?=シータ|エー|ビー|シー|[A-C])/g,"かく").replace(/(\d) ?m(?![a-zA-Z])/g,"$1メートル").replace(/第1四分位数/g,"だいいちしぶんいすう").replace(/第3四分位数/g,"だいさんしぶんいすう").replace(/四分位/g,"しぶんい").replace(/空集合/g,"くうしゅうごう").replace(/(?<![底対斜両\d])辺(?!形)/g,"へん").replace(/(?<![均央頻大小れ])値/g,"あたい").replace(/高さ/g,"たかさ").replace(/右はし/g,"右の端").replace(/その行/g,"そのぎょう").replace(/いちばん上/g,"いちばんうえ").replace(/必要十分条件/g,"ひつようじゅうぶん条件").replace(/一般形/g,"いっぱんけい").replace(/標準形/g,"ひょうじゅんけい").replace(/たすき掛け/g,"たすきがけ").replace(/正の/g,"せいの").replace(/負の/g,"ふの").replace(/散布図/g,"さんぷず").replace(/は偽/g,"は、ぎ").replace(/偽/g,"ぎ").replace(/数直線/g,"すう直線").replace(/よこ/g,"横").replace(/真(?!ん)/g,"しん");
  return s.replace(/ +/g," ").replace(/ ?、[、 ]*/g,"、").trim().replace(/、([。！？])/g,"$1");
}
/* カード→読み上げる文のリスト（ex は黒板つき） */
function SENT(s){const out=[];
  const push=(txt,label)=>{(txt.match(/[^。！？]+[。！？]?/g)||[]).forEach((x,i)=>{if(x.trim())out.push({t:x.trim(),label:i===0?label:""})})};
  s.p.forEach(p=>push(p,""));
  [].concat(s.ex||[]).forEach((e,k)=>e.steps.forEach((p,j)=>out.push({t:p.t,label:j===0?"例題":"",ex:k,st:j})));
  if(s.point)push(s.point,"ここが大事");if(s.exam)push(s.exam,"テストに出る");return out}

/* 「高認これだけは」：u.must = {points:[…], ex:{q,steps}, quiz:[2問], rui:[過去問類題（steps つき）]} */
const MUST=u=>({h:"高認これだけは",p:u.must.points,ex:u.must.ex});
/* ---------- 図の小道具 ---------- */
const SV = {
  q: (el, s) => el.querySelector(s),
  qa: (el, s) => [...el.querySelectorAll(s)],
  msg: (el, t) => { const m = el.querySelector(".simmsg"); if (m) m.innerHTML = t; },
  kx: t => katex.renderToString(t, {throwOnError:false}),
  reduce: () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches
};
/* グラフ：{x:[左,右], y:[下,上], w, h, grid, f:[{f,c}], ...} → SVGの中身と座標変換 */
const GR = {
  make(o){const w=o.w||340,h=o.h||240,[x0,x1]=o.x,[y0,y1]=o.y,X=x=>(x-x0)/(x1-x0)*w,Y=y=>h-(y-y0)/(y1-y0)*h;
    return {w,h,X,Y,x0,x1,y0,y1,
      axes(num){let s="";if(num!==false){for(let i=Math.ceil(x0);i<=x1;i++)s+=`<line x1="${X(i)}" x2="${X(i)}" y1="0" y2="${h}" stroke="var(--line)"/>`;for(let j=Math.ceil(y0);j<=y1;j++)s+=`<line y1="${Y(j)}" y2="${Y(j)}" x1="0" x2="${w}" stroke="var(--line)"/>`}
        return s+`<line x1="0" x2="${w}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--ink)" stroke-width="1.6"/><line y1="0" y2="${h}" x1="${X(0)}" x2="${X(0)}" stroke="var(--ink)" stroke-width="1.6"/><text x="${w-12}" y="${Y(0)-6}" font-size="14" fill="var(--ink)">x</text><text x="${X(0)+6}" y="14" font-size="14" fill="var(--ink)">y</text><text x="${X(0)-13}" y="${Y(0)+15}" font-size="12" fill="var(--ink)">O</text>`},
      path(f,a,b){a=a==null?x0:a;b=b==null?x1:b;let d="",on=false;const n=160;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(y<y0-(y1-y0)||y>y1+(y1-y0)){on=false;continue}d+=(on?"L":"M")+X(x).toFixed(1)+" "+Y(y).toFixed(1);on=true}return d},
      curve(f,c,wd,a,b){return `<path d="${this.path(f,a,b)}" fill="none" stroke="${c||"#d9730d"}" stroke-width="${wd||3}" stroke-linecap="round"/>`},
      dot(x,y,c,open,r){return `<circle cx="${X(x)}" cy="${Y(y)}" r="${r||6}" fill="${open?"var(--paper)":c}" stroke="${c}" stroke-width="2.5"/>`},
      txt(x,y,t,o){o=o||{};return `<text x="${X(x)+(o.dx||0)}" y="${Y(y)+(o.dy||0)}" font-size="${o.s||14}" text-anchor="${o.a||"middle"}" fill="${o.c||"var(--ink)"}" paint-order="stroke" stroke="var(--paper)" stroke-width="3" stroke-linejoin="round">${t}</text>`}
    }},
  svg(g,inner,label){return `<svg viewBox="0 0 ${g.w} ${g.h}" role="img" aria-label="${label||"グラフ"}">${inner}</svg>`}
};

/* ---------- 書きやすくする小道具 ---------- */
/* QZ(カード番号, 問題, [正解,×,×,×], 解説, 図) / QN＝試験形式 / RUI＝過去問類題（解き方つき） / EXM＝例題 */
const QZ=(s,q,c,e,fig)=>fig?{s,q,c,e,fig}:{s,q,c,e};
const QN=(q,c,e,fig)=>fig?{t:"n",q,c,e,fig}:{t:"n",q,c,e};
const STEPS=a=>a.map(([m,t,ar])=>ar?{m,t,ar}:{m,t}); /* ar＝その手で見せる矢印の番号 */
const RUI=(q,c,st,fig)=>fig?{q,c,steps:STEPS(st),fig}:{q,c,steps:STEPS(st)};
const EXM=(q,st,ya)=>ya?{q,steps:STEPS(st),ya}:{q,steps:STEPS(st)};
const mns=x=>String(x).replace("-","−");

/* さわれる図：sl＝スライダー [[キー,名前,最小,最大,はじめ,きざみ]]、bt＝ボタン [[値,表示]]、draw(v)→[SVGの中身, 説明] */
function mkSim(o){
  const w=o.w||340,h=o.h==null?220:o.h;
  return {title:o.title,html:`${h>0?`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${o.title}"><g class="g"></g></svg>`:""}<div class="simctl">${(o.bt||[]).map(b=>`<button data-bt="${b[0]}">${b[1]}</button>`).join("")}${(o.sl||[]).map(s=>`<label class="sl">${s[1]}<input data-sl="${s[0]}" type="range" min="${s[2]}" max="${s[3]}" value="${s[4]}" step="${s[5]||1}"></label>`).join("")}</div><p class="simmsg"></p>`,
    init(el){const v={b:o.bt?String(o.bt[0][0]):""};(o.sl||[]).forEach(s=>v[s[0]]=s[4]);
      const d=()=>{const r=o.draw(v);if(h>0)SV.q(el,".g").innerHTML=r[0];SV.msg(el,r[1]);SV.qa(el,"[data-bt]").forEach(x=>x.classList.toggle("on",x.dataset.bt===v.b))};
      el.addEventListener("input",e=>{const k=e.target.dataset.sl;if(k){v[k]=+e.target.value;d()}});
      el.addEventListener("click",e=>{const x=e.target.closest("[data-bt]");if(x){v.b=x.dataset.bt;if(o.on)o.on(v,el);d()}});d()}}}
/* 早押しゲーム：gen()→{q:問題HTML, c:[選択肢HTML], a:正解番号, e:解説HTML} */
function mkGame(o){return {title:o.title,html:`<div class="gq" style="text-align:center;font-size:21px;font-weight:900;padding:10px 0;min-height:56px"></div><div class="simctl gc"></div><p class="simmsg"></p>`,
  init(el){let cur,run=0;const next=()=>{cur=o.gen();SV.q(el,".gq").innerHTML=cur.q;SV.q(el,".gc").innerHTML=cur.c.map((c,i)=>`<button data-bt="${i}">${c}</button>`).join("")};
    el.addEventListener("click",e=>{const x=e.target.closest("[data-bt]");if(!x)return;const p=cur,ok=+x.dataset.bt===p.a;run=ok?run+1:0;next();
      SV.msg(el,`${ok?"⭕ 正解！":"✖ ざんねん。"} さっきの答えは <b>${p.c[p.a]}</b>。<br>${p.e||""}${run>=3?`<br>🎉 ${run}問れんぞく正解！`:""}`)});
    next();SV.msg(el,o.lead||"答えをタップしよう。")}}}
const RND=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const PICK=a=>a[Math.floor(Math.random()*a.length)];
/* 選択肢をまぜる：[正解,×,…]→{c,a} */
const MIX=a=>{const o=[...new Set(a)].map((t,i)=>[Math.random(),t,i]).sort((x,y)=>x[0]-y[0]);return {c:o.map(x=>x[1]),a:o.findIndex(x=>x[2]===0)}};
/* TeX の係数つき多項式 [2次,1次,定数] */
const POLY=(a,x)=>{x=x||"x";let s="";a.forEach((k,i)=>{const d=a.length-1-i;if(!k)return;const m=Math.abs(k);s+=(k<0?"-":s?"+":"")+(m===1&&d?"":m)+(d?x+(d>1?"^"+d:""):"")});return s||"0"};

/* ---------- 図 ---------- */
const FIG={
  /* 三角形：A,B,C は座標、a,b,c は辺のラベル、aA,aB,aC は角のラベル、r は直角の頂点 */
  tri(o){const P={A:o.A,B:o.B,C:o.C},w=o.w||300,h=o.h||190,m=o.m||34,xs=Object.values(P).map(p=>p[0]),ys=Object.values(P).map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),k=Math.min((w-2*m)/(x1-x0),(h-2*m)/(y1-y0)),ox=(w-k*(x1-x0))/2,oy=(h-k*(y1-y0))/2;
    const S={};for(const n in P)S[n]=[ox+(P[n][0]-x0)*k,h-oy-(P[n][1]-y0)*k];const G=[(S.A[0]+S.B[0]+S.C[0])/3,(S.A[1]+S.B[1]+S.C[1])/3];
    const T=(x,y,t,c,s)=>`<text x="${x.toFixed(1)}" y="${(y+5).toFixed(1)}" font-size="${s||15}" text-anchor="middle" fill="${c||"var(--ink)"}" paint-order="stroke" stroke="var(--paper)" stroke-width="3">${t}</text>`;
    const un=(p,q)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return [(q[0]-p[0])/d,(q[1]-p[1])/d]};
    let s=(o.pre?o.pre(S,k):"")+`<polygon points="${["A","B","C"].map(n=>S[n].map(v=>v.toFixed(1)).join(",")).join(" ")}" fill="${o.fill||"#d9730d"}" fill-opacity=".12" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>`;
    [["a","B","C"],["b","C","A"],["c","A","B"]].forEach(([e,p,q])=>{const M=[(S[p][0]+S[q][0])/2,(S[p][1]+S[q][1])/2],u=un(S[p],S[q]);let nn=[-u[1],u[0]];if((M[0]-G[0])*nn[0]+(M[1]-G[1])*nn[1]<0)nn=[-nn[0],-nn[1]];
      const col=o["c"+e];if(col)s+=`<line x1="${S[p][0]}" y1="${S[p][1]}" x2="${S[q][0]}" y2="${S[q][1]}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;if(o[e]!=null&&o[e]!=="")s+=T(M[0]+nn[0]*(11+String(o[e]).length*2.6*Math.abs(nn[0])),M[1]+nn[1]*14,o[e],col||"var(--ink)",16)});
    ["A","B","C"].forEach(n=>{const [p,q]=["A","B","C"].filter(x=>x!==n),u=un(S[n],S[p]),v=un(S[n],S[q]),bi=un([0,0],[u[0]+v[0],u[1]+v[1]]);
      if(o.names!==false)s+=T(S[n][0]-bi[0]*15,S[n][1]-bi[1]*15,(o.nm&&o.nm[n])||n,null,15);
      if(o.r===n)s+=`<polyline points="${S[n][0]+u[0]*12},${S[n][1]+u[1]*12} ${S[n][0]+(u[0]+v[0])*12},${S[n][1]+(u[1]+v[1])*12} ${S[n][0]+v[0]*12},${S[n][1]+v[1]*12}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
      const L=o["a"+n];if(L!=null){const R=17,cr=u[0]*v[1]-u[1]*v[0];s+=`<path d="M${S[n][0]+u[0]*R} ${S[n][1]+u[1]*R} A${R} ${R} 0 0 ${cr>0?1:0} ${S[n][0]+v[0]*R} ${S[n][1]+v[1]*R}" fill="none" stroke="#c8372d" stroke-width="2"/>`+(L?T(S[n][0]+bi[0]*36,S[n][1]+bi[1]*32,L,"#c8372d",14):"")}});
    s+=o.post?o.post(S,k,T):"";return o.raw?s:`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="三角形の図">${s}</svg>`},
  /* 数直線：seg [[左,右,左●?,右●?]]（null＝はてしなく） */
  nl(o){const w=o.w||320,h=o.h||74,[a,b]=o.x,X=v=>14+(v-a)/(b-a)*(w-28),y=h-30;let s=`<line x1="4" x2="${w-4}" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="1.8"/><path d="M${w-4} ${y}l-8 -4v8z" fill="var(--ink)"/>`;
    for(let i=Math.ceil(a);i<=b;i++)s+=`<line x1="${X(i)}" x2="${X(i)}" y1="${y-4}" y2="${y+4}" stroke="var(--ink)"/>`+(!o.lab||o.lab.includes(i)?`<text x="${X(i)}" y="${y+20}" font-size="13" text-anchor="middle" fill="var(--ink)">${mns(i)}</text>`:"");
    (o.seg||[]).forEach(([p,q,cp,cq],i)=>{const c=(o.col||["#d6273a","#2f6fd6"])[i%2],Y=y-13-i*13,x0=p==null?2:X(p),x1=q==null?w-2:X(q);s+=`<line x1="${x0}" x2="${x1}" y1="${Y}" y2="${Y}" stroke="${c}" stroke-width="4"/>`;[[p,cp],[q,cq]].forEach(([v,f])=>{if(v!=null)s+=`<line x1="${X(v)}" x2="${X(v)}" y1="${Y}" y2="${y}" stroke="${c}" stroke-width="1.5"/><circle cx="${X(v)}" cy="${Y}" r="5.5" fill="${f?c:"var(--paper)"}" stroke="${c}" stroke-width="2.5"/>`})});
    return o.raw?s:`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="数直線">${s}</svg>`},
  /* グラフ：放物線など */
  gr(o){const g=GR.make(o);return GR.svg(g,g.axes(o.grid?undefined:false)+(o.pre?o.pre(g):"")+(o.f||[]).map(f=>g.curve(f)).join("")+(o.pt||[]).map(p=>g.dot(p[0],p[1],p[3]||"#c8372d",0,4)+g.txt(p[0],p[1],p[2]||"",{dx:p[4]||0,dy:p[5]||18,s:13})).join("")+(o.post?o.post(g):""),o.label)}
};
/* たすき掛けの図：上段 l0,r0／下段 l1,r1。sum＝xの前の数 */
FIG.tasu=o=>{const [a,c]=o.l,[b,d]=o.r,p=a*d,q=c*b,t=(x,y,v,c,s)=>`<text x="${x}" y="${y}" font-size="${s||21}" font-weight="900" text-anchor="middle" fill="${c||"var(--ink)"}">${typeof v==="number"?mns(v):v}</text>`,L=(y1,y2,c)=>`<line x1="66" y1="${y1}" x2="118" y2="${y2}" stroke="${c}" stroke-width="2.5"/>`,A=(y,c)=>`<path d="M160 ${y}h34m-7 -5l7 5l-7 5" fill="none" stroke="${c}" stroke-width="2.5"/>`;
  const g=L(32,82,"#2f6fd6")+L(82,32,"#d9730d")+t(48,39,a)+t(48,89,c)+t(136,39,b)+t(136,89,d)+A(32,"#d9730d")+A(82,"#2f6fd6")+t(226,39,q,"#d9730d")+t(226,89,p,"#2f6fd6")+`<line x1="24" y1="106" x2="256" y2="106" stroke="var(--ink)" stroke-width="2"/>`+t(48,132,a*c)+t(136,132,b*d)+t(226,132,p+q,"#d6273a")+(o.ok==null?"":t(276,133,o.ok?"⭕":"✖","#d6273a",20));
  return o.raw?g:`<svg viewBox="0 0 ${o.w||300} 142" width="300">${g}</svg>`};
/* 面積図：たて labels v、よこ labels h、中身 c[行][列]（色つき） */
FIG.area=o=>{const W=o.hw||[110,60],H=o.vh||[80,50],X=o.x||60,Y=o.y||26,col=["#f6c7a0","#bcd3f7","#bcd3f7","#cdeccb"];let s="",x,y=Y,k=0;o.c.forEach((r,i)=>{x=X;r.forEach((v,j)=>{s+=`<rect x="${x}" y="${y}" width="${W[j]}" height="${H[i]}" fill="${col[k++%4]}" stroke="#333" stroke-width="1.8"/><text x="${x+W[j]/2}" y="${y+H[i]/2+6}" font-size="17" font-weight="900" text-anchor="middle" fill="#222">${v}</text>`;x+=W[j]});s+=`<text x="${X-16}" y="${y+H[i]/2+6}" font-size="17" font-weight="900" text-anchor="middle" fill="var(--ink)">${o.v[i]}</text>`;y+=H[i]});x=X;o.h.forEach((v,j)=>{s+=`<text x="${x+W[j]/2}" y="${Y-8}" font-size="17" font-weight="900" text-anchor="middle" fill="var(--ink)">${v}</text>`;x+=W[j]});return o.raw?s:`<svg viewBox="0 0 ${o.w||300} ${o.ht||180}" width="300">${s}</svg>`};
/* (ax+b) の形のTeX */
const FAC=(a,b)=>b?`(${a===1?"":a===-1?"-":a}x${b>0?"+":""}${b})`:`${a===1?"":a}x`;
/* 直角三角形（左下A＝角θ、右下C＝直角、右上B）。t＝tan の値、色：斜辺むらさき・対辺赤・底辺青 */
const RT=(w,h,o)=>FIG.tri({A:[0,0],C:[w,0],B:[w,h],r:"C",...o}),RC={cc:"#7b4fd1",ca:"#d6273a",cb:"#2f6fd6"};
/* 単位円（上半分）：ts＝角度の並び */
FIG.uc=(ts,o)=>{o=o||{};const w=320,h=o.h||196,R=o.R||128,cx=160,cy=h-28,col=["#d6273a","#2f6fd6"];let s=`<line x1="6" x2="314" y1="${cy}" y2="${cy}" stroke="var(--ink)" stroke-width="1.6"/><line x1="${cx}" x2="${cx}" y1="8" y2="${cy+12}" stroke="var(--ink)" stroke-width="1.6"/><path d="M${cx-R} ${cy}A${R} ${R} 0 0 1 ${cx+R} ${cy}" fill="none" stroke="#999" stroke-width="2"/>`;
  const T=(x,y,t,c,z)=>`<text x="${x}" y="${y}" font-size="${z||14}" font-weight="900" text-anchor="middle" fill="${c||"var(--ink)"}" paint-order="stroke" stroke="var(--paper)" stroke-width="3">${t}</text>`;
  s+=T(cx-R,cy+18,"−1")+T(cx+R,cy+18,"1")+T(cx-9,cy+16,"0")+T(cx+12,cy-R-6,"1");
  ts.forEach((t,i)=>{const a=t*Math.PI/180,x=cx+R*Math.cos(a),y=cy-R*Math.sin(a),r=24+i*14,c=col[i%2];s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${c}" stroke-width="3"/><line x1="${x}" y1="${y}" x2="${x}" y2="${cy}" stroke="${c}" stroke-width="2" stroke-dasharray="5 4"/><path d="M${cx+r} ${cy}A${r} ${r} 0 0 0 ${cx+r*Math.cos(a)} ${cy-r*Math.sin(a)}" fill="none" stroke="${c}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`+T(x+(x<cx-20?-4:x>cx+20?4:0),y-12,(o.lab&&o.lab[i])||t+"°",c)});
  return o.raw?s:`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="単位円">${s}</svg>`};
/* 箱ひげ図：d＝[最小,Q1,中央,Q3,最大,名前,外れ値の並び]、x＝[左端,右端]、step＝目もり */
FIG.box=o=>{const [a,b]=o.x,W=o.w||320,L=o.d.some(d=>d[5])?40:14,X=v=>L+(v-a)/(b-a)*(W-L-16),n=o.d.length,H=o.h||26+n*44+(o.top||0),col=["#d6273a","#2f6fd6","#2f7d5b","#b07a12"];let s="";
  for(let v=a;v<=b+1e-9;v+=o.step)s+=`<line x1="${X(v)}" x2="${X(v)}" y1="${o.top||4}" y2="${H-20}" stroke="var(--line)" stroke-width="1"/><text x="${X(v)}" y="${H-5}" font-size="13" text-anchor="middle" fill="var(--ink)">${v}</text>`;
  s+=`<line x1="${X(a)}" x2="${X(b)}" y1="${H-20}" y2="${H-20}" stroke="var(--ink)" stroke-width="1.6"/>`;
  o.d.forEach((d,i)=>{const y=(o.top||0)+26+i*44,c=col[i%4],P=(p,q)=>`<line x1="${X(p)}" x2="${X(q)}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="2.4"/>`,V=(v,h,w)=>`<line x1="${X(v)}" x2="${X(v)}" y1="${y-h}" y2="${y+h}" stroke="${c}" stroke-width="${w}"/>`;
    s+=P(d[0],d[1])+P(d[3],d[4])+V(d[0],8,2.4)+V(d[4],8,2.4)+`<rect x="${X(d[1])}" y="${y-13}" width="${X(d[3])-X(d[1])}" height="26" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="2.4"/>`+V(d[2],13,4)+(d[6]||[]).map(v=>`<circle cx="${X(v)}" cy="${y}" r="5" fill="none" stroke="${c}" stroke-width="2.4"/>`).join("")+(d[5]?`<text x="14" y="${y+5}" font-size="15" font-weight="900" text-anchor="middle" fill="${c}">${d[5]}</text>`:"")+(o.mk?o.mk(X,y):"")});
  return o.raw?s:`<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="箱ひげ図">${s}</svg>`};
/* 散布図：pts＝[[x,y]…]（0〜10）。FIG.rr(r)＝相関係数がちょうど r になる20点 */
FIG.sc=o=>{const W=o.w||200,H=o.h||170,X=v=>26+v/10*(W-36),Y=v=>H-24-v/10*(H-34);const s=`<path d="M26 6V${H-24}H${W-6}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`+(o.line?`<line x1="${X(o.line[0])}" y1="${Y(o.line[1])}" x2="${X(o.line[2])}" y2="${Y(o.line[3])}" stroke="#d9730d" stroke-width="2" stroke-dasharray="6 4"/>`:"")+o.pts.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${o.r||4}" fill="${o.col||"#2f6fd6"}"/>`).join("")+`<text x="${W-8}" y="${H-7}" font-size="13" text-anchor="end" fill="var(--ink)">${o.lx||"x"}</text><text x="12" y="${o.ly?18:16}" font-size="13" text-anchor="middle" fill="var(--ink)">${o.ly||"y"}</text>`;return o.raw?s:`<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="散布図">${s}</svg>`};
FIG.rr=r=>{const n=20,u=[],e=[];for(let i=0;i<n;i++){u.push(((i*7)%n+.5)/n*2-1);e.push(Math.sin(i*2.4+.7)*.9+Math.cos(i*5.1)*.5)}
  const st=a=>{const m=a.reduce((s,v)=>s+v,0)/n,d=a.map(v=>v-m),q=Math.sqrt(d.reduce((s,v)=>s+v*v,0)/n);return d.map(v=>v/q)},U1=st(u);let E=st(e);const k=E.reduce((s,v,i)=>s+v*U1[i],0)/n;E=st(E.map((v,i)=>v-k*U1[i]));
  return U1.map((x,i)=>[5+x*2.3,5+(r*x+Math.sqrt(1-r*r)*E[i])*2])};
/* ベン図：sh＝色をぬる所（a＝Aだけ, b＝Bだけ, m＝重なり, o＝外） t＝それぞれに書く文字 */
FIG.ven=o=>{const sh=o.sh||"",t=o.t||{},c="#f3b45c",F=k=>sh.includes(k)?c:"var(--paper)",T=(x,y,v,z,cl)=>v==null?"":String(v).split("\n").map((q,i,a)=>`<text x="${x}" y="${y+(i-(a.length-1)/2)*19}" font-size="${z||15}" font-weight="900" text-anchor="middle" fill="${cl||"var(--ink)"}">${q}</text>`).join("");
  const s=`<rect x="14" y="8" width="292" height="144" rx="4" fill="${F("o")}" stroke="var(--ink)" stroke-width="1.8"/><circle cx="125" cy="86" r="55" fill="var(--paper)"/><circle cx="195" cy="86" r="55" fill="var(--paper)"/><path d="M160 43.6A55 55 0 1 0 160 128.4A55 55 0 0 1 160 43.6Z" fill="${F("a")}"/><path d="M160 43.6A55 55 0 1 1 160 128.4A55 55 0 0 0 160 43.6Z" fill="${F("b")}"/><path d="M160 43.6A55 55 0 0 1 160 128.4A55 55 0 0 1 160 43.6Z" fill="${F("m")}"/><circle cx="125" cy="86" r="55" fill="none" stroke="#d6273a" stroke-width="2.4"/><circle cx="195" cy="86" r="55" fill="none" stroke="#2f6fd6" stroke-width="2.4"/>`+T(28,28,"U",16)+T(80,42,"A",17,"#d6273a")+T(240,42,"B",17,"#2f6fd6")+T(100,92,t.a)+T(220,92,t.b)+T(160,92,t.m)+T(278,140,t.o);
  return o.raw?s:`<svg viewBox="0 0 320 160" width="${o.w||300}" role="img" aria-label="ベン図">${s}</svg>`};

/* ---------- 展開の矢印（どれとどれをかけるか） ----------
   項は [係数, xの次数, yの次数]。YA.of(A,B)＝矢印の図のもと（t＝ならべる文字、ar＝矢印）
   YA.prob(公式の番号1〜5, A, B)＝問題・答え・解き方・矢印をまとめて作る */
const YA={
  mono:(t,sq)=>["","x",sq?"x²":"x^2"][t[1]||0]+["","y",sq?"y²":"y^2"][t[2]||0],
  tx(t,lead){const m=YA.mono(t,1),a=Math.abs(t[0]);return (t[0]<0?"−":lead?"":"＋")+(a===1&&m?"":a)+m},
  kx(t,lead){const m=YA.mono(t),a=Math.abs(t[0]);return (t[0]<0?"-":lead?"":"+")+(a===1&&m?"":a)+m},
  br(t){return t[0]<0?`(${YA.kx(t,1)})`:YA.kx(t,1)},
  mul:(p,q)=>[p[0]*q[0],(p[1]||0)+(q[1]||0),(p[2]||0)+(q[2]||0)],
  sum(L){const o=[];L.forEach(t=>{const k=o.find(u=>u[1]===t[1]&&u[2]===t[2]);if(k)k[0]+=t[0];else o.push(t.slice())});return o.filter(t=>t[0])},
  poly:L=>L.map((t,i)=>YA.kx(t,!i)).join(""),
  of(A,B){const C=["#d6273a","#2f6fd6","#d9730d","#2f8f5b"];
    if(A.length===1)return {t:[YA.tx(A[0],1),"(",...B.map((b,i)=>YA.tx(b,!i)),")"],ar:B.map((b,i)=>({f:0,to:2+i,up:1,n:i,l:YA.tx(YA.mul(A[0],b),1),c:C[i]}))};
    return {t:["(",YA.tx(A[0],1),YA.tx(A[1]),")","(",YA.tx(B[0],1),YA.tx(B[1]),")"],ar:[[0,0,1,"前"],[0,1,1,"外"],[1,0,0,"内"],[1,1,0,"後ろ"]].map(([i,j,up,nm],k)=>({f:1+i,to:5+j,up,n:j,nm,l:YA.tx(YA.mul(A[i],B[j]),1),c:C[k]}))}},
  prob(k,A,B){const eq=(a,b,c)=>`$${YA.kx(a,1)}\\times ${YA.br(b)}=${YA.kx(c,1)}$`,sg=(a,b)=>a[0]<0&&b[0]<0?"マイナスかけるマイナスは、プラスです。":a[0]<0||b[0]<0?"プラスとマイナスをかけるので、マイナスです。":"";
    const pr=[];A.forEach(a=>B.forEach(b=>pr.push(YA.mul(a,b))));const ans=YA.poly(YA.sum(pr)),ya=YA.of(A,B);
    const P=L=>`(${YA.poly(L)})`,q=k===1?`${YA.kx(A[0],1)}${P(B)}`:k===3?`${P(A)}^2`:P(A)+P(B),all=ya.ar.map((_,i)=>i);let st;
    if(k===1)st=B.map((b,i)=>[eq(A[0],b,pr[i]),`前の $${YA.kx(A[0],1)}$ を、${["1つ目","2つ目","3つ目"][i]}の $${YA.kx(b,1)}$ にかけます。${sg(A[0],b)}`,[i]]);
    else{const [a,b]=A,[c,d]=B,f=[eq(a,c,pr[0]),"前どうしをかけます。",[0]],mid=YA.sum([pr[1],pr[2]]),M=mid.length?YA.kx(mid[0],1):"0",sm=`$${YA.kx(pr[1],1)}${YA.kx(pr[2])}=${M}$`;
      const y=YA.mono(b)==="y"?"$y$ がついても、やり方は同じです。":"",bk=[eq(b,d,pr[3]),(k===3||k===4?`後ろどうしをかけます。${k===3?"同じ数の2乗なので、必ずプラスです。":"符号がちがうので、必ずマイナスです。"}`:"後ろどうしをかけます。"+sg(b,d)),[3]];
      if(k===2)st=[f,[`たして $${b[0]}${d[0]<0?"":"+"}${d[0]}=${b[0]+d[0]}$ → ${mid.length?`$${M}$`:"0"}`,`後ろの2つの数 $${b[0]}$ と $${d[0]}$ をたした数が、真ん中になります。${y}`,[1,2]],[`かけて $${b[0]}\\times ${d[0]<0?`(${d[0]})`:d[0]}=${b[0]*d[0]}$${YA.mono(pr[3])?` → $${YA.kx(pr[3],1)}$`:""}`,`同じ2つの数をかけた数が、後ろになります。${sg(b,d)}`,[3]]];
      else if(k===3)st=[[`$${P(A)}${P(A)}$`,"2乗は、同じカッコを2回かけることです。",[]],f,[sm,`外どうしも内どうしも、同じ $${YA.kx(pr[1],1)}$ です。2つ分なので、2倍になります。`,[1,2]],bk];
      else if(k===4)st=[f,[sm,"外どうしと内どうしは、符号だけがちがいます。たすと0になり、真ん中が消えます。",[1,2]],bk];
      else st=[f,[`外 $${YA.kx(pr[1],1)}$、内 $${YA.kx(pr[2],1)}$`,"外どうしと、内どうしをかけます。",[1,2]],bk,[sm,"外と内は同じ種類なので、1つにまとめます。",[1,2]]]}
    st.push([`$${ans}$`,k===1?"かけた答えを順にならべて、できあがりです。":k===4?"2乗ひく2乗の形になりました。":"前から順にならべて、できあがりです。",all]);
    return {q:`$${q}$`,a:`$${ans}$`,ya,steps:STEPS(st)}}
};
/* 矢印の図：on＝いま見せる矢印（こく・動く）、old＝すでに見せた矢印（うすく） */
FIG.ya=(y,o)=>{if(y.sv)return y.sv(o||{});if(y.tk)return FIG.tk(y,o);o=o||{};const on=o.on||y.ar.map((_,i)=>i),old=o.old||[],fs=o.fs||34,G=9,cw=c=>/[（）()]/.test(c)?.42:/[²]/.test(c)?.36:/[＋−]/.test(c)?.8:.58,wd=t=>[...t].reduce((s,c)=>s+cw(c),0)*fs,ws=y.t.map(wd),gp=y.t.map((t,i)=>i&&!/^[()]/.test(t)?G:i&&/^\)/.test(t)?2:0),tw=ws.reduce((a,b)=>a+b,0)+gp.reduce((a,b)=>a+b,0),W=o.w||Math.max(230,tw+44),k=Math.min(1,(W-16)/tw);
  const dn=y.ar.some(a=>!a.up),nu=y.ar.filter(a=>a.up).length,H=dn?232:58+nu*42,by=dn?128:H-14;let x=(W-tw*k)/2;const X=[];y.t.forEach((t,i)=>{x+=gp[i]*k;X.push([x,ws[i]*k]);x+=ws[i]*k});
  const ce=i=>{const t=y.t[i],s=/^[＋−]/.test(t)&&t.length>1?.8*fs*k*.55:0;return X[i][0]+s+(X[i][1]-s)/2};let s="";
  y.ar.forEach((a,i)=>{const act=on.includes(i);if(!act&&!old.includes(i))return;const same=y.ar.filter(b=>b.f===a.f&&b.up===a.up).length>1,far=a.n,x1=ce(a.f)+(same?5-far*9:0),x2=ce(a.to),h=a.up?(dn?(i===0?44:92):40+far*42):(i===2?40:88),y0=a.up?by-fs*k*.86:by+fs*k*.3,g=a.up?-1:1,ye=y0+g*4,top=y0+g*h*.75;
    s+=`<g class="${act&&o.anim?"yan":""}" opacity="${act?1:.32}"><path pathLength="1" d="M${x1.toFixed(1)} ${y0}C${x1.toFixed(1)} ${y0+g*h} ${x2.toFixed(1)} ${y0+g*h} ${x2.toFixed(1)} ${ye+g*4}" fill="none" stroke="${a.c}" stroke-width="3.4" stroke-linecap="round"/><path class="yah" d="M${(x2-6).toFixed(1)} ${ye+g*7}L${(x2+6).toFixed(1)} ${ye+g*7}L${x2.toFixed(1)} ${y0-g*2}Z" fill="${a.c}"/><text x="${((x1+x2)/2).toFixed(1)}" y="${(top+(a.up?-5:16)).toFixed(1)}" font-size="16" font-weight="900" text-anchor="middle" fill="${a.c}" paint-order="stroke" stroke="${"#fff"}" stroke-width="5">${a.nm&&!o.nonm?a.nm+" ":""}${a.l}</text></g>`});
  y.t.forEach((t,i)=>{const hit=y.ar.filter((a,j)=>on.includes(j)&&(a.f===i||a.to===i)),c=hit.length===1?hit[0].c:"#222";s+=`<text x="${X[i][0].toFixed(1)}" y="${by}" textLength="${X[i][1].toFixed(1)}" lengthAdjust="spacingAndGlyphs" font-size="${(fs*k).toFixed(1)}" font-weight="900" fill="${c}">${t}</text>`});
  return o.raw?s:`<svg class="yasvg" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="どれとどれをかけるかの矢印">${s}</svg>`};
/* さわれる矢印：gen()→YA.prob。手順ボタンで1手ずつ、▶で自動、別の式で新しい式 */
/* たすき掛けの図：l＝左の2数、r＝右の2数。矢印の番号 0＝左上×右下、1＝左下×右上、2＝たす、3＝横に読む、4＝右の数を見せる */
YA.tk=(a,b,c,d)=>({tk:1,late:1,l:[a,c],r:[b,d],rd:[[a,b],[c,d]].map(([p,q])=>"("+YA.tx([p,1,0],1)+YA.tx([q,0,0])+")"),ar:[0,1,2,3,4]});
FIG.tk=(y,o)=>{o=o||{};const on=o.on||y.ar,old=o.old||[],seen=k=>on.includes(k)||old.includes(k),op=k=>on.includes(k)?1:.32,[a,c]=y.l,[b,d]=y.r,T=(x,yy,t,f,z)=>`<text x="${x}" y="${yy}" font-size="${z||30}" font-weight="900" text-anchor="middle" fill="${f||"#222"}">${typeof t==="number"?mns(t):t}</text>`,
  G=(k,b)=>seen(k)?`<g class="${o.anim&&on.includes(k)?"yan":""}" opacity="${op(k)}">${b}</g>`:"",hd=(x,yy,f,up)=>`<path class="yah" d="M${x} ${yy}l${up?"-13 1l7 10z":"-13 -1l7 -10z"}" fill="${f}"/>`;
  return `<svg class="yasvg" viewBox="0 0 300 188" width="300" role="img" aria-label="たすき掛けの図">`+G(3,`<path pathLength="1" d="M34 20H176a10 10 0 0 1 10 10V56a10 10 0 0 1 -10 10H34a10 10 0 0 1 -10 -10V30a10 10 0 0 1 10 -10Z M34 92H176a10 10 0 0 1 10 10V128a10 10 0 0 1 -10 10H34a10 10 0 0 1 -10 -10V102a10 10 0 0 1 10 -10Z" fill="#e6f4ec" stroke="#2f8f5b" stroke-width="2.5"/>`)
  +G(0,`<path pathLength="1" d="M66 52L132 98" fill="none" stroke="#d6273a" stroke-width="3.4"/>${hd(140,104,"#d6273a")}${T(244,125,(d<0?`${a}×(${mns(d)})`:`${a}×${d}`)+"="+mns(a*d),"#d6273a",19)}`)+G(1,`<path pathLength="1" d="M66 106L132 60" fill="none" stroke="#2f6fd6" stroke-width="3.4"/>${hd(140,54,"#2f6fd6",1)}${T(244,53,(b<0?`${c}×(${mns(b)})`:`${c}×${b}`)+"="+mns(c*b),"#2f6fd6",19)}`)
  +T(48,54,a)+T(48,126,c)+T(158,54,seen(4)?b:"？")+T(158,126,seen(4)?d:"？")+G(2,T(246,90,`たして ${mns(a*d+c*b)}`,"#222",18))+G(3,`${`<text x="12" y="172" font-size="17" font-weight="900" fill="#2f8f5b">横に読む → ${y.rd.join("")}</text>`}`)+`</svg>`};
/* n手目までの矢印の図。late＝答えが出る手まで図を見せない */
YA.fig=(x,n,anim)=>{const st=x.steps.slice(0,n);if(!x.ya||!n||(x.ya.late&&!st.some(p=>p.ar)))return "";return FIG.ya(x.ya,{on:st[n-1].ar||[],old:st.slice(0,-1).flatMap(p=>p.ar||[]),anim})};
/* 因数分解のパターン別の問題。どれも {q,a,ya,steps}。さいごに矢印でたしかめる */
const FT={
  P:L=>`(${YA.poly(L)})`,pairs(n){const o=[];n=Math.abs(n);for(let i=1;i*i<=n;i++)if(n%i===0)o.push([i,n/i]);return o},w:p=>p.map(v=>`$${v}$`).join("と"),
  mk:(q,a,ya,st)=>({q:`$${q}$`,a:`$${a}$`,ya:Object.assign(ya,{late:1}),steps:STEPS(st).map(s=>s.m===`$${a}$`?{...s,an:1}:s),full:1}),
  ex:p=>({...p,q:p.q+" を因数分解しなさい。"}),
  mid(A,B){const o=YA.mul(A[0],B[1]),i=YA.mul(A[1],B[0]),m=YA.sum([o,i]);return [YA.kx(o,1)+YA.kx(i),m.length?YA.kx(m[0],1):"0"]},
  common(m,B){const pr=B.map(b=>YA.mul(m,b)),n=pr.map(t=>Math.abs(t[0])).filter(v=>v>1),v=YA.mono(m),a=YA.kx(m,1)+FT.P(B),st=[],k=Math.abs(m[0]);
    if(k>1)st.push([`数：${pr.map(t=>Math.abs(t[0])).join("と")} → ${k}`,`${pr.map(t=>Math.abs(t[0])).join("と")}は、${pr.length>2?"全部":"どちらも"}${k}でわれます。`]);
    if(v)st.push([`文字：${pr.map(t=>`$${YA.mono(t)}$`).join(" と ")} → $${v}$`,`文字は $${v}$ が共通です。`]);
    st.push([`$${a}$`,`$${YA.kx(m,1)}$ を外に出します。カッコの中は、もとの項を $${YA.kx(m,1)}$ でわった残りです。`],[pr.map((t,i)=>`$${YA.kx(m,1)}\\times ${YA.br(B[i])}=${YA.kx(t,1)}$`).join("　"),"たしかめです。矢印のとおりにかけると、もとの式にもどります。",pr.map((_,i)=>i)]);
    return FT.mk(YA.poly(pr),a,YA.of([m],B),st)},
  pair(a,b){const N=a*b,S=a+b,A=[[1,1,0],[a,0,0]],B=[[1,1,0],[b,0,0]],[m,r]=FT.mid(A,B),ans=FT.P(A)+FT.P(B);
    return FT.mk(YA.poly([[1,2,0],[S,1,0],[N,0,0]]),ans,YA.of(A,B),[[`かけて $${N}$ → ${FT.pairs(N).map(p=>p.join("と")).join("、")}`,`かけて${Math.abs(N)}になる組を書き出します。`],
      [`たして $${S}$ → $${a}$ と $${b}$`,(N>0?`うしろがプラスで、真ん中が${S>0?"プラス":"マイナス"}なので、2つとも${S>0?"プラス":"マイナス"}です。`:"うしろがマイナスなので、2つの数は符号がちがいます。")+`たして $${S}$ になるのは、$${a}$ と $${b}$ です。`],
      [`$${ans}$`,"カッコに入れて、答えです。"],[`$${m}=${r}$`,"たしかめです。外どうしと内どうしをたすと、真ん中と合います。",[1,2]]])},
  sq(p,q,y){const A=[[p,1,0],[q,0,y?1:0]],s=[Math.abs(q),0,y?1:0],pr=[YA.mul(A[0],A[0]),YA.mul([2*p,1,0],A[1]),YA.mul(A[1],A[1])],f=YA.kx(A[0],1),g=YA.kx(s,1),ans=FT.P(A)+"^2",[m,r]=FT.mid(A,A),w=t=>/^.$/.test(t)?t+"^2":`(${t})^2`;
    return FT.mk(YA.poly(pr),ans,YA.of(A,A),[[(p===1?`前は $x^2$`:`$${YA.kx(pr[0],1)}=${w(f)}$`)+`、うしろは $${YA.kx(pr[2],1)}=${/^\d+$/.test(g)?g+"^2":w(g)}$`,`前は $${f}$ の2乗、うしろは $${g}$ の2乗です。`],[`$2\\times ${f}\\times ${g}=${YA.kx([2*p*Math.abs(q),1,y?1:0],1)}$`,"2つをかけて、2倍します。真ん中と同じなので、2乗の形です。"],
      [`$${ans}$`,`真ん中が${q>0?"プラス":"マイナス"}なので、カッコの中も${q>0?"プラス":"マイナス"}です。`],[`$${m}=${r}$`,"たしかめです。外どうしと内どうしは同じ数。2つ分で、真ん中と合います。",[1,2]]])},
  diff(p,q,y){const A=[[p,1,0],[q,0,y?1:0]],B=[A[0],[-q,0,y?1:0]],f=YA.kx(A[0],1),g=YA.kx(A[1],1),ans=FT.P(A)+FT.P(B),[m,r]=FT.mid(A,B),sq=t=>/^(\d+|[xy])$/.test(t)?t+"^2":`(${t})^2`,a2=YA.kx([p*p,2,0],1),b2=YA.kx([q*q,0,y?2:0],1);
    return FT.mk(a2+"-"+b2,ans,YA.of(A,B),[[a2===sq(f)?`前は $${f}^2$`:`$${a2}=${sq(f)}$`,`前は $${f}$ の2乗です。`],[b2===sq(g)?`うしろは $${g}^2$`:`$${b2}=${sq(g)}$`,`うしろは $${g}$ の2乗です。`],[`$${ans}$`,"符号だけがちがう、2つのカッコにします。"],[`$${m}=${r}$`,"たしかめです。外どうしと内どうしをたすと0。真ん中が消えて、もとの式にもどります。",[1,2]]])},
  tasu(a,b,c,d){const N=b*d,S=a*d+c*b,ans=FT.P([[a,1,0],[b,0,0]])+FT.P([[c,1,0],[d,0,0]]),z=v=>v<0?`(${v})`:v;
    return FT.mk(YA.poly([[a*c,2,0],[S,1,0],[N,0,0]]),ans,YA.tk(a,b,c,d),[[`左：$${a}$ と $${c}$`,`かけて${a*c}になる組を、左にたてに書きます。${a>1?"まず、近い組からためします。":""}`,[]],
      [`右：$${b}$ と $${d}$`,`かけて $${N}$ になる組を、右にたてに書きます。`+(N<0?"うしろがマイナスなので、1つだけマイナスです。":S<0?"うしろがプラスで、真ん中がマイナスなので、両方マイナスです。":""),[4]],
      [`$${a}\\times ${z(d)}+${c}\\times ${z(b)}=${S}$`,"ななめにかけて、たします。真ん中と合いました。合わないときは、右の上と下を入れかえるか、別の組にします。",[0,1,2,4]],[`$${ans}$`,"横に読んで、答えです。",[3,4]]])}
};
/* 図のない手では、式を大きく見せる */
function mkYa(o){return {title:o.title||"どれとどれをかける？ 矢印で見よう",html:`<div class="yab"></div><p class="simmsg"></p><div class="simctl"><button data-yb="play">▶ 自動で見る</button><button data-yb="next">次の一手</button><button data-yb="new">別の式</button></div>`,
  init(el){let P=o.first(),n=0,tm=null;const d=a=>{const st=P.steps.slice(0,n),c=st[n-1],old=st.flatMap(s=>s.ar||[]);el.querySelector(".yab").innerHTML=P.ya.late&&!st.some(s=>s.ar)?`<p style="text-align:center;font-size:24px;margin:18px 0;color:#222">${SV.kx(P.q.replace(/\$/g,""))}</p>`:FIG.ya(P.ya,{on:c?c.ar||[]:[],old,anim:a});SV.msg(el,c?`<span style="font-size:19px">${c.m.replace(/\$([^$]+)\$/g,(m,t)=>SV.kx(t))}</span><br>${c.t.replace(/\$([^$]+)\$/g,(m,t)=>SV.kx(t))}`:"「次の一手」をおしてみよう");el.querySelector("[data-yb=next]").textContent=n<P.steps.length?"次の一手":"はじめから"};
    const stop=()=>{clearInterval(tm);tm=null;el.querySelector("[data-yb=play]").textContent="▶ 自動で見る"};
    el.addEventListener("click",e=>{const b=e.target.closest("[data-yb]");if(!b)return;const k=b.dataset.yb;if(k==="play"){if(tm)return stop();n=n>=P.steps.length?1:n+1;d(1);b.textContent="⏸ とめる";tm=setInterval(()=>{if(!el.isConnected||n>=P.steps.length)return stop();n++;d(1)},2600);return}
      stop();if(k==="new"){P=o.gen();n=0}else n=n<P.steps.length?n+1:0;d(1)});d(0)}}}

/* ---------- 二次関数のグラフ（1手ずつ見せる図と、問題） ----------
   GT.fig({x,y,L})：L＝層。手の番号 ar で、どの層まで見せるかを決める */
const GT={
  cf:a=>({1:"","-1":"-",.5:"\\dfrac{1}{2}","-0.5":"-\\dfrac{1}{2}",.25:"\\dfrac{1}{4}","-0.25":"-\\dfrac{1}{4}"})[a]??String(a),
  n1:a=>Math.abs(a)===1?String(a):GT.cf(a),
  ax2:a=>`y=${GT.cf(a)}x^2`,
  eq:(a,p,q)=>`y=${GT.cf(a)}${p?`(x${p>0?"-":"+"}${Math.abs(p)})^2`:"x^2"}${q?(q>0?"+":"")+q:""}`,
  pt:(x,y)=>`(${x},\\;${y})`,
  fig(o){return {late:o.late,ar:o.L.map((_,i)=>i),sv(v){const on=v.on||o.L.map((_,i)=>i),old=v.old||[],w=o.w||300,h=o.h||200,g=GR.make({x:o.x,y:o.y,w,h});
    const st=n=>n>12?5:n>7?2:1,sx=st(o.x[1]-o.x[0]-3),sy=st(o.y[1]-o.y[0]-1);let t="";
    if(!o.plain){for(let i=Math.ceil(o.x[0]+.4);i<o.x[1]-.4;i++)if(i&&i%sx===0)t+=`<text x="${g.X(i)}" y="${g.Y(0)+14}" font-size="11" fill="#777" text-anchor="middle">${mns(i)}</text>`;
      for(let j=Math.ceil(o.y[0]+.3);j<o.y[1]-.3;j++)if(j&&j%sy===0)t+=`<text x="${g.X(0)-5}" y="${g.Y(j)+4}" font-size="11" fill="#777" text-anchor="end">${mns(j)}</text>`}
    const body=(o.plain?"":g.axes(o.y[1]-o.y[0]<14)+t)+o.L.map((d,i)=>on.includes(i)||old.includes(i)?`<g class="${v.anim&&on.includes(i)?"yan":""}">${d(g)}</g>`:"").join("");
    return `<svg class="yasvg" viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="グラフの図">${body.replace(/var\(--ink\)/g,"#222").replace(/var\(--line\)/g,"#e4e4e4").replace(/var\(--paper\)/g,"#fff")}</svg>`}}},
  /* 層の部品：曲線・矢印・点・まとめ */
  cv:(f,c,w,dash)=>g=>`<path ${dash?"":'pathLength="1"'} d="${g.path(f)}" fill="none" stroke="${c||"#2f6fd6"}" stroke-width="${w||3}" ${dash?'style="stroke-dasharray:5 4;animation:none"':""}/>`,
  ar:(x1,y1,x2,y2,c)=>g=>{const a=g.X(x1),b=g.Y(y1),d=g.X(x2),e=g.Y(y2),l=Math.hypot(d-a,e-b);if(l<1)return "";const u=(d-a)/l,v=(e-b)/l,q=Math.min(10,l*.6);
    return `<path pathLength="1" d="M${a} ${b}L${d-u*q*.8} ${e-v*q*.8}" fill="none" stroke="${c}" stroke-width="3"/><path class="yah" d="M${d} ${e}L${d-u*q-v*q*.55} ${e-v*q+u*q*.55}L${d-u*q+v*q*.55} ${e-v*q-u*q*.55}Z" fill="${c}"/>`},
  dt:(x,y,c,t,dx,dy)=>g=>`<circle cx="${g.X(x)}" cy="${g.Y(y)}" r="5" fill="${c||"#d6273a"}"/>`+(t?`<text x="${g.X(x)+(dx||0)}" y="${g.Y(y)+(dy==null?-9:dy)}" font-size="14" font-weight="900" fill="${c||"#d6273a"}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="4">${t}</text>`:""),
  ax:(p,h)=>g=>`<line x1="${g.X(p)}" x2="${g.X(p)}" y1="0" y2="${h||200}" stroke="#b07a12" stroke-width="2" stroke-dasharray="6 4"/>`,
  tx:(x,y,t,c,z)=>g=>`<text x="${g.X(x)}" y="${g.Y(y)}" font-size="${z||15}" font-weight="900" fill="${c||"#222"}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="4">${t}</text>`,
  all:(...L)=>g=>L.map(d=>d(g)).join(""),
  q:(q,a,ya,st)=>({q,a,ya,full:1,steps:STEPS(st)}),
  /* 式から点を1つ求める */
  val(a,x){const y=a*x*x,X=x<0?`(${x})`:x,m=Math.max(4,Math.abs(y))*1.25;
    const st=[[`$y=${a===1?"":a===-1?"-":GT.cf(a)+"\\times "}${X}^2$`,`$x$ のところに $${x}$ を入れます。${x<0?"マイナスの数は、カッコをつけます。":""}`],[`$${X}^2=${x*x}$`,"先に2乗を計算します。"+(x<0?"マイナスかけるマイナスは、プラスです。":"")]];
    if(a!==1)st.push([a===-1?`$y=-${x*x}$`:`$y=${GT.cf(a)}\\times ${x*x}=${y}$`,a===-1?"さいごにマイナスをつけます。":`さいごに $${GT.cf(a)}$ をかけます。`]);
    st.push([`点 $${GT.pt(x,y)}$`,`横が $${x}$、たてが $${y}$ の点です。グラフは、この点を通ります。`,[0,1]]);
    return GT.q(`$${GT.ax2(a)}$ で、$x=${x}$ のときの $y$ の値と、グラフが通る点を答えなさい。`,`$y=${y}$、点 $${GT.pt(x,y)}$`,
      GT.fig({late:1,x:[-5,5],y:y<0?[-m,m*.2]:[-m*.2,m],L:[GT.all(GT.ar(0,0,x,0,"#2f6fd6"),GT.ar(x,0,x,y,"#d6273a")),GT.all(GT.cv(t=>a*t*t,"#8fb4ea",2.5),...[-3,-2,-1,0,1,2,3].filter(t=>t!==x&&Math.abs(a*t*t)<m).map(t=>GT.dt(t,a*t*t,"#8fb4ea")),GT.dt(x,y,"#d6273a",`(${mns(x)}, ${mns(y)})`,x>0?34:-34,y<0?-8:16))]}),st)},
  /* いくつかの放物線をならべた図。c＝[[a,色]…] */
  many:(c,late)=>GT.fig({late,x:[-4,4],y:[c.some(t=>t[0]<0)?-5:-1.2,c.some(t=>t[0]>0)?5:1.2],L:c.map(([a,k])=>GT.cv(t=>a*t*t,k,3.2))}),
  sign(a){const u=a>0,w=u?"プラス":"マイナス",r=u?"下に凸（谷の形）":"上に凸（山の形）";
    return GT.q(`$${GT.ax2(a)}$ のグラフは、上に凸ですか、下に凸ですか。`,r,GT.many([[a,u?"#2f6fd6":"#d6273a"]],1),[[`$a=${GT.n1(a)}$`,"$x^2$ の前の数を見ます。"],[`$a${u?">":"<"}0$`,`$a$ は${w}です。だから、$y$ は0か${w}になります。`],[r,u?"点が上の方に集まるので、谷の形です。":"点が下の方に集まるので、山の形です。",[0]]])},
  /* 開き方くらべ */
  wide(a,b,open){const A=Math.abs(a),B=Math.abs(b),w=open?(A<B?a:b):(A>B?a:b),n=v=>GT.n1(Math.abs(v));
    return GT.q(`$${GT.ax2(a)}$ と $${GT.ax2(b)}$ では、どちらのグラフが${open?"大きく開いて":"細く閉じて"}いますか。`,`$${GT.ax2(w)}$`,GT.many([[a,"#d6273a"],[b,"#2f6fd6"]],1),
      [[`$${n(a)}$ と $${n(b)}$`,`$x^2$ の前の数${a<0||b<0?"から符号をとって、":"を"}くらべます。`],[`$${n(Math.max(A,B))}>${n(Math.min(A,B))}$`,"数が大きいほど閉じます。0に近いほど開きます。"],[`$${GT.ax2(w)}$`,`図の赤が $${GT.ax2(a)}$、青が $${GT.ax2(b)}$ です。`,[0,1]]])},
  /* 平行移動の図。層：0＝もとのグラフ 1＝動いたグラフ 2＝矢印 3＝頂点と軸 */
  shift(a,p,q,late){const f=t=>a*t*t,F=t=>a*(t-p)*(t-p)+q,u=a>0,x=[Math.min(-3,p-3)-.5,Math.max(3,p+3)+.5],y=u?[Math.min(-1.2,q-1.6),Math.max(5,q+4)]:[Math.min(-5,q-4),Math.max(1.2,q+1.6)],P=[-1,0,1].filter(t=>Math.abs(f(t))<=3);
    const mv=p&&q?GT.all(GT.ar(0,0,p,0,"#2f6fd6"),GT.ar(p,0,p,q,"#d6273a")):GT.all(...P.map(t=>GT.ar(t,f(t),t+p,f(t)+q,p?"#2f6fd6":"#d6273a")));
    return GT.fig({late,x,y,L:[GT.cv(f,"#999",2.4,1),GT.cv(F,"#1f8f5f",3.4),mv,GT.all(GT.ax(p),GT.dt(p,q,"#d6273a",`(${mns(p)}, ${mns(q)})`,p<0?-32:p?32:46,p?(u?17:-9):(u?14:-4)))]})},
  axis:p=>p?`直線 $x=${p}$`:"y軸",
  way:(p,q)=>[p?`${p>0?"右":"左"}に${Math.abs(p)}`:"",q?`${q>0?"上":"下"}に${Math.abs(q)}`:""].filter(Boolean).join("、"),
  /* 式 → 動き・頂点・軸 */
  read(a,p,q){const st=[];
    if(p)st.push([`$x${p>0?"-":"+"}${Math.abs(p)}=0$ → $x=${p}$`,`カッコの中が0になる $x$ を考えます。${p>0?"右":"左"}に${Math.abs(p)}動きます。`,q?undefined:[0,1,2]]);
    if(q)st.push([`$${q>0?"+":""}${q}$ → ${q>0?"上":"下"}に${Math.abs(q)}`,"うしろの数は、符号のとおりに動きます。",[0,1,2]]);
    st.push([`頂点 $${GT.pt(p,q)}$、軸 ${GT.axis(p)}`,`原点にあった頂点が、${GT.way(p,q)}動きました。軸は、頂点を通るたての直線です。`,[3]]);
    return GT.q(`$${GT.eq(a,p,q)}$ のグラフは、$${GT.ax2(a)}$ のグラフをどう動かしたものですか。頂点と軸も答えなさい。`,`${GT.way(p,q)}。頂点 $${GT.pt(p,q)}$、軸 ${GT.axis(p)}`,GT.shift(a,p,q,1),st)},
  /* 動き → 式 */
  make(a,p,q){const n=v=>`${v<0?"−":""}${Math.abs(v)}`,w=[p?`x軸方向に ${n(p)}`:"",q?`y軸方向に ${n(q)}`:""].filter(Boolean).join("、"),sq=q?`$${q>0?"+":""}${q}$`:"";
    return GT.q(`$${GT.ax2(a)}$ のグラフを、${w} だけ平行移動した式を求めなさい。`,`$${GT.eq(a,p,q)}$`,GT.shift(a,p,q,1),[[`頂点 $(0,\\;0)$ → $${GT.pt(p,q)}$`,`頂点がどこへ動くかを考えます。${GT.way(p,q)}動きます。`,[0,2,3]],
      p?[`カッコの中は $x${p>0?"-":"+"}${Math.abs(p)}$${q?`、うしろは ${sq}`:""}`,`カッコの中は、符号を逆にします。${q?"うしろの数は、そのままです。":""}`]:[`うしろに ${sq}`,"上下に動いた分を、そのままうしろにつけます。"],
      [`$${GT.eq(a,p,q)}$`,"$x^2$ の前の数は変わりません。これが答えです。",[1]]])},
  /* 小さな表（さわれる図の説明用） */
  tb:(...R)=>`<table style="margin:4px auto;width:auto;font-size:14px"><tbody>${R.map((r,i)=>`<tr>${r.map((c,j)=>{const v=typeof c==="number"?mns(c):c,k=i&&j?"td":"th";return `<${k} style="padding:3px 8px;text-align:center">${v}</${k}>`}).join("")}</tr>`).join("")}</tbody></table>`
};
