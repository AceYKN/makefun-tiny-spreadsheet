import f from'node:fs'
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),A0={...E[6]},
X=i=>{throw E[i]},
F=v=>isFinite(v)?v||0:X(5),
t=v=>'nsb'.indexOf((typeof v)[0]),
N=v=>t(v)-1?+v||0:(v=v.trim().match(/^([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)(%?)$/i))?F(v[4]?v[1]/100:+v[1]):X(1),
T=v=>N(v)|0,
S=v=>!t(v)?''+ +v.toPrecision(15):t(v)>1?v?'TRUE':'FALSE':v??'',
B=v=>t(v)-1?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:X(1),
K=(a,b,z=[0,'',!1])=>(a??=z[t(b)]??0,b??=z[t(a)],t(a)-t(b)||(t(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:+(a>b))),
R=(a,b)=>{let x=a.charCodeAt(),r=+a.slice(1),y=b.charCodeAt(),s=+b.slice(1),z=[],w;if(x>y)[x,y]=[y,x];if(r>s)[r,s]=[s,r];for(;r<=s;r++){w=[];for(let i=x;i<=y;i++)w.push(Buffer.from([i])+r);z.push(w)}return z},
P,M,
C=k=>k in M?M[k]:k in P?(M[k]=A0,M[k]=ev(P[k])):null,
G=k=>{let v=C(k);if(v?.e)throw v;return v},
E1=r=>(r=r.flat(),r.some(k=>M[k]==A0)&&X(6),r.map(G)),
A=g=>g.flatMap(x=>x.r?E1(x.r).filter(v=>!t(v)):N(x())),
U=a=>a.reduce((s,x)=>F(s+x),0),
J=r=>(a,b)=>{let s=S(a()),c=b?T(b()):1;return c<0?X(1):r?c?s.slice(-c):'':s.slice(0,c)},
Z=j=>a=>(a=N(a()),a>=61&a<2958466?+new Date(((a|0)-25569)*864e5).toJSON().split(/\D/)[j]:X(5)),
L=(v,a,q)=>{let b=-1,i=0,c;for(let k of a){if(t(c=C(k))==t(v)){if(q*(c=K(c,v))>0)break;if(!c||q){b=i;if(!q)break}}i++}return b<0?X(4):b},
FN={
TRUE:!0,FALSE:!1,
IF:(a,b,c)=>B(a())?b():c?c():!1,
SUM:(...g)=>U(A(g)),
AVERAGE:(...g)=>(g=A(g)).length?U(g)/g.length:X(0),
MIN:(...g)=>(g=A(g)).length?Math.min(...g):0,
MAX:(...g)=>(g=A(g)).length?Math.max(...g):0,
COUNT:(...g)=>{let c=0,v;for(let x of g)if(x.r)for(v of x.r.flat())!t(C(v))&&c++;else try{(v=x())!=null&&(N(v),c++)}catch{}return c},
VLOOKUP(a,b,c,d){let v=a()??X(4),r=b.r||X(1),k=T(c()),q=d?B(d()):1;return k<1?X(1):k>r[0].length?X(2):G(r[L(v,r.map(w=>w[0]),+q)][k-1])},
INDEX(a,b,c){let r=a.r||X(1),y=T(b()),x=c?T(c()):r.length-1?1:(x=y,y=1,x);return y<1|x<1?X(1):G(r[y-1]?.[x-1]??X(2))},
MATCH(a,b,c){let v=a()??X(4),r=b.r||X(1),q=c?T(c()):1;return r.length>1&r[0].length>1?X(4):L(v,r.flat(),q)+1},
CONCAT:(...g)=>g.flatMap(x=>x.r?E1(x.r):x()).map(S).join(''),
LEFT:J(),RIGHT:J(1),LEN:a=>S(a()).length,
DATE(a,b,c){let y=T(a()),s=Date.UTC(y,T(b())-1,T(c()))/864e5+25569;return y>=1900&y<1e4&s>=61&s<2958466?s:X(5)},
YEAR:Z(0),MONTH:Z(1),DAY:Z(2)
},
OP=(o,l,b)=>o=='&'?S(l())+S(b()):'=<>'.includes(o[0])?(b=K(l(),b()),o.includes(b<0?'<':b?'>':'=')):(l=N(l()),b=N(b()),F(o=='+'?l+b:o=='-'?l-b:o=='*'?l*b:o=='/'?b?l/b:X(0):l||b>0?l**b:X(b?0:5))),
ev=s=>{
try{
let k=s.match(/"[^"]*"|<>|<=|>=|[\d.]+|\$?[A-Z_][\w$]*|\S/gi),i=0,
H=()=>{
let q=k[i++],a,g,x,r
if(q=='+'|q=='-')return a=H(),q=='+'?()=>a():()=>-N(a())||0
if(q=='(')a=W(),i++
else if(q<'#')a=()=>q.slice(1,-1)
else if(q>='.'&q<':')a=()=>+q||0
else if(k[i]=='('){for(i++,g=[];k[i]!=')';k[i]==','&&i++)g.push(W());i++;x=FN[q.toUpperCase()];a=()=>typeof x=='function'?x(...g):X(3)}
else if(t(x=FN[q.toUpperCase()])>1)a=()=>x
else if(/^[A-Z][1-9]\d{0,2}$/.test(q=q.replace(/\$/g,''))){x=k[i]==':';r=x?(i++,R(q,k[i++].replace(/\$/g,''))):[[q]];a=x?()=>X(1):()=>G(q);a.r=r}
else a=()=>X(3)
while(k[i]=='%'){i++;let l=a;a=()=>N(l())/100||0}
return a
},
W=(m=1)=>{let a=H(),q;while((q='   =<>&  +- */ ^'.indexOf(k[i]?.[0])/3|0)>=m){let o=k[i++],b=W(q+1),l=a;a=()=>OP(o,l,b)}return a}
return W()()
}catch(e){return e==A0?E[6]:e}
}
for(let d of f.readdirSync(I)){
P={};M={}
;(f.readFileSync(`${I}/${d}/workbook.txt`)+'').replace(/(.+)\t([^\r\n]*)/g,(_,k,v)=>v[0]=='='?P[k]=v.slice(1):M[k]=v[0]=="'"?v.slice(1):v=='TRUE'?!0:v=='FALSE'?!1:v&&+v==v?+v||0:v)
let q=`${O}/${d}`,o=''
for(let k in P){let v=C(k);o+=k+'\t'+(v==null?0:v.e||(t(v)==1?JSON.stringify(v):S(v)))+'\n'}
f.mkdirSync(q,{recursive:!0});f.writeFileSync(q+'/values.txt',o)
}
