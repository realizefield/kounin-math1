/* 印刷用プリント（A4 1枚：表＝テキスト、裏＝確認問題）を単元ごとに作る。
   使い方：node tools/print.js m17 [m01 …]　（引数なしで全単元）→ ../pdf/mNN-print.pdf
   環境：playwright-core（NODE_PATH）、google-chrome、BIZ UDゴシック（FONTS フォルダ） */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),FONTS=process.env.FONTS||'/home/user/mtext/fonts';
const katex=require(root+'/katex/katex.min.js');
eval((fs.readFileSync(root+'/data.js','utf8')+'\n'+fs.readdirSync(root+'/units').filter(f=>f.endsWith('.js')).sort().map(f=>fs.readFileSync(root+'/units/'+f,'utf8')).join('\n')).replace(/^const /gm,'var ')+';global.U=UNITS');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function fmt(s){const M=[];return esc(String(s).replace(/\$([^$|]+)(?:\|[^$]*)?\$/g,(m,t)=>{M.push(katex.renderToString(t,{throwOnError:true}));return '\u0001'+(M.length-1)+'\u0002'}))
  .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\{\{(.+?)\}\}/g,'<span class="rs">$1</span>').replace(/\[\[(.+?)\]\]/g,(m,x)=>`<span class="rs">${x.split('=')[0]}</span>`).replace(/\(\((.+?)\)\)/g,(m,x)=>x.split('=')[0]).replace(/\{([^:{}]+):([^{}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>').replace(/\u0001(\d+)\u0002/g,(m,i)=>M[i])}
const K='アイウエ',N='①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮';
function rng(seed){let s=seed;return()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648}}
const css=`@font-face{font-family:BIZ;src:url(file://${FONTS}/BIZUDGothic-Regular.ttf)}@font-face{font-family:BIZ;src:url(file://${FONTS}/BIZUDGothic-Bold.ttf);font-weight:700}
:root{--ink:#222;--line:#ddd;--paper:#fff;--sub:#777;--green:#2f7d5b;--red:#d6273a}
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:BIZ;color:#222}
.pg{width:210mm;height:297mm;padding:10mm 13mm 9mm;overflow:hidden;page-break-after:always;position:relative}.fit{font-size:10.5pt;line-height:1.6;height:278mm;display:flex;flex-direction:column;overflow:hidden}
.hd{display:flex;align-items:center;gap:4mm;background:#b04a0c;color:#fff;border-radius:2.5mm;padding:2.2mm 5mm;font-size:10pt}.hd b{font-size:17pt;line-height:1.2}.hd i{font-style:normal;margin-left:auto}
.nm{display:flex;gap:6mm;font-size:10pt;margin:2.5mm 0 0;justify-content:flex-end}.nm span{border-bottom:1px solid #555;padding-right:36mm}.nm span+span{padding-right:20mm}
.catch{margin:.5em 0}.figs{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));grid-auto-flow:column;grid-auto-columns:1fr;gap:5mm;margin:.3em 0}.figs div{border:1px solid #ddd;border-radius:2mm;padding:1.5mm 3mm;text-align:center;font-weight:700}.figs svg{display:block;margin:0 auto;width:100%;max-height:27mm}
.rs{color:#e8382e;font-weight:700}.cols{columns:2;column-gap:7mm;flex:1;column-fill:auto;min-height:0}
.c{margin:0 0 .8em}.c h3{break-after:avoid;font-size:1.14em;color:#b04a0c;border-bottom:1.5px solid #b04a0c;margin:0 0 .3em;padding-bottom:.1em;line-height:1.4}.c p{margin:0 0 .25em}
.pt,.xm{border-radius:1.5mm;padding:.35em .7em;margin:.35em 0;break-inside:avoid}.pt{background:#e6f4ec;border-left:3.5px solid #2f7d5b}.xm{background:#fbf1dc;border-left:3.5px solid #b07a12;font-size:.94em}.pt::before{content:"ここが大事！";font-weight:700;color:#2f7d5b;font-size:.85em;display:block}.xm::before{content:"テストに出る！";font-weight:700;color:#8a6400;font-size:.85em;display:block}
.ex{border:1.3px solid #b07a12;border-radius:2mm;padding:.4em .7em;margin:.35em 0;break-inside:avoid}.ex .q{font-weight:700}.ex .q::before{content:"例題";background:#b07a12;color:#fff;border-radius:1mm;font-size:.8em;padding:0 .5em;margin-right:.5em}.ex ol{margin:.2em 0 0;padding:0;list-style:none}.ex li{margin:.12em 0;display:grid;grid-template-columns:minmax(38%,auto) minmax(0,1fr);gap:.8em;align-items:center;break-inside:avoid}.ex small{display:block;color:#666;font-size:.82em;line-height:1.45}.ex li:last-child .m{font-weight:700;color:#e8382e}
.g{margin:.8em 0 0;display:flex;flex-direction:column}.g h3{font-size:1.08em;margin:0 0 .3em}.g h3 em{font-style:normal;background:#b04a0c;color:#fff;border-radius:1mm;padding:0 .5em;margin-right:.5em}
.it{display:grid;grid-template-columns:1fr 1fr;gap:0 6mm;flex:1}.it.one{grid-template-columns:1fr}.it div{border-bottom:1px dotted #bbb;display:flex;flex-direction:column;justify-content:space-between;padding:.3em 0 .35em}.it u{text-decoration:none;text-align:right;color:#777;font-size:.9em;padding-right:38mm}
.n{margin-top:.6em;display:grid;grid-template-columns:1fr auto;gap:4mm;align-items:center}.n svg{width:42mm;height:auto;display:block}.n .ch{display:grid;grid-template-columns:1fr 1fr;gap:.1em 5mm}.n p{margin:0 0 .2em}
.an{margin-top:auto;transform:rotate(180deg);border-top:1px dashed #999;font-size:7.6pt;line-height:1.9;color:#444;padding-top:1mm}.an>span{display:inline-block;margin-right:3.5mm}
.ft{position:absolute;bottom:3.5mm;right:13mm;font-size:7.5pt;color:#999}.katex{font-size:1.08em}.katex-mathml{display:none}`;
function pages(u){const P=u.print||{},r=rng(u.no*97+13);let n=0;const ans=[];
  const front=`<section class="pg"><div class="fit" data-min="8.4"><div class="hd"><span>単元${u.no}</span><b>${fmt(u.title)}</b><i>テキスト</i></div><p class="catch">${fmt(u.catch)}</p>
   ${P.fig&&P.fig.length?`<div class="figs">${P.fig.map(([t,s])=>`<div>${s}${fmt(t)}</div>`).join('')}</div>`:''}
   <div class="cols">${u.flow.filter(s=>!s.np).map(s=>`<div class="c"><h3>${fmt(s.h)}</h3>${(s.pp||(s.ex?s.p.slice(0,1):s.p)).map(p=>`<p>${fmt(p)}</p>`).join('')}${[].concat(s.ex||[]).map(x=>`<div class="ex"><div class="q">${fmt(x.q)}</div><ol>${x.steps.map(t=>`<li><span class="m">${fmt(t.m)}</span><small>${fmt(t.t)}</small></li>`).join('')}</ol></div>`).join('')}${s.point?`<div class="pt">${fmt(s.point)}</div>`:''}${s.exam?`<div class="xm">${fmt(s.exam)}</div>`:''}</div>`).join('')}</div></div><div class="ft">江原予備校　数学 単元${u.no}</div></section>`;
  const gs=(P.drill||[]).map((g,k)=>`<div class="g" style="flex:${Math.ceil(g.it.length/(g.one?1:2))*(g.h2||1)}"><h3><em>${k+1}</em>${fmt(g.h)}</h3>${g.fig?`<div class="figs">${g.fig}</div>`:''}<div class="it ${g.one?'one':''}">${g.it.map(([q,a])=>{n++;ans.push(`(${n}) ${fmt(a)}`);return `<div><span>(${n})　${fmt(q)}</span><u>答え</u></div>`}).join('')}</div></div>`).join('');
  const ns=u.quiz.filter(q=>q.t==='n').slice(0,P.n==null?2:P.n);
  const qs=ns.length?`<div class="g"><h3><em>${(P.drill||[]).length+1}</em>試験形式の問題です。正しいものを1つ選びなさい。</h3>${ns.map(q=>{n++;const o=q.c.map((t,j)=>({t,j}));if(!q.fixed)for(let k=3;k>0;k--){const x=Math.floor(r()*(k+1));[o[k],o[x]]=[o[x],o[k]]}ans.push(`(${n}) ${K[o.findIndex(v=>v.j===(q.a||0))]}`);
    return `<div class="n"><div><p>(${n})　${fmt(q.q).replace(/\n/g,'<br>')}</p><div class="ch">${o.map((v,j)=>`<span>${K[j]}　${fmt(v.t)}</span>`).join('')}</div></div>${q.fig||''}</div>`}).join('')}</div>`:'';
  return front+`<section class="pg"><div class="fit" data-min="8.5" style="font-size:11.5pt"><div class="hd"><span>単元${u.no}</span><b>${fmt(u.title)}</b><i>確認問題</i></div><div class="nm"><span>名前</span><span>／${n}問</span></div>${gs}${qs}<div class="an"><b>答え</b>　${ans.map(a=>`<span>${a}</span>`).join('')}</div></div><div class="ft">江原予備校　数学 単元${u.no}</div></section>`}
(async()=>{const {chromium}=require('playwright-core');const want=process.argv.slice(2).map(x=>x.toUpperCase());const us=U.filter(u=>!want.length||want.includes(u.id));
  const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});const p=await b.newPage();fs.mkdirSync(root+'/../pdf',{recursive:true});
  for(const u of us){const f=`/tmp/print_${u.id}.html`;fs.writeFileSync(f,`<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>数学 単元${u.no} ${u.short}</title><link rel="stylesheet" href="file://${root}/katex/katex.min.css"><style>${css}</style></head><body>${pages(u)}</body></html>`);
    await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
    const res=await p.evaluate(()=>[...document.querySelectorAll('.fit')].map(e=>{const c=e.querySelector('.cols');const over=()=>e.scrollHeight>e.clientHeight+1||(c&&c.scrollWidth>c.clientWidth+1);let z=parseFloat(getComputedStyle(e).fontSize)*.75;const min=+e.dataset.min;while(over()&&z>min){z-=.1;e.style.fontSize=z+'pt'}return z.toFixed(1)+(over()?' はみ出し！':'')}));
    await p.pdf({path:`${root}/../pdf/${u.id.toLowerCase()}-print.pdf`,preferCSSPageSize:true,printBackground:true});console.log(u.id,res.join(' / '))}
  await b.close()})();
