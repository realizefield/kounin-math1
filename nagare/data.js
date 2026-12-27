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
  const OP={"=":" イコール","<":" 小なり",">":" 大なり"};
  const CMD={leqq:" 小なりイコール",geqq:" 大なりイコール",leq:" 小なりイコール",geq:" 大なりイコール",neq:" ノットイコール",times:"かける",div:"わる",pm:"プラスマイナス",cdot:"かける",alpha:"アルファ",beta:"ベータ",theta:"シータ",sin:"サイン",cos:"コサイン",tan:"タンジェント",cap:"かつ",cup:"または",ldots:"てんてんてん",cdots:"てんてんてん",overline:"バー",circ:"度",triangle:"三角形",angle:"角",fallingdotseq:"、およそ、",to:"、",Rightarrow:"、ならば、"};
  let i=0;
  const grp=()=>{while(t[i]===" ")i++;if(t[i]==="{"){let d=0,j=i;for(;j<t.length;j++){if(t[j]==="{")d++;if(t[j]==="}"&&--d===0)break}const g=t.slice(i+1,j);i=j+1;return g}if(t[i]==="\\"){const m=/^\\[A-Za-z]+/.exec(t.slice(i));i+=m[0].length;return m[0]}return t[i++]};
  let out="",prev=null; /* prev: 直前が値かどうか（−の読み分け） */
  while(i<t.length){const c=t[i];
    if(c===" "||c==="&"){i++;continue}
    if(/\d/.test(c)){const m=/^\d+(\.\d+)?/.exec(t.slice(i))[0];out+=m;i+=m.length;prev="v";continue}
    if(c==="-"){out+=prev==="v"?"ひく":"マイナス";i++;prev=null;continue}
    if(c==="+"){out+=prev==="v"?"たす":"プラス";i++;prev=null;continue}
    if(OP[c]){out+=OP[c];i++;prev=null;continue}
    if(c==="("){out+=" カッコ ";i++;prev=null;continue}
    if(c===")"){i++;prev="v";out+=" ";continue}
    if(c==="^"){i++;const g=grp();out+=g==="\\circ"?"度":"の"+YOMI(g)+"乗";prev="v";continue}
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
   .replace(/\[\[(.+?)\]\]/g,(m,a)=>{const [t,k]=a.split("=");const key=k||strip(t);return TERMS[key]&&!k?TERMS[key].r:t})
   .replace(/\(\((.+?)\)\)/g,(m,a)=>a.split("=")[0]).replace(/\{([^:{}]+):([^{}]+)\}/g,"$2").replace(/\*\*/g,"")
   .replace(/→/g,"、").replace(/[＝=]/g,"は、").replace(/[「」『』（）()]/g," ").replace(/〜/g,"から")
   .replace(/×/g,"かける").replace(/÷/g,"わる").replace(/−/g,"マイナス").replace(/°/g,"度").replace(/＋/g,"プラス")
   .replace(/＜/g,"小なり").replace(/＞/g,"大なり").replace(/≦/g,"小なりイコール").replace(/≧/g,"大なりイコール");
  SAYFIX.concat([["小なり","しょうなり"],["大なり","だいなり"],["x軸","エックスじく"],["y軸","ワイじく"],["2乗","にじょう"],["または"," または "],["①","1、"],["②","2、"],["③","3、"],["④","4、"]]).forEach(([a,b])=>{s=s.split(a).join(b)});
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
