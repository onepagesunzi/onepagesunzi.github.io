const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
/* ---------- 紀錄：先存這台，再同步到自己的雲端 ---------- */
const KEY='sunzi-v1';let S={},db=null,synced=false;const dirty=new Set();
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const changed=()=>dispatchEvent(new Event('state'));
const queue={};
function push(k){if(!db)return;queue[k]=(queue[k]||Promise.resolve()).then(()=>db.doc('notes/'+k).set(S[k])).then(()=>dirty.delete(k)).catch(()=>{synced=false;changed()})}
function save(k,v){S[k]={...S[k],...v,at:Date.now()};dirty.add(k);local();push(k);changed()}
const CN='始計 作戰 謀攻 軍形 兵勢 虛實 軍爭 九變 行軍 地形 九地 火攻 用間'.split(' '),NUM='一二三四五六七八九十'.split('').concat('十一','十二','十三');
const chap=c=>S['c'+c]||{},rd=(c,i)=>!!chap(c).d?.[i],cntC=c=>Object.keys(chap(c).d||{}).length,cntAll=()=>CN.reduce((s,_,i)=>s+cntC(i+1),0);
(async()=>{try{db=await window.claude?.use?.('db')||null;if(!db)return;
 db.collection('notes').onSnapshot(s=>{synced=true;const seen={};
  s.docs.forEach(d=>{seen[d.id]=1;const v=d.data();if(!dirty.has(d.id)&&(v.at||0)>=(S[d.id]?.at||0))S[d.id]={...v}});
  if(!s.metadata?.fromCache)for(const k in S)if(!dirty.has(k)&&!seen[k]){dirty.add(k);push(k)}
  local();changed()},()=>{synced=false;changed()});
 [...dirty].forEach(push)}catch(e){db=null}})();
