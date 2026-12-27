/* ================= 17 2次不等式 ================= */
Object.assign(TERMS,{
  "2次不等式": {r:"にじふとうしき", c:"語句", d:"$x^2-5x+4<0$ のように、2次式に不等号がついた式。あてはまる $x$ の範囲を答える。", tip:"放物線がx軸より上か、下かを見れば答えがわかる。"},
  "内側": {r:"うちがわ", c:"考え方", d:"放物線とx軸の2つの交点の「あいだ」。$x^2$ の係数がプラスのとき、$<0$ の答えは内側になる。", tip:"$<0$ → 内側 → $\\alpha<x<\\beta$", rel:["外側"]},
  "外側": {r:"そとがわ", c:"考え方", d:"2つの交点の「左どなり」と「右どなり」。$x^2$ の係数がプラスのとき、$>0$ の答えは外側になる。", tip:"$>0$ → 外側 → $x<\\alpha$ または $x>\\beta$", rel:["内側"]},
  "交点": {r:"こうてん", c:"語句", d:"グラフがx軸とぶつかる点。2次式を $=0$ とおいて解くと、そのx座標が出る。"}
});
UNITS.push({
  id:"M17", no:17, short:"2次不等式", title:"2次不等式", field:"二次関数", lv:3,
  catch:"「むずかしそう」に見えますが、やることは**グラフの上か下かを見るだけ**。「内側」か「外側」かを決めれば、答えが書けます。",
  flowSteps:["= 0 で交点を出す","< 0 なら内側","> 0 なら外側","答えを書く"],
  flow:[
    {h:"① グラフの「上」か「下」かを見る",
     p:["$x^2-5x+4<0$ のように、2次式に不等号がついた式を[[2次不等式]]といいます。",
        "$y=x^2-5x+4$ のグラフを思いうかべましょう。$y$ がマイナスになるのは、グラフがx軸より**下**にあるところ。$y$ がプラスになるのは、x軸より**上**にあるところです。",
        "境目は、グラフがx軸とぶつかる[[交点]]です。このグラフでは、$x=1$ と $x=4$ です。"],
     sim:"m17_walk",
     point:"$<0$ は、グラフがx軸より{{下}}のところ。$>0$ は、x軸より{{上}}のところ。"},
    {h:"② 「内側」と「外側」",
     p:["交点が $x=1$ と $x=4$ のとき、x軸より下になるのは、1と4のあいだ。これを[[内側]]とよびます。",
        "x軸より上になるのは、1より左と、4より右。これを[[外側]]とよびます。",
        "不等号に $=$ がついて $\\leqq$ や $\\geqq$ になったら、境目の数もふくめます。"],
     pp:["交点のあいだが[[内側]]、その左と右が[[外側]]です。$\\leqq$ や $\\geqq$ のときは、境目の数もふくめます。"],
     sim:"m17_inout",
     ex:{q:"$x^2-5x+4<0$ を解きなさい。",steps:[
       {m:"$(x-1)(x-4)=0$",t:"まず、イコール0とおいて因数分解します。かけて4、たしてマイナス5になる2つの数は、マイナス1とマイナス4です。"},
       {m:"$x=1,\\;4$",t:"交点は、$x=1$ と $x=4$ です。"},
       {m:"$<0$ → 内側",t:"小なり0なので、x軸より下。内側です。"},
       {m:"$1<x<4$",t:"答えは、$1<x<4$ です。"}]},
     point:"$<0$ なら内側で {{$\\alpha<x<\\beta$}}。$>0$ なら外側で {{$x<\\alpha$}} または {{$x>\\beta$}}。",
     exam:"外側の答えは、2つに分けて「または」でつなぎます。$4<x<1$ のように1つにまとめて書くのは、まちがいです。"},
    {h:"③ 解き方の3ステップ",
     p:["2次不等式は、いつも同じ3ステップで解けます。",
        "ステップ1、イコール0とおいて、交点を出す。ステップ2、内側か外側かを決める。ステップ3、答えを書く。"],
     pp:["① $=0$ とおいて交点を出す　② 内側か外側かを決める　③ 答えを書く"],
     sim:"m17_game",
     ex:{q:"$x^2-x-6\\geqq 0$ を解きなさい。",steps:[
       {m:"$(x+2)(x-3)=0$",t:"イコール0とおきます。かけてマイナス6、たしてマイナス1になる2つの数は、2とマイナス3です。"},
       {m:"$x=-2,\\;3$",t:"交点は、$x=-2$ と $x=3$。カッコの中の数と、符号が逆になることに注意しましょう。"},
       {m:"$\\geqq 0$ → 外側（$=$ つき）",t:"大なりイコール0なので、外側です。イコールがつくので、境目の数もふくみます。"},
       {m:"$x\\leqq -2$ または $x\\geqq 3$",t:"答えは、$x\\leqq -2$ または $x\\geqq 3$ です。"}]},
     point:"① $=0$ とおいて{{交点}}を出す。② {{内側か外側か}}を決める。③ 答えを書く。",
     exam:"$(x+2)=0$ の答えは $x=-2$。符号をそのまま $2$ としてしまうミスがとても多いです。"},
    {h:"④ $x^2$ の前がマイナスのとき",
     p:["$-x^2+2x+8>0$ のように、$x^2$ の前がマイナスのときは、グラフが上下さかさまになります。",
        "そこで、はじめに両辺に $-1$ をかけて、$x^2$ の前をプラスにします。このとき、**不等号の向きが逆**になります。",
        "プラスにしてしまえば、あとはいつもの「内側、外側」で考えられます。"],
     pp:["はじめに両辺に $-1$ をかけて、$x^2$ の前をプラスにします。"],
     sim:"m17_flip",
     ex:{q:"$-x^2+2x+8>0$ を解きなさい。",steps:[
       {m:"$x^2-2x-8<0$",t:"両辺に $-1$ をかけます。すべての符号が変わり、不等号の向きも逆になります。"},
       {m:"$(x+2)(x-4)=0$",t:"イコール0とおいて、因数分解します。"},
       {m:"$x=-2,\\;4$",t:"交点は、$x=-2$ と $x=4$ です。"},
       {m:"$-2<x<4$",t:"小なり0に変わったので、内側。答えは、$-2<x<4$ です。"}]},
     point:"$x^2$ の前がマイナスなら、両辺に $-1$ をかけて、不等号の向きを{{逆}}にする。",
     exam:"もとの不等号のまま「大なりだから外側」と答えるミスに注意。必ず $x^2$ の前をプラスにしてから決めます。"},
    {h:"⑤ 交点が分数になるとき",
     p:["$(2x+1)(x-3)>0$ のように、$x$ の前に数があるときは、カッコを1つずつイコール0にします。",
        "分数が出てきても、考え方は同じ。小さい方を左、大きい方を右にして、内側か外側かを決めます。"],
     pp:[],
     ex:{q:"$(2x+1)(x-3)>0$ を解きなさい。",steps:[
       {m:"$2x+1=0$ → $x=-\\dfrac{1}{2}$",t:"1つ目のカッコをイコール0とおきます。$2x=-1$ なので、$x=-\\dfrac{1}{2}$ です。"},
       {m:"$x-3=0$ → $x=3$",t:"2つ目のカッコもイコール0とおくと、$x=3$ です。"},
       {m:"$>0$ → 外側",t:"大なり0なので、外側です。"},
       {m:"$x<-\\dfrac{1}{2}$ または $x>3$",t:"答えは、$x<-\\dfrac{1}{2}$ または $x>3$ です。"}]},
     point:"カッコを1つずつ $=0$ とおいて、{{小さい順}}にならべる。"},
    {np:true, h:"⑥ よゆうがあれば：x軸に1点でふれるとき",
     p:["$(x-2)^2$ は2乗なので、マイナスにはなりません。グラフは、$x=2$ でx軸にちょうどふれるだけです。",
        "だから、$(x-2)^2\\geqq 0$ は、どんな $x$ でも成り立ちます。答えは「すべての実数」です。"],
     sim:"m17_touch",
     point:"$(x-2)^2\\geqq 0$ の答えは{{すべての実数}}。$(x-2)^2<0$ の答えは{{解なし}}。"}
  ],
  /* 高認これだけは */
  must:{
    points:["$=0$ とおいて因数分解し、[[交点]]を出す。",
      "$<0$ なら[[内側]]。答えは {{$\\alpha<x<\\beta$}}。",
      "$>0$ なら[[外側]]。答えは {{$x<\\alpha$}} または {{$x>\\beta$}}。",
      "$x^2$ の前がマイナスなら、先に両辺に $-1$ をかける。不等号の向きは{{逆}}になる。"],
    ex:{q:"$x^2-3x-10<0$ を解きなさい。",steps:[
      {m:"$(x+2)(x-5)=0$",t:"イコール0とおいて因数分解します。かけてマイナス10、たしてマイナス3になる2つの数は、2とマイナス5です。"},
      {m:"$x=-2,\\;5$",t:"交点は、$x=-2$ と $x=5$ です。"},
      {m:"$-2<x<5$",t:"小なり0なので、内側。答えは、$-2<x<5$ です。"}]},
    quiz:[
      {q:"$(x-3)(x-7)>0$ を解きなさい。",c:["$x<3$ または $x>7$","$3<x<7$","$x<-7$ または $x>-3$","$x>7$"],e:"交点は3と7。$>0$ なので外側。"},
      {q:"$x^2+4x-12\\leqq 0$ を解きなさい。",c:["$-6\\leqq x\\leqq 2$","$-2\\leqq x\\leqq 6$","$x\\leqq -6$ または $x\\geqq 2$","$-6<x<2$"],e:"$(x+6)(x-2)=0$ から $x=-6,2$。$\\leqq$ なので内側で、境目もふくむ。"}],
    rui:[
      {q:"2次不等式 $-x^2-x+6>0$ の解を、次のア〜エから1つ選びなさい。",c:["$-3<x<2$","$x<-3$ または $x>2$","$-2<x<3$","$x<-2$ または $x>3$"],steps:[
        {m:"$x^2+x-6<0$",t:"両辺に $-1$ をかけて、不等号の向きを逆にします。"},
        {m:"$(x+3)(x-2)=0$ → $x=-3,\\;2$",t:"$=0$ とおいて、交点を出します。"},
        {m:"$-3<x<2$",t:"$<0$ なので内側です。"}]},
      {q:"2次不等式 $(2x-1)(x+4)>0$ の解を、次のア〜エから1つ選びなさい。",c:["$x<-4$ または $x>\\dfrac{1}{2}$","$-4<x<\\dfrac{1}{2}$","$x<-\\dfrac{1}{2}$ または $x>4$","$x<-4$ または $x>2$"],steps:[
        {m:"$2x-1=0$ → $x=\\dfrac{1}{2}$",t:"カッコを1つずつ $=0$ とおきます。"},
        {m:"$x+4=0$ → $x=-4$",t:"交点は $-4$ と $\\dfrac{1}{2}$ です。"},
        {m:"$x<-4$ または $x>\\dfrac{1}{2}$",t:"$>0$ なので外側です。小さい方を左に書きます。"}]}]
  },
  /* 印刷用プリント：fig＝表の図、drill＝裏の確認問題（[問題, 答え]） */
  print:{fig:"M17",drill:[
    {h:"次の2次不等式を解きなさい。",it:[["$(x-1)(x-6)<0$","$1<x<6$"],["$(x+2)(x-5)>0$","$x<-2$ または $x>5$"],["$x^2-6x+8\\leqq 0$","$2\\leqq x\\leqq 4$"],["$x^2+2x-15>0$","$x<-5$ または $x>3$"],["$x^2-16<0$","$-4<x<4$"],["$x^2-3x\\geqq 0$","$x\\leqq 0$ または $x\\geqq 3$"]]},
    {h:"両辺に $-1$ をかけて、解きなさい。",it:[["$-x^2+6x-5>0$","$1<x<5$"],["$-x^2-x+12\\leqq 0$","$x\\leqq -4$ または $x\\geqq 3$"]]},
    {h:"次の2次不等式を解きなさい。（分数が出ます）",it:[["$(3x-1)(x-2)<0$","$\\dfrac{1}{3}<x<2$"],["$2x^2+3x-2\\geqq 0$","$x\\leqq -2$ または $x\\geqq \\dfrac{1}{2}$"]]}
  ]},
  quiz:[
    {s:0,q:"$y=x^2-5x+4$ のグラフで、$x^2-5x+4<0$ にあたるのはどの部分か。",c:["グラフがx軸より下にある部分","グラフがx軸より上にある部分","グラフがy軸より右にある部分","グラフがy軸より左にある部分"],e:"$<0$ は $y$ がマイナス、つまりx軸より下。"},
    {s:0,q:"$y=(x-1)(x-4)$ のグラフとx軸の交点の $x$ 座標はどれか。",c:["$x=1,\\;4$","$x=-1,\\;-4$","$x=1,\\;-4$","$x=-1,\\;4$"],e:"$x-1=0$ から $x=1$、$x-4=0$ から $x=4$。"},
    {s:0,q:"$x=2$ のとき、$x^2-5x+4$ の値はどれか。",c:["$-2$","$2$","$0$","$18$"],e:"$4-10+4=-2$。マイナスなので、$x=2$ は $x^2-5x+4<0$ にあてはまる。"},
    {s:1,q:"$(x-2)(x-5)<0$ を解きなさい。",c:["$2<x<5$","$x<2$ または $x>5$","$-5<x<-2$","$x<5$"],e:"交点は2と5。$<0$ なので内側。"},
    {s:1,q:"$(x-2)(x-5)>0$ を解きなさい。",c:["$x<2$ または $x>5$","$2<x<5$","$x>5$","$x<-5$ または $x>-2$"],e:"交点は2と5。$>0$ なので外側。"},
    {s:1,q:"$(x+1)(x-3)\\leqq 0$ を解きなさい。",c:["$-1\\leqq x\\leqq 3$","$-1<x<3$","$x\\leqq -1$ または $x\\geqq 3$","$-3\\leqq x\\leqq 1$"],e:"交点は $-1$ と $3$。$\\leqq$ なので内側で、境目もふくむ。"},
    {s:2,q:"$x^2-7x+10<0$ を解きなさい。",c:["$2<x<5$","$x<2$ または $x>5$","$-5<x<-2$","$1<x<10$"],e:"$(x-2)(x-5)=0$ から $x=2,5$。$<0$ なので内側。"},
    {s:2,q:"$x^2+x-12>0$ を解きなさい。",c:["$x<-4$ または $x>3$","$x<-3$ または $x>4$","$-4<x<3$","$-3<x<4$"],e:"$(x+4)(x-3)=0$ から $x=-4,3$。$>0$ なので外側。"},
    {s:2,q:"$x^2-9\\geqq 0$ を解きなさい。",c:["$x\\leqq -3$ または $x\\geqq 3$","$-3\\leqq x\\leqq 3$","$x\\geqq 3$","$x\\leqq -9$ または $x\\geqq 9$"],e:"$(x+3)(x-3)=0$ から $x=-3,3$。$\\geqq$ なので外側で、境目もふくむ。"},
    {s:2,q:"$x^2+4x<0$ を解きなさい。",c:["$-4<x<0$","$x<-4$ または $x>0$","$0<x<4$","$x<-4$"],e:"$x(x+4)=0$ から $x=0,-4$。$<0$ なので内側。"},
    {s:3,q:"$-x^2+3x+4>0$ の両辺に $-1$ をかけた式はどれか。",c:["$x^2-3x-4<0$","$x^2-3x-4>0$","$x^2+3x+4<0$","$-x^2-3x-4<0$"],e:"すべての符号を変えて、不等号の向きも逆にする。"},
    {s:3,q:"$-x^2+3x+4>0$ を解きなさい。",c:["$-1<x<4$","$x<-1$ または $x>4$","$-4<x<1$","$x<-4$ または $x>1$"],e:"$x^2-3x-4<0$ になおして $(x+1)(x-4)=0$。$<0$ なので内側。"},
    {s:4,q:"$(3x-2)(x+1)<0$ を解きなさい。",c:["$-1<x<\\dfrac{2}{3}$","$x<-1$ または $x>\\dfrac{2}{3}$","$-\\dfrac{2}{3}<x<1$","$-1<x<\\dfrac{3}{2}$"],e:"$3x-2=0$ から $x=\\dfrac{2}{3}$、$x+1=0$ から $x=-1$。内側。"},
    {s:4,q:"$2x^2-5x-3\\geqq 0$ を解きなさい。",c:["$x\\leqq -\\dfrac{1}{2}$ または $x\\geqq 3$","$-\\dfrac{1}{2}\\leqq x\\leqq 3$","$x\\leqq -3$ または $x\\geqq \\dfrac{1}{2}$","$x\\leqq \\dfrac{1}{2}$ または $x\\geqq 3$"],e:"たすき掛けで $(2x+1)(x-3)=0$。$x=-\\dfrac{1}{2},3$ の外側で、境目もふくむ。"},
    {s:5,q:"$(x-5)^2\\geqq 0$ の答えはどれか。",c:["すべての実数","$x=5$","解なし","$x\\geqq 5$"],e:"2乗した数は、いつも0以上。"},
    {t:"n",q:"次の図は $y=x^2-2x-3$ のグラフである。$x^2-2x-3\\leqq 0$ を満たす $x$ の範囲として正しいものを選びなさい。",fig:"PARA17",c:["$-1\\leqq x\\leqq 3$","$x\\leqq -1$ または $x\\geqq 3$","$-3\\leqq x\\leqq 1$","$-1<x<3$"],e:"グラフがx軸より下（x軸上もふくむ）になるのは、$-1$ から $3$ まで。"},
    {t:"n",q:"2次不等式 $x^2-2x-15>0$ の解は、$x<$ ア または $x>$ イ である。アとイの組み合わせとして正しいものを選びなさい。",c:["ア：$-3$　イ：$5$","ア：$-5$　イ：$3$","ア：$3$　イ：$5$","ア：$-15$　イ：$1$"],e:"$(x+3)(x-5)=0$ から $x=-3,5$。小さい方が左のア。"},
    {t:"n",q:"2次不等式 $-x^2-2x+8\\geqq 0$ を満たす整数 $x$ は、全部で何個あるか。",c:["7個","5個","6個","8個"],e:"$x^2+2x-8\\leqq 0$、$(x+4)(x-2)=0$ から $-4\\leqq x\\leqq 2$。$-4$ から $2$ までの整数は7個。"}
  ]
});
(()=>{const g=GR.make({x:[-3,5],y:[-5,5],w:320,h:220}),f=x=>x*x-2*x-3;
  UNITS[UNITS.length-1].quiz.find(q=>q.fig==="PARA17").fig=GR.svg(g,g.axes(false)+g.curve(f)+g.dot(-1,0,"#c8372d",0,4)+g.dot(3,0,"#c8372d",0,4)+g.txt(-1,0,"−1",{dx:-12,dy:18})+g.txt(3,0,"3",{dx:10,dy:18}),"y=x²−2x−3 のグラフ。x軸とは−1と3で交わる")})();

