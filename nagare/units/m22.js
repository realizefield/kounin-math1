/* ================= 22 相互関係 ================= */
Object.assign(TERMS,{
  "相互関係":{r:"そうごかんけい",c:"語句",d:"$\\sin$・$\\cos$・$\\tan$ のあいだに成り立つ関係式のこと。1つの値から、ほかの値を求められる。"}
});
UNITS.push({
  id:"M22",no:22,short:"相互関係",title:"三角比の相互関係",field:"三角比",lv:3,
  catch:"1つの三角比がわかれば、残りの2つも出せます。使う式は**たった2つ**。図をかいて三平方の定理で出す方法も使えます。",
  flowSteps:["わかっている値を見る","2乗の式に入れる","符号を決める","わり算でtan"],
  flow:[
    {h:"① 2つの式",
     p:["三角比の[[相互関係]]の式は2つだけ覚えます。1つ目は「サインの2乗とコサインの2乗をたすと1」。",
        "2つ目は「タンジェントはサイン÷コサイン」です。"],
     sim:"m22_bar",
     point:"{{$\\sin^2\\theta+\\cos^2\\theta=1$}}、{{$\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}$}}。",
     exam:"$\\sin^2\\theta$ は、$\\sin\\theta$ の値を2乗するという意味です。角度を2乗するのではありません。"},
    {h:"② サインからコサインを出す",
     p:["サインの値を2乗して、1からひきます。すると、コサインの2乗が出ます。",
        "さいごにルートをとって、2乗をはずします。鋭角（90度より小さい角）なら、答えはプラスです。"],
     sim:"m22_step",
     ex:EXM("$\\theta$ が鋭角で $\\sin\\theta=\\dfrac{3}{5}$ のとき、$\\cos\\theta$ の値を求めなさい。",[
       ["$\\left(\\dfrac{3}{5}\\right)^2+\\cos^2\\theta=1$","2乗の式に、サインの値を入れます。"],
       ["$\\cos^2\\theta=1-\\dfrac{9}{25}=\\dfrac{16}{25}$","1から25ぶんの9をひいて、25ぶんの16です。"],
       ["$\\cos\\theta=\\dfrac{4}{5}$","2乗をはずします。鋭角なのでプラスで、答えは5ぶんの4です。"]]),
     point:"$\\cos^2\\theta=${{$1-\\sin^2\\theta$}} → ルートをとる。"},
    {h:"③ タンジェントを出す",
     p:["サインとコサインがわかったら、タンジェントはわり算です。",
        "分母が同じ分数どうしなら、分子どうしのわり算になるので、すぐに出ます。"],
     ex:EXM("$\\sin\\theta=\\dfrac{3}{5}$、$\\cos\\theta=\\dfrac{4}{5}$ のとき、$\\tan\\theta$ の値を求めなさい。",[
       ["$\\tan\\theta=\\dfrac{3}{5}\\div\\dfrac{4}{5}$","サインわるコサインです。"],
       ["$\\dfrac{3}{5}\\times\\dfrac{5}{4}$","わり算は、ひっくり返してかけます。"],
       ["$\\dfrac{3}{4}$","5が約分で消えて、答えは4ぶんの3です。"]]),
     point:"分母が同じなら、$\\tan\\theta=${{サインの分子÷コサインの分子}}。"},
    {h:"④ 鈍角のとき",
     p:["問題に「$\\theta$ は鈍角」や「$90^\\circ<\\theta<180^\\circ$」と書いてあったら、コサインはマイナスを選びます。",
        "計算のしかたは同じ。さいごの符号だけがちがいます。"],
     ex:EXM("$\\theta$ が鈍角で $\\sin\\theta=\\dfrac{12}{13}$ のとき、$\\cos\\theta$ と $\\tan\\theta$ の値を求めなさい。",[
       ["$\\cos^2\\theta=1-\\dfrac{144}{169}=\\dfrac{25}{169}$","1から、サインの2乗をひきます。"],
       ["$\\cos\\theta=-\\dfrac{5}{13}$","鈍角なので、コサインはマイナスです。"],
       ["$\\tan\\theta=-\\dfrac{12}{5}$","サインわるコサイン。プラスわるマイナスなので、マイナスです。"]]),
     point:"鈍角なら、$\\cos$ と $\\tan$ は{{マイナス}}。",
     exam:"「鋭角」か「鈍角」かの言葉に、必ず印をつけてから解きはじめましょう。"},
    {h:"⑤ 図をかいて求める方法",
     p:["鋭角なら、直角三角形をかく方法もあります。$\\cos\\theta=\\dfrac{2}{3}$ なら、斜辺3、底辺2の三角形をかきます。",
        "残りの辺を三平方の定理で出せば、ほかの三角比がすぐに読めます。"],
     sim:"m22_tri",
     ex:EXM("$\\theta$ が鋭角で $\\cos\\theta=\\dfrac{2}{3}$ のとき、$\\sin\\theta$ と $\\tan\\theta$ の値を求めなさい。",[
       ["斜辺3、底辺2の三角形をかく","コサインは斜辺ぶんの底辺なので、斜辺が3、底辺が2です。"],
       ["対辺 $=\\sqrt{3^2-2^2}=\\sqrt{5}$","三平方の定理で、残りの辺を出します。"],
       ["$\\sin\\theta=\\dfrac{\\sqrt{5}}{3}$、$\\tan\\theta=\\dfrac{\\sqrt{5}}{2}$","図を読んで、これが答えです。"]]),
     point:"分母を{{斜辺}}、分子を辺にした直角三角形をかく。鈍角なら、さいごに{{符号}}をつける。"}
  ],
  must:{
    points:["{{$\\sin^2\\theta+\\cos^2\\theta=1$}}。",
      "{{$\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}$}}。",
      "鋭角なら、すべて{{プラス}}。",
      "鈍角なら、$\\cos$ と $\\tan$ は{{マイナス}}。"],
    ex:EXM("$\\theta$ が鋭角で $\\cos\\theta=\\dfrac{1}{3}$ のとき、$\\sin\\theta$ と $\\tan\\theta$ の値を求めなさい。",[
      ["$\\sin^2\\theta=1-\\dfrac{1}{9}=\\dfrac{8}{9}$","1から、コサインの2乗をひきます。"],
      ["$\\sin\\theta=\\dfrac{2\\sqrt{2}}{3}$","ルート8は2ルート2。鋭角なのでプラスです。"],
      ["$\\tan\\theta=2\\sqrt{2}$","サインわるコサイン。分母の3が消えて、これが答えです。"]]),
    quiz:[QZ(null,"$\\theta$ が鋭角で $\\sin\\theta=\\dfrac{4}{5}$ のとき、$\\cos\\theta$ の値はどれか。",["$\\dfrac{3}{5}$","$\\dfrac{1}{5}$","$\\dfrac{9}{25}$","$-\\dfrac{3}{5}$"],"$1-\\dfrac{16}{25}=\\dfrac{9}{25}$。"),
      QZ(null,"$\\sin\\theta=\\dfrac{2}{\\sqrt{5}}$、$\\cos\\theta=\\dfrac{1}{\\sqrt{5}}$ のとき、$\\tan\\theta$ の値はどれか。",["$2$","$\\dfrac{1}{2}$","$\\dfrac{2}{5}$","$\\sqrt{5}$"],"分母が同じなので、$2\\div 1=2$。")],
    rui:[RUI("$90^\\circ<\\theta<180^\\circ$ で $\\sin\\theta=\\dfrac{1}{4}$ のとき、$\\cos\\theta$ の値を、次のア〜エから1つ選びなさい。",["$-\\dfrac{\\sqrt{15}}{4}$","$\\dfrac{\\sqrt{15}}{4}$","$-\\dfrac{3}{4}$","$\\dfrac{3}{4}$"],[
        ["$\\cos^2\\theta=1-\\dfrac{1}{16}=\\dfrac{15}{16}$","1から、サインの2乗をひきます。"],["鈍角なのでマイナス","90度と180度の間の角です。"],["$-\\dfrac{\\sqrt{15}}{4}$","ルート16は4です。"]]),
      RUI("$\\theta$ が鋭角で $\\cos\\theta=\\dfrac{5}{13}$ のとき、$\\tan\\theta$ の値を、次のア〜エから1つ選びなさい。",["$\\dfrac{12}{5}$","$\\dfrac{5}{12}$","$\\dfrac{12}{13}$","$\\dfrac{13}{5}$"],[
        ["斜辺13、底辺5 → 対辺12","$169-25=144$、$\\sqrt{144}=12$ です。"],["$\\tan\\theta=\\dfrac{12}{5}$","底辺ぶんの対辺です。"]])]
  },
  print:{fig:[["$\\cos\\theta=\\dfrac{2}{3}$ なら、この図",RT(2,2.236,{aA:"θ",c:"3",a:"√5",b:"2",names:false,h:170,m:28})],["鋭角と鈍角の符号",`<svg viewBox="0 0 320 150" width="320" font-size="17" text-anchor="middle" fill="#222"><g fill="none" stroke="#999"><rect x="10" y="10" width="300" height="130"/><path d="M10 52H310M10 96H310M100 10V140M170 10V140M240 10V140"/></g><g font-weight="900"><text x="135" y="37">sin</text><text x="205" y="37">cos</text><text x="275" y="37">tan</text><text x="55" y="80">鋭角</text><text x="55" y="124">鈍角</text><text x="135" y="80">＋</text><text x="205" y="80">＋</text><text x="275" y="80">＋</text><text x="135" y="124">＋</text><g fill="#d6273a"><text x="205" y="124">−</text><text x="275" y="124">−</text></g></g></svg>`]],
    drill:[
    {h:"$\\theta$ は鋭角とする。次の値を求めなさい。",it:[["$\\sin\\theta=\\dfrac{5}{13}$ のときの $\\cos\\theta$","$\\dfrac{12}{13}$"],["$\\cos\\theta=\\dfrac{3}{5}$ のときの $\\sin\\theta$","$\\dfrac{4}{5}$"],["$\\cos\\theta=\\dfrac{3}{5}$ のときの $\\tan\\theta$","$\\dfrac{4}{3}$"],["$\\sin\\theta=\\dfrac{2}{3}$ のときの $\\cos\\theta$","$\\dfrac{\\sqrt{5}}{3}$"]]},
    {h:"$\\theta$ は鈍角とする。次の値を求めなさい。",it:[["$\\sin\\theta=\\dfrac{4}{5}$ のときの $\\cos\\theta$","$-\\dfrac{3}{5}$"],["$\\sin\\theta=\\dfrac{4}{5}$ のときの $\\tan\\theta$","$-\\dfrac{4}{3}$"],["$\\cos\\theta=-\\dfrac{12}{13}$ のときの $\\sin\\theta$","$\\dfrac{5}{13}$"],["$\\sin\\theta=\\dfrac{1}{3}$ のときの $\\cos\\theta$","$-\\dfrac{2\\sqrt{2}}{3}$"]]}],
    ren:[
    {h:"$\\theta$ は鋭角とする。次の値を求めなさい。",it:[["$\\sin\\theta=\\dfrac{8}{17}$ のときの $\\cos\\theta$","$\\dfrac{15}{17}$","$1-\\dfrac{64}{289}=\\dfrac{225}{289}$"],["$\\cos\\theta=\\dfrac{4}{5}$ のときの $\\tan\\theta$","$\\dfrac{3}{4}$","$\\sin\\theta=\\dfrac{3}{5}$"],["$\\cos\\theta=\\dfrac{1}{2}$ のときの $\\sin\\theta$","$\\dfrac{\\sqrt{3}}{2}$","$1-\\dfrac{1}{4}=\\dfrac{3}{4}$（$\\theta=60^\\circ$）"],["$\\sin\\theta=\\dfrac{3}{4}$ のときの $\\cos\\theta$","$\\dfrac{\\sqrt{7}}{4}$","$1-\\dfrac{9}{16}=\\dfrac{7}{16}$"],["$\\cos\\theta=\\dfrac{3}{4}$ のときの $\\tan\\theta$","$\\dfrac{\\sqrt{7}}{3}$","斜辺4、底辺3、対辺 $\\sqrt{7}$。"],["$\\tan\\theta=2$ のときの $\\cos\\theta$","$\\dfrac{1}{\\sqrt{5}}$","底辺1、対辺2、斜辺 $\\sqrt{5}$。"]]},
    {h:"$\\theta$ は鈍角とする。次の値を求めなさい。",it:[["$\\sin\\theta=\\dfrac{3}{5}$ のときの $\\cos\\theta$","$-\\dfrac{4}{5}$","鈍角なのでマイナス。"],["$\\sin\\theta=\\dfrac{3}{5}$ のときの $\\tan\\theta$","$-\\dfrac{3}{4}$","プラス÷マイナス。"],["$\\cos\\theta=-\\dfrac{1}{3}$ のときの $\\sin\\theta$","$\\dfrac{2\\sqrt{2}}{3}$","サインは鈍角でもプラス。"],["$\\sin\\theta=\\dfrac{2}{3}$ のときの $\\tan\\theta$","$-\\dfrac{2}{\\sqrt{5}}$","$\\cos\\theta=-\\dfrac{\\sqrt{5}}{3}$"]]},
    {h:"次の式の値を求めなさい。",it:[["$\\sin^2 25^\\circ+\\cos^2 25^\\circ$","$1$","角度が同じなら、いつも1。"],["$\\sin^2 40^\\circ+\\sin^2 50^\\circ$","$1$","$\\sin 50^\\circ=\\cos 40^\\circ$ だから。"]]}]
  },
  quiz:[
    QZ(0,"$\\sin^2\\theta+\\cos^2\\theta$ の値はどれか。",["$1$","$0$","$2$","$\\tan\\theta$"],"どんな角度でも、いつも1。"),
    QZ(0,"$\\sin\\theta\\div\\cos\\theta$ と等しいものはどれか。",["$\\tan\\theta$","$1$","$\\sin^2\\theta$","$\\dfrac{1}{\\tan\\theta}$"],"タンジェントはサイン÷コサイン。"),
    QZ(1,"$\\theta$ が鋭角で $\\sin\\theta=\\dfrac{12}{13}$ のとき、$\\cos\\theta$ の値はどれか。",["$\\dfrac{5}{13}$","$\\dfrac{1}{13}$","$\\dfrac{25}{169}$","$\\dfrac{12}{5}$"],"$1-\\dfrac{144}{169}=\\dfrac{25}{169}$。"),
    QZ(1,"$\\theta$ が鋭角で $\\cos\\theta=\\dfrac{\\sqrt{3}}{2}$ のとき、$\\sin\\theta$ の値はどれか。",["$\\dfrac{1}{2}$","$\\dfrac{1}{4}$","$\\dfrac{\\sqrt{3}}{2}$","$\\dfrac{1}{\\sqrt{3}}$"],"$1-\\dfrac{3}{4}=\\dfrac{1}{4}$。"),
    QZ(2,"$\\sin\\theta=\\dfrac{5}{13}$、$\\cos\\theta=\\dfrac{12}{13}$ のとき、$\\tan\\theta$ の値はどれか。",["$\\dfrac{5}{12}$","$\\dfrac{12}{5}$","$\\dfrac{60}{169}$","$\\dfrac{17}{13}$"],"分母が同じなので、$5\\div 12$。"),
    QZ(2,"$\\sin\\theta=\\dfrac{1}{3}$、$\\cos\\theta=\\dfrac{2\\sqrt{2}}{3}$ のとき、$\\tan\\theta$ の値はどれか。",["$\\dfrac{1}{2\\sqrt{2}}$","$2\\sqrt{2}$","$\\dfrac{2\\sqrt{2}}{9}$","$\\dfrac{1}{3}$"],"$1\\div 2\\sqrt{2}$。"),
    QZ(3,"$\\theta$ が鈍角で $\\sin\\theta=\\dfrac{5}{13}$ のとき、$\\cos\\theta$ の値はどれか。",["$-\\dfrac{12}{13}$","$\\dfrac{12}{13}$","$-\\dfrac{5}{13}$","$-\\dfrac{8}{13}$"],"鈍角のコサインはマイナス。"),
    QZ(3,"$\\theta$ が鈍角で $\\cos\\theta=-\\dfrac{3}{5}$ のとき、$\\sin\\theta$ の値はどれか。",["$\\dfrac{4}{5}$","$-\\dfrac{4}{5}$","$\\dfrac{2}{5}$","$-\\dfrac{2}{5}$"],"サインは鈍角でもプラス。"),
    QZ(4,"$\\theta$ が鋭角で $\\cos\\theta=\\dfrac{1}{4}$ のとき、かけばよい直角三角形はどれか。",["斜辺4、底辺1","斜辺4、高さ1","底辺4、高さ1","斜辺1、底辺4"],"コサインは、斜辺ぶんの底辺。"),
    QZ(4,"$\\theta$ が鋭角で $\\tan\\theta=\\dfrac{1}{2}$ のとき、$\\sin\\theta$ の値はどれか。",["$\\dfrac{1}{\\sqrt{5}}$","$\\dfrac{2}{\\sqrt{5}}$","$\\dfrac{1}{\\sqrt{3}}$","$\\sqrt{5}$"],"底辺2、対辺1、斜辺 $\\sqrt{5}$。"),
    QN("$\\theta$ が鋭角で $\\sin\\theta=\\dfrac{\\sqrt{5}}{3}$ のとき、$\\cos\\theta$ の値を1つ選びなさい。",["$\\dfrac{2}{3}$","$\\dfrac{4}{9}$","$\\dfrac{\\sqrt{2}}{3}$","$-\\dfrac{2}{3}$"],"$1-\\dfrac{5}{9}=\\dfrac{4}{9}$。"),
    QN("$90^\\circ<\\theta<180^\\circ$ で $\\cos\\theta=-\\dfrac{4}{5}$ のとき、$\\tan\\theta$ の値を1つ選びなさい。",["$-\\dfrac{3}{4}$","$\\dfrac{3}{4}$","$-\\dfrac{4}{3}$","$-\\dfrac{3}{5}$"],"$\\sin\\theta=\\dfrac{3}{5}$。$\\dfrac{3}{5}\\div\\left(-\\dfrac{4}{5}\\right)$。")
  ]
});
SIMS.m22_bar=mkSim({title:"2乗してたすと、いつも1？",sl:[["t","角度",0,180,30,5]],h:90,w:320,draw(v){const a=v.t*Math.PI/180,s=Math.sin(a)**2,c=Math.cos(a)**2,W=280;return [`<rect x="20" y="24" width="${W*s}" height="38" fill="#f3b0a8" /><rect x="${20+W*s}" y="24" width="${W*c}" height="38" fill="#bcd3f7"/><rect x="20" y="24" width="${W}" height="38" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="20" y="80" font-size="13" text-anchor="middle" fill="var(--ink)">0</text><text x="300" y="80" font-size="13" text-anchor="middle" fill="var(--ink)">1</text>`,`<b style="color:#d6273a">sin² ＝ ${s.toFixed(2)}</b>　<b style="color:#2f6fd6">cos² ＝ ${(1-+s.toFixed(2)).toFixed(2)}</b><br>たすと、いつも <b>1</b>！`]}});
SIMS.m22_step=mkSim({title:"sinθ から cosθ を出そう",bt:[["3,4,5","sin＝3/5"],["5,12,13","sin＝5/13"],["8,15,17","sin＝8/17"],["4,3,5","sin＝4/5"]],h:0,draw(v){const [a,b,c]=v.b.split(",").map(Number);return ["",SV.kx(`\\cos^2\\theta=1-\\left(\\dfrac{${a}}{${c}}\\right)^2`)+"<br><br>"+SV.kx(`=\\dfrac{${c*c}}{${c*c}}-\\dfrac{${a*a}}{${c*c}}=\\dfrac{${b*b}}{${c*c}}`)+"<br><br>鋭角："+SV.kx(`\\cos\\theta=\\dfrac{${b}}{${c}}`)+"　鈍角："+SV.kx(`\\cos\\theta=-\\dfrac{${b}}{${c}}`)]}});
SIMS.m22_tri=mkSim({title:"図をかいて、残りを読もう",bt:[["2,3","cos＝2/3"],["1,2","cos＝1/2"],["3,4","cos＝3/4"],["1,3","cos＝1/3"]],h:190,w:300,draw(v){const [b,c]=v.b.split(",").map(Number),q=c*c-b*b,R={5:"√5",3:"√3",7:"√7",8:"2√2"}[q],X={5:"\\sqrt{5}",3:"\\sqrt{3}",7:"\\sqrt{7}",8:"2\\sqrt{2}"}[q];return [FIG.tri({raw:1,w:300,h:190,m:30,A:[0,0],C:[b,0],B:[b,Math.sqrt(q)],r:"C",names:false,aA:"θ",c:String(c),b:String(b),a:R,...RC}),`対辺＝√(${c*c}−${b*b})＝<b style="color:#d6273a">${R}</b><br><br>`+SV.kx(`\\sin\\theta=\\dfrac{${X}}{${c}}`)+"　　"+SV.kx(b===1?`\\tan\\theta=${X}`:`\\tan\\theta=\\dfrac{${X}}{${b}}`)]}});
