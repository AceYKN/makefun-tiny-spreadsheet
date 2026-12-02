import f from'node:fs'
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
X=i=>{throw{e:'#'+'DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ')[i]}},
t=v=>'nsb'.indexOf((typeof v)[0]),
N=v=>t(v)==1?(v=/^([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)(%?)$/i.exec(v.trim()))?(v=v[4]?v[1]/100:+v[1],v-v?X(5):v||0):X(1):+v||0,
T=v=>(v=N(v),v-v%1||0),
S=v=>!t(v)?v?''+ +v.toPrecision(15):'0':t(v)>1?v?'TRUE':'FALSE':v??'',
B=v=>t(v)-1?!!v:/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:X(1),
K=(a,b)=>(a??=[0,'',!1][t(b)]??0,b??=[0,'',!1][t(a)],t(a)-t(b)||(t(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:+(a>b))),
Q=o=>o&&('=<>'.includes(o[0])?1:'    & +-*/^'.indexOf(o)>>1),
R=(a,b=a)=>{let p=s=>[(s=s.replace(/\$/g,'')).charCodeAt(),+s.slice(1)],[x,r]=p(a),[y,s]=p(b),z=[];if(x>y)[x,y]=[y,x];if(r>s)[r,s]=[s,r];for(;r<=s;r++)for(let i=x;i<=y;i++)z.push(Buffer.from([i])+r);z.w=y-x+1;return z}
for(let d of f.readdirSync(I).sort()){
let F=[],P={},V={},M={},D={},
C=k=>k in M?M[k]:k in P?(()=>{try{return M[k]=P[k]()}catch(e){return M[k]=e}})():V[k]??null,
G=k=>{let v=C(k);if(v?.e)throw v;return v},
A=g=>{let a=[];for(let x of g)if(x.r)for(let k of x.r){let v=G(k);!t(v)&&a.push(v)}else a.push(N(x()));return a},
U=a=>{let s=0;for(let x of a)if((s+=x)-s)X(5);return s||0},
J=(a,b,r)=>{let s=S(a()),c=T(b());return c<0?X(1):r?c?s.slice(-c):'':s.slice(0,c)},
Z=(x,j)=>{let s=N(x());return s>=61&&s<2958466?+new Date(((s|0)-25569)*864e5).toISOString().split(/\D/)[j]:X(5)},
L=(v,r,q,k=1)=>{let b=-1,i=0,j=0,c;for(;i<r.length;i+=k,j++){let x=C(r[i]);if(x!=null&&!x.e&&t(x)==t(v)){c=K(x,v);if(!q){if(!c)return j}else if(q>0?c>0:c<0)break;else b=j}}return b<0?X(4):b},
FN={
IF:(a,b,c=()=>!1)=>B(a())?b():c(),
SUM:(...g)=>U(A(g)),
AVERAGE:(...g)=>(g=A(g),g.length?U(g)/g.length||0:X(0)),
MIN:(...g)=>(g=A(g),g.length?Math.min(...g):0),
MAX:(...g)=>(g=A(g),g.length?Math.max(...g):0),
COUNT:(...g)=>{let c=0;for(let a of g)if(a.r)for(let k of a.r)!t(C(k))&&c++;else try{let v=a();v!=null&&(N(v),c++)}catch{}return c},
VLOOKUP:(a,b,c,d=()=>1)=>{let v=a()??X(4),r=b.r||X(1),k=T(c()),p=B(d());return k<1?X(1):k>r.w?X(2):G(r[L(v,r,+p,r.w)*r.w+k-1])},
INDEX:(a,b,c=0)=>{let r=a.r||X(1),w=r.w,h=r.length/w,y=T(b()),x=c?T(c()):1;if(!c&&h==1&&w>1)[y,x]=[1,y];return y<1||x<1?X(1):y>h||x>w?X(2):G(r[(y-1)*w+x-1])},
MATCH:(a,b,c=()=>1)=>{let v=a()??X(4),r=b.r||X(1),q=T(c());return r.w>1&&r.length>r.w?X(4):L(v,r,q)+1},
CONCAT:(...g)=>g.map(a=>a.r?a.r.map(k=>S(G(k))).join(''):S(a())).join(''),
LEFT:(a,b=()=>1)=>J(a,b),
RIGHT:(a,b=()=>1)=>J(a,b,1),
LEN:a=>S(a()).length,
DATE:(a,b,c)=>{let y=T(a()),s=Date.UTC(y,T(b())-1,T(c()))/864e5+25569;return y<1900||y>9999||!(s>=61&&s<=2958465)?X(5):s},
YEAR:a=>Z(a,0),MONTH:a=>Z(a,1),DAY:a=>Z(a,2)
},
OP=(o,l,b)=>{
if(o=='&')return S(l())+S(b())
if('=<>'.includes(o[0])){let c=K(l(),b());return o.includes(c<0?'<':c?'>':'=')}
let x=N(l()),y=N(b()),r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?(y?x/y:X(0)):!x&&!y?X(5):!x&&y<0?X(0):x**y
return r-r?X(5):r||0
}
for(let l of f.readFileSync(`${I}/${d}/workbook.txt`,'utf8').split(/\r?\n/)){
let i=l.indexOf('\t'),k=l.slice(0,i),v=l.slice(i+1)
if(i>0)v[0]=='='?(F.push(k),P[k]=v.slice(1)):V[k]=v[0]=="'"?v.slice(1):v=='TRUE'?!0:v=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(v)?+v||0:v
}
for(let k of F){
let u=D[k]=new Set(),tk=P[k].match(/"([^"]|"")*"|<>|<=|>=|\d+(?:\.\d+)?|\.\d+|\$?[A-Za-z_][\w$]*|./g).filter(x=>x.trim()),i=0,
H=()=>{
let q=tk[i++]
if(q=='+'||q=='-'){let a=H();return q=='+'?()=>a():()=>-N(a())||0}
let a
if(q=='(')a=W(),i++
else if(q[0]=='"')a=()=>q.slice(1,-1).replace(/""/g,'"')
else if(q[0]>='0'&&q[0]<='9'||q[0]=='.')a=()=>+q||0
else if(tk[i]=='('){
i++;let g=[]
if(tk[i]!=')')do g.push(W());while(tk[i]==','&&++i)
i++;let fn=FN[q.toUpperCase()]
a=()=>fn?(fn.length&&(g.length<fn.length||g.length>fn.length+/^[^)]*=/.test(fn))?X(1):fn(...g)):X(3)
}else if(/^(true|false)$/i.test(q))a=()=>q[0]=='T'||q[0]=='t'
else if(/^\$?[A-Z]\$?[1-9]\d{0,2}$/.test(q)){
let x=tk[i]==':'?(i++,tk[i++]):void 0,r=R(q,x)
for(let y of r)if(y in P)u.add(y)
a=x?()=>X(1):()=>G(r[0]);a.r=r
}else a=()=>X(3)
while(tk[i]=='%'){i++;let l=a;a=()=>N(l())/100||0}
return a
},
W=(m=1)=>{let a=H();while(Q(tk[i])>=m){let o=tk[i++],b=W(Q(o)+1),l=a;a=()=>OP(o,l,b)}return a}
P[k]=W()
}
for(let s of F){let v=new Set(),q=[...D[s]];for(let x of q){if(x==s){M[s]={e:'#CIRC!'};break}if(!v.has(x))v.add(x),D[x]&&q.push(...D[x])}}
let o=''
for(let k of F){let v=C(k);o+=k+'\t'+(v==null?0:v.e||(t(v)==1?JSON.stringify(v):S(v)))+'\n'}
f.mkdirSync(`${O}/${d}`,{recursive:!0})
f.writeFileSync(`${O}/${d}/values.txt`,o)
}