UNITS[UNITS.length-1].print.fig=(()=>{const mk=(inn)=>{const g=GR.make({x:[-1,6],y:[-3,4.2],w:300,h:170}),f=x=>(x-1)*(x-4),c=inn?"#2f6fd6":"#d6273a",R=(a,b)=>`<rect x="${g.X(a)}" width="${g.X(b)-g.X(a)}" y="0" height="170" fill="${c}" opacity=".14"/><line x1="${g.X(a)}" x2="${g.X(b)}" y1="${g.Y(0)}" y2="${g.Y(0)}" stroke="${c}" stroke-width="6"/>`;
  return GR.svg(g,(inn?R(1,4):R(-1,1)+R(4,6))+`<line x1="0" x2="300" y1="${g.Y(0)}" y2="${g.Y(0)}" stroke="#333" stroke-width="1.4"/>`+g.curve(f)+g.dot(1,0,c,1,5)+g.dot(4,0,c,1,5)+g.txt(1,0,"α",{dx:-13,dy:19,s:17})+g.txt(4,0,"β",{dx:13,dy:19,s:17})+(inn?g.txt(2.5,1.4,"内側",{c,s:20}):g.txt(-.1,-1.6,"外側",{c,s:18})+g.txt(5.1,-1.6,"外側",{c,s:18})),inn?"内側":"外側")};
  return [["$<0$ → 内側　$\\alpha<x<\\beta$",mk(true)],["$>0$ → 外側　$x<\\alpha$ または $x>\\beta$",mk(false)]]})();
