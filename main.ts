import*as f from'fs'
let E='#VALUE!,#DIV/0!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(','),X=k=>{throw E[k]},
T=s=>s.match(/"[^"]*"|\d+\.?\d*|<=|>=|<>|[\w$]+(?::[\w$]+)?|\S/g),
C='ABCDEFGHIJKLMNOP',
R=s=>{let[[,x,y],[,u,v]=[,x,y]]=s.matchAll(/([A-P])\$?(\d+)/g),a=C.match(x+'.*'+u+'|'+x)[0],c=[];for(y=+y;y<=v;y++)for(let k of a)c.push(k+y);return{c,w:a.length}},
N=(v=0)=>v+''===v?(v=+(v.trim().replace('%','e-2')||NaN),v-v==0?v:X(0)):+v,
S=(v='')=>v===+v?+v.toPrecision(15)+'':v===!!v?v?'TRUE':'FALSE':v,
B=v=>v+''===v?v=='TRUE'?!0:v=='FALSE'?!1:X(0):!!v,
K=(a=0,b=0)=>{let t=v=>v===!!v?2:v+''===v?1:0,x=t(a)-t(b);return x?x<0?-1:1:(a+''===a&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:+(a>b))}
for(let d of f.readdirSync('/input')){
let F={},V={},Z={},o='',
G=k=>{if(Z[k])throw Z[k];if(k in V)return V[k];if(F[k]){Z[k]=E[6];try{return V[k]=ev(F[k]),Z[k]=0,V[k]}catch(e){throw Z[k]=e}}},
L=(v,c,m,j=c[m?'findLastIndex':'findIndex'](k=>m?K(G(k),v)<=0:!K(G(k),v)))=>j<0?X(4):j,
ag=(a,m)=>{let ns=a.flatMap(x=>x?.c?(x.c.some(k=>Z[k]==E[6])&&X(6),x.c.map(G).filter(v=>v===+v)):N(x)),s=0;ns.map(x=>s+=x);return m<1?s:m<2?s/ns.length:Math[m<3?'min':'max'](...ns)},
dm=([v],z)=>+new Date((v-25569)*864e5).toISOString().split(/\D/)[z],
FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let c=0;for(let x of a)for(let k of x?.c||[x])try{x?.c?G(k)===+G(k)&&c++:(N(k),c++)}catch{}return c},
VLOOKUP:([v,r,c,p=1])=>c>r.w?X(2):G(r.c[L(v,r.c.filter((_,j)=>!(j%r.w)),+p)*r.w+c-1]),
MATCH:([v,r,m=1])=>L(v,r.c,m)+1,
INDEX:([r,y,x=1])=>y<1?X(0):y>r.c.length/r.w?X(2):G(r.c[(y-1)*r.w+x-1]),
CONCAT:a=>a.flatMap(x=>x?.c?x.c.map(G):x).map(S).join(''),
LEFT:([s,k])=>S(s).slice(0,k),RIGHT:([s,k=1])=>S(s).slice(-k),LEN:([s])=>S(s).length,
DATE:([y,m,d])=>y<1900?X(5):Date.UTC(y,m-1,d)/864e5+25569,
YEAR:a=>dm(a,0),MONTH:a=>dm(a,1),DAY:a=>dm(a,2)
},
ev=t=>{
let i=0,
sk=z=>{for(let d=0;d||t[i]!=z;i++)d+=(t[i]=='(')-(t[i]==')')},
A=k=>(k=t[i++])=='-'?-N(A())||0:k=='('?(k=P(1),i++,k):k[0]=='"'?k.slice(1,-1):+k>=0?+k:t[i]=='('?(i++,cf(k)):k=='TRUE'?!0:k=='FALSE'?!1:(k=R(k)).c[1]?k:G(k.c[0]),
cf=(k,a=[],c,r)=>{if(k=='IF')return c=B(P(1)),i++,c?(r=P(1),sk(')')):(sk(','),i++,r=P(1)),i++,r;FN[k]||X(3);for(;t[i]!=')';t[i]==','&&i++)a.push(P(1));return i++,FN[k](a)},
P=m=>{let a=A(),o,p;t[i]=='%'&&(i++,a=N(a)/100);for(;(p={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2}[o=t[i]]||/^[<=>]/.test(o))>=m;){i++;let b=P(p+1);a=p<2?o.includes('<=>'[K(a,b)+1]):p<3?S(a)+S(b):(a=N(a),b=N(b),b=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b?a/b:X(1):!a&&!b?X(5):a**b,b-b==0?b:X(5))}return a}
return P(1)
}
for(let l of(f.readFileSync('/input/'+d+'/workbook.txt')+'').split('\n'))if(l){let[k,w]=l.split('\t');w[0]=='='?F[k]=T(w.slice(1)):V[k]=w[0]=="'"?w.slice(1):w=='TRUE'?!0:w=='FALSE'?!1:+w||w}
for(let k in F){let v;try{v=G(k)??0}catch{}o+=k+'\t'+(Z[k]||(v+''===v?'"'+v+'"':v===+v?v||0:S(v)))+'\n'}
let q='/output/'+d;f.mkdirSync(q);f.writeFileSync(q+'/values.txt',o)
}
