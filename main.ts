import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
import{join as J}from'node:path';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const D='#DIV/0!',V='#VALUE!',R='#REF!',M='#NAME?',A='#N/A',U='#NUM!',C='#CIRC!';
const E=c=>({e:c}),isE=v=>!!(v&&v.e);
const N=v=>{if(isE(v))throw v;if(v===null)return 0;if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;const m=/^([+-]?)(\d+(?:\.\d*)?)(%)?$/.exec(v.trim());if(!m)throw E(V);const x=parseFloat(m[0]);return m[3]?x/100:x};
const T=v=>{if(isE(v))throw v;return v===null?'':typeof v==='string'?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)};
const B=v=>{if(isE(v))throw v;if(v===null)return false;if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;const s=v.toLowerCase();if(s==='true'||s==='false')return s==='true';throw E(V)};
const Q=v=>Math.trunc(N(v)),EP=Date.UTC(1899,11,30),BD=x=>{if(x<61||x>2958465)throw E(U);return x};
let cells,memo,circ;
const CC=c=>c.charCodeAt(0)-65;
function Z(k){if(memo.has(k))return memo.get(k);const cell=cells.get(k);let v;if(!cell)v=null;else if('v' in cell)v=cell.v;else if(circ.has(k))v=E(C);else{memo.set(k,E(C));const os=s,op=p;s=cell.f;p=0;try{v=cmp()}catch(e){if(!isE(e))throw e;v=e}s=os;p=op}memo.set(k,v);return v}
const CV=cr=>Z(cr[1]*32+cr[0]);
const CI=rc=>{const o=[];for(let r=rc[1];r<=rc[3];r++)for(let c=rc[0];c<=rc[2];c++)o.push(Z(r*32+c));return o};
const CP=(a,b)=>typeof a==='number'?Math.sign(a-b):typeof a==='string'?((a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0):(a===b?0:a?1:-1);
const LK=(v,list,type)=>{const tv=typeof v,ok=c=>c!==null&&!isE(c)&&typeof c===tv;if(type===0){for(const i in list)if(ok(list[i])&&CP(list[i],v)===0)return +i;return -1}let best=-1;for(const i in list){if(!ok(list[i]))continue;const d=CP(list[i],v);if(d<=0)best=+i;else break}return best};
const RK=v=>(typeof v)[0]==='n'?0:(typeof v)[0]==='s'?1:2,DF=v=>[0,'',false][RK(v)];
function bin(op,l,r){
if(op==='&')return T(l)+T(r);
if('=<>'.includes(op[0])){let a=l,b=r;if(a===null)a=DF(b);if(b===null)b=DF(a);const d=RK(a)!==RK(b)?RK(a)-RK(b):CP(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[op]}
const a=N(l),b=N(r);let x;
if(op==='/')if(b===0)throw E(D);if(op==='^'){if(a===0&&b===0)throw E(U);if(a===0&&b<0)throw E(D);x=Math.pow(a,b)}else x=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:a/b;
if(isNaN(x)||!isFinite(x))throw E(U);return x}
let s,p;
const RC=(a,b)=>[0,1,2,3].map(i=>(i<2?Math.min:Math.max)(a[i%2],b[i%2]));
function lvl(dn,ops){let l=dn();for(;;){const op=ops.find(o=>s.startsWith(o,p));if(!op)return l;if(isE(l))throw l;p+=op.length;l=bin(op,l,dn())}}
const cmp=()=>lvl(()=>lvl(()=>lvl(()=>lvl(()=>lvl(()=>{const v=un();if(s[p]!=='%')return v;p++;return N(v)/100},['^']),['*','/']),['+','-']),['&']),['<>','<=','>=','=','<','>']);
function un(){if(s[p]==='-'){p++;return -N(un())}if(s[p]==='+'){p++;return un()}return prim()}
function A0(){const m=/^\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?/.exec(s.slice(p)),z=p+(m?m[0].length:0);if(m&&(s[z]===','||s[z]===')')){p=z;const a=[CC(m[1]),+m[2]];return m[3]?{r:RC(a,[CC(m[3]),+m[4]])}:{r:[...a,...a]}}try{return{v:cmp()}}catch(e){return{e}}}
function prim(){
const c=s[p];
if(c>='0'&&c<='9'){let e=p;while(s[e]>='0'&&s[e]<='9'||s[e]==='.')e++;const v=+s.slice(p,e);p=e;return v}
if(c==='"'){const e=s.indexOf('"',p+1),v=s.slice(p+1,e);p=e+1;return v}
if(c==='('){p++;const v=cmp();p++;return v}
const m=/^[A-Za-z$][A-Za-z0-9$]*/.exec(s.slice(p));if(!m){p++;return 0}
const w=m[0];p+=w.length;
if(s[p]==='('){p++;const args=[];for(;s[p]!==')';){args.push(A0());if(s[p]===',')p++}p++;return call(w,args)}
const r=/^\$?([A-Z])\$?(\d+)$/.exec(w);
if(r){const a=[CC(r[1]),+r[2]];if(s[p]===':')throw E(V);return CV(a)}
if(w==='TRUE'||w==='FALSE')return w==='TRUE';throw E(M)}
function call(name,args){
const AV=a=>{if(a.e)throw a.e;if(a.r)return Z(a.r[1]*32+a.r[0]);return a.v},AL=args.length,RA=(a,f,g)=>{if(a.r)for(const v of CI(a.r))f(v);else g(a)};
switch(name){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{const nums=[];for(const a of args)RA(a,v=>{if(isE(v))throw v;if(typeof v==='number')nums.push(v)},a=>nums.push(N(AV(a))));if(name[1]==='U'||name[1]==='V'){let t=0;for(const x of nums)t+=x;if(!isFinite(t))throw E(U);if(name[1]==='U')return t;if(!nums.length)throw E(D);return t/nums.length}return nums.length?(name[1]==='I'?Math.min(...nums):Math.max(...nums)):0}
case'COUNT':{let n=0;for(const a of args)RA(a,v=>{if(typeof v==='number')n++},a=>{const v=a.v;if(v===null||isE(v))return;if(typeof v==='string'){try{N(v);n++}catch{}}else n++});return n}
case'CONCAT':{let out='';for(const a of args)RA(a,v=>{if(isE(v))throw v;out+=T(v)},a=>out+=T(AV(a)));return out}
case'IF':return B(AV(args[0]))?AV(args[1]):AL===3?AV(args[2]):false
case'VLOOKUP':case'INDEX':case'MATCH':{const isI=name[0]==='I',isM=name[0]==='M',rc=args[isI?0:1].r;if(!rc)throw E(V);const w=rc[2]-rc[0]+1;if(isI){const a=Q(AV(args[1])),h=rc[3]-rc[1]+1,row=AL===3||!(h===1&&w>1)?a:1,col=AL===3?Q(AV(args[2])):h===1&&w>1?a:1;if(row<1||col<1)throw E(V);if(row>h||col>w)throw E(R);return CV([rc[0]+col-1,rc[1]+row-1])}const v=AV(args[0]);if(isE(v))throw v;if(isM){const idx=LK(v,CI(rc),AL===3?Math.sign(Q(AV(args[2]))):1);if(idx<0)throw E(A);return idx+1}const col=Q(AV(args[2]));if(col<1)throw E(V);if(col>w)throw E(R);const idx=LK(v,CI([rc[0],rc[1],rc[0],rc[3]]),AL===4?B(AV(args[3]))?1:0:1);if(idx<0)throw E(A);return CV([rc[0]+col-1,rc[1]+idx])}
case'LEFT':case'RIGHT':{const t=T(AV(args[0])),n=AL===2?Q(AV(args[1])):1;return name[0]==='L'?t.slice(0,n):n===0?'':t.slice(-n)}
case'LEN':return T(AV(args[0])).length
case'DATE':{const d=args.map(a=>Q(AV(a)));d[1]--;return BD((Date.UTC(...d)-EP)/864e5)}
case'YEAR':case'MONTH':case'DAY':{const x=BD(Math.floor(N(AV(args[0])))),t=new Date(EP+x*864e5);return name[0]==='Y'?t.getUTCFullYear():name[0]==='M'?t.getUTCMonth()+1:t.getUTCDate()}
}throw E(M)}
const fmt=v=>v===null?'0':isE(v)?v.e:typeof v==='number'?''+v:typeof v==='string'?JSON.stringify(v):v?'TRUE':'FALSE';
for(const id of rd(I)){
const text=rf(J(I,id,'workbook.txt'),'utf8');
cells=new Map();memo=new Map();circ=new Set();
  const formulas = [];
for(const line of text.split('\n')){
    if (!line) continue;
    const tab = line.indexOf('\t');
    if (tab < 0) continue;
    const ref = line.slice(0, tab), content = line.slice(tab + 1);
    const k=+ref.slice(1)*32+CC(ref[0]);
    if(content[0]==='='){const f=content.slice(1);cells.set(k,{f});formulas.push([ref,k]);const c0=k%32,r0=(k-c0)/32;for(const mm of f.matchAll(/\$?([A-Z])\$?(\d+):\$?([A-Z])\$?(\d+)/g)){const q=RC([CC(mm[1]),+mm[2]],[CC(mm[3]),+mm[4]]);if(c0>=q[0]&&r0>=q[1]&&c0<=q[2]&&r0<=q[3]){circ.add(k);break}}}
    else cells.set(k,{v:content[0]==="'"?content.slice(1):content==='TRUE'?true:content==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(content)?+content:content});
  }
mk(J(O,id),{recursive:true});
wf(J(O,id,'values.txt'),formulas.map(([ref,k])=>ref+'\t'+fmt(Z(k))+'\n').join(''));
}