/* --- さわれる図 --- */
SIMS.m17_walk = {
  title:"点を動かして、上か下かをたしかめよう",
  html:`<svg viewBox="0 0 340 240" role="img" aria-label="y=x²−5x+4 のグラフの上を動く点"><g class="g"></g></svg>
  <div class="simctl"><input type="range" min="-0.5" max="5.5" step="0.1" value="2.5" aria-label="xの値" style="width:86%"></div><p class="simmsg"></p>`,
  init(el){const r=SV.q(el,"input"),g=GR.make({x:[-1,6],y:[-3.2,5]}),f=x=>x*x-5*x+4;
    const draw=()=>{const x=+r.value,y=+f(x).toFixed(2),z=Math.abs(y)<1e-9,c=z?"#b07a12":y<0?"#2f6fd6":"#d6273a";
      SV.q(el,".g").innerHTML=g.axes()+g.curve(f,"#d6273a",4,-1,1)+g.curve(f,"#2f6fd6",4,1,4)+g.curve(f,"#d6273a",4,4,6)+
        `<line x1="${g.X(x)}" x2="${g.X(x)}" y1="${g.Y(0)}" y2="${g.Y(y)}" stroke="${c}" stroke-width="3" stroke-dasharray="5 4"/>`+g.dot(1,0,"#b07a12",0,5)+g.dot(4,0,"#b07a12",0,5)+g.txt(1,0,"1",{dx:-9,dy:17})+g.txt(4,0,"4",{dx:10,dy:17})+g.dot(x,y,c,0,8);
      SV.msg(el,`x ＝ <b>${x.toFixed(1).replace("-","−")}</b> のとき y ＝ <b style="color:${c}">${String(y).replace("-","−")}</b><br>`+(z?"ちょうど0。ここが<b>境目（交点）</b>！":y<0?"x軸より<b>下</b> → <b>＜ 0</b> にあてはまる":"x軸より<b>上</b> → <b>＞ 0</b> にあてはまる"))};
    r.addEventListener("input",draw);draw()}
};
SIMS.m17_inout = {
  title:"不等号を変えると、答えはどう変わる？",
  html:`<svg viewBox="0 0 340 220" role="img" aria-label="内側と外側の図"><g class="g"></g></svg>
  <div class="simctl"><button data-s="<">＜ 0</button><button data-s=">">＞ 0</button><button data-s="\\leqq">≦ 0</button><button data-s="\\geqq">≧ 0</button></div>
  <div class="simctl"><label class="sl">左の交点<input class="a" type="range" min="-3" max="1" value="1"></label><label class="sl">右の交点<input class="b" type="range" min="2" max="5" value="4"></label></div><p class="simmsg"></p>`,
  init(el){const A=SV.q(el,".a"),B=SV.q(el,".b");let s="<";
    const draw=()=>{const a=+A.value,b=+B.value,inn=s==="<"||s==="\\leqq",eq=s.length>1,m=(a+b)/2,k=3/Math.pow((b-a)/2,2),f=x=>k*(x-a)*(x-b),g=GR.make({x:[-5,7],y:[-4,5],h:220}),c=inn?"#2f6fd6":"#d6273a";
      const seg=(p,q)=>`<rect x="${g.X(p)}" width="${g.X(q)-g.X(p)}" y="0" height="220" fill="${c}" opacity=".13"/>`+`<line x1="${g.X(p)}" x2="${g.X(q)}" y1="${g.Y(0)}" y2="${g.Y(0)}" stroke="${c}" stroke-width="7"/>`;
      SV.q(el,".g").innerHTML=(inn?seg(a,b):seg(-5,a)+seg(b,7))+g.axes(false)+g.curve(f)+g.dot(a,0,c,!eq)+g.dot(b,0,c,!eq)+g.txt(a,0,String(a).replace("-","−"),{dx:-12,dy:22,s:16})+g.txt(b,0,String(b).replace("-","−"),{dx:12,dy:22,s:16})+(inn?g.txt(m,2.4,"内側",{c,s:20}):g.txt((a-5)/2,-2.4,"外側",{c,s:18})+g.txt((b+7)/2,-2.4,"外側",{c,s:18}));
      const lt=eq?"\\leqq":"<",gt=eq?"\\geqq":">",p=v=>v===0?"x":`(x${v>0?"-"+v:"+"+-v})`;
      SV.msg(el,SV.kx(`${p(a)}${p(b)}${s}0`)+"<br>答え："+(inn?SV.kx(`${a}${lt}x${lt}${b}`):SV.kx(`x${lt}${a}`)+" または "+SV.kx(`x${gt}${b}`))+`<br><small>${eq?"● は境目をふくむ":"○ は境目をふくまない"}</small>`);
      SV.qa(el,"[data-s]").forEach(x=>x.classList.toggle("on",x.dataset.s===s))};
    el.addEventListener("click",e=>{const x=e.target.closest("[data-s]");if(x){s=x.dataset.s;draw()}});A.addEventListener("input",draw);B.addEventListener("input",draw);draw()}
};
SIMS.m17_game = {
  title:"内側？ 外側？ 早押しゲーム",
  html:`<div class="gq" style="text-align:center;font-size:23px;font-weight:900;padding:12px 0;min-height:64px"></div><div class="simctl"><button data-g="1">⬇ 内側</button><button data-g="0">⬆ 外側</button></div><p class="simmsg"></p>`,
  init(el){let n=0,run=0,cur;const R=a=>a[Math.floor(Math.random()*a.length)];
    const next=()=>{const a=R([-5,-4,-3,-2,-1]),b=R([1,2,3,4,5]),s=R(["<",">","\\leqq","\\geqq"]),B=b+a,C=a*b;cur={a,b,s,inn:s==="<"||s==="\\leqq"};
      const lin=B===0?"":(B>0?"-":"+")+(Math.abs(B)===1?"":Math.abs(B))+"x";SV.q(el,".gq").innerHTML=SV.kx(`x^2${lin}${C}${s}0`)};
    el.addEventListener("click",e=>{const x=e.target.closest("[data-g]");if(!x)return;const ok=(x.dataset.g==="1")===cur.inn,q=cur,eq=q.s.length>1,lt=eq?"\\leqq":"<",gt=eq?"\\geqq":">";n++;run=ok?run+1:0;
      const ans=q.inn?SV.kx(`${q.a}${lt}x${lt}${q.b}`):SV.kx(`x${lt}${q.a}`)+" または "+SV.kx(`x${gt}${q.b}`);const shown=SV.q(el,".gq").innerHTML;
      next();SV.msg(el,`${ok?"⭕ 正解！":"✖ ざんねん。"} さっきの ${shown} は<b>${q.inn?"内側":"外側"}</b>。<br>答え：${ans}${run>=3?`<br>🎉 ${run}問れんぞく正解！`:""}`)});
    next();SV.msg(el,"交点は出さなくてOK。不等号だけを見て、すぐ答えよう！")}
};
SIMS.m17_flip = {
  title:"−1 をかけて、ひっくり返そう",
  html:`<div class="gq" style="text-align:center;font-size:22px;font-weight:900;padding:6px 0"></div><svg viewBox="0 0 340 220" role="img" aria-label="放物線が上下にひっくり返る図"><g class="g"></g></svg><div class="simctl"><button data-f="1">🔄 両辺に −1 をかける</button></div><p class="simmsg"></p>`,
  init(el){let t=-1,on=false,raf;const g=GR.make({x:[-5,7],y:[-10,10],h:220});
    const draw=()=>{const f=x=>t*(x+2)*(x-4);SV.q(el,".g").innerHTML=`<rect x="${g.X(-2)}" width="${g.X(4)-g.X(-2)}" y="0" height="220" fill="#2f6fd6" opacity=".13"/>`+g.axes(false)+g.curve(f)+`<path d="${g.path(f,-2,4)}" fill="none" stroke="#2f6fd6" stroke-width="5"/>`+g.dot(-2,0,"#2f6fd6",1)+g.dot(4,0,"#2f6fd6",1)+g.txt(-2,0,"−2",{dx:-16,dy:on?-10:20,s:16})+g.txt(4,0,"4",{dx:14,dy:on?-10:20,s:16})};
    const text=()=>{SV.q(el,".gq").innerHTML=SV.kx(on?"x^2-2x-8<0":"-x^2+2x+8>0");SV.q(el,"button").textContent=on?"↩ もとにもどす":"🔄 両辺に −1 をかける";
      SV.msg(el,on?"符号が全部変わり、不等号の向きも<b>逆</b>に。<br>グラフは「下」の部分、つまり<b>内側</b>。":"グラフの「上」の部分は、−2 と 4 のあいだ。<br>ボタンで、いつもの形にしてみよう。")};
    el.addEventListener("click",e=>{if(!e.target.closest("[data-f]"))return;on=!on;text();const to=on?1:-1;cancelAnimationFrame(raf);if(SV.reduce()){t=to;draw();return}
      const from=t,t0=performance.now();const step=n=>{const p=Math.min(1,(n-t0)/500);t=from+(to-from)*p;draw();if(p<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)});
    draw();text()}
};
SIMS.m17_touch = {
  title:"4つの不等号で、答えをくらべよう",
  html:`<svg viewBox="0 0 340 200" role="img" aria-label="x軸に1点でふれる放物線"><g class="g"></g></svg><div class="simctl"><button data-s="\\geqq">≧ 0</button><button data-s=">">＞ 0</button><button data-s="\\leqq">≦ 0</button><button data-s="<">＜ 0</button></div><p class="simmsg"></p>`,
  init(el){const g=GR.make({x:[-2,6],y:[-1.5,5],h:200}),f=x=>(x-2)*(x-2);
    const T={"\\geqq":["すべての実数","x軸より上も、ふれている点もOK。全部あてはまる。"],">":["2以外のすべての実数","ふれている x＝2 のところだけ、0なのであてはまらない。"],"\\leqq":["x＝2","下にはならないが、x＝2 のときだけ、ちょうど0。"],"<":["解なし","グラフがx軸より下になるところは、どこにもない。"]};
    const draw=s=>{const all=s==="\\geqq"||s===">",pt=s==="\\geqq"||s==="\\leqq";SV.q(el,".g").innerHTML=g.axes(false)+(all?`<line x1="0" x2="340" y1="${g.Y(0)}" y2="${g.Y(0)}" stroke="#d6273a" stroke-width="7"/>`:"")+g.curve(f)+g.dot(2,0,"#d6273a",!pt)+g.txt(2,0,"2",{dy:24,s:16});
      SV.msg(el,SV.kx(`(x-2)^2${s}0`)+` の答え：<b>${T[s][0]}</b><br>${T[s][1]}`);SV.qa(el,"[data-s]").forEach(x=>x.classList.toggle("on",x.dataset.s===s))};
    el.addEventListener("click",e=>{const x=e.target.closest("[data-s]");if(x)draw(x.dataset.s)});draw("\\geqq")}
};
