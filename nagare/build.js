/* node build.js で app.html ＋ data.js ＋ units/*.js から index.html を作る */
const fs=require('fs');
const ud=fs.readdirSync(__dirname+"/units").filter(f=>f.endsWith(".js")).sort().map(f=>fs.readFileSync(__dirname+"/units/"+f,"utf8")).join("\n");
const d=fs.readFileSync(__dirname+"/data.js","utf8")+"\n"+ud+"\nUNITS.sort((a,b)=>a.no-b.no);\n",a=fs.readFileSync(__dirname+"/app.html","utf8");
const au=fs.existsSync(__dirname+"/audio/manifest.json")?"const AUDIO="+JSON.stringify(Object.keys(JSON.parse(fs.readFileSync(__dirname+"/audio/manifest.json","utf8"))))+";\n":"";
const pd=__dirname+"/../pdf",ls=k=>JSON.stringify(fs.existsSync(pd)?fs.readdirSync(pd).filter(f=>f.endsWith("-"+k+".pdf")).map(f=>f.slice(0,3).toUpperCase()):[]),pf="const TEXTS="+ls("text")+",TESTS="+ls("test")+",RENS="+ls("renshu")+",KOUS="+ls("koushiki")+";\n";
fs.writeFileSync(__dirname+"/index.html",a.replace('/*__DATA__*/',()=>au+pf+d));
/* チェック：説明のない語句、選択肢の重複 */
eval(d.replace(/^const /gm,'var ')+';global.T=TERMS;global.U=UNITS;global.SM=SIMS');
const strip=s=>s.replace(/\{([^:{}]+):[^{}]+\}/g,"$1");
const miss=new Set(),strs=[];(function w(o){if(typeof o==="string")strs.push(o);else if(o&&typeof o==="object")Object.values(o).forEach(w)})(U);
(strs.join("\n").match(/\[\[(.+?)\]\]|\(\((.+?)\)\)/g)||[]).forEach(m=>{const x=m.slice(2,-2).split("=");const k=x[1]||strip(x[0]);if(!T[k])miss.add(k)});
U.forEach(u=>u.quiz.forEach(q=>{if(q.s!=null&&!u.flow[q.s])console.log('bad s',u.id,q.q)}));
U.forEach(u=>u.flow.forEach(s=>{[].concat(s.sim||[]).forEach(k=>{if(!SM[k])console.log('no sim',u.id,k)})}));
console.log('missing',[...miss]);
U.forEach(u=>{if(!u.must)return console.log('no must',u.id);if(u.must.quiz.length!==2)console.log('must quiz≠2',u.id)});
U.forEach(u=>[...u.quiz,...(u.must?[...u.must.quiz,...u.must.rui]:[])].forEach(q=>{if(new Set(q.c).size!==4)console.log('dup',u.id,q.q)}));
console.log(U.map(u=>u.id+":"+u.quiz.length).join(" "), 'terms', Object.keys(T).length);
