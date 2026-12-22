/* 一葉刻本：壓暗整頁，只打亮選到的那一段 */
const PAPER=new Image();PAPER.src='paper.jpg';
const ready=Promise.all([PAPER.decode().catch(()=>{}),document.fonts.load('40px ke','孫子兵法').catch(()=>{})]);
class Leaf{
 constructor(cv,pick){this.cv=cv;this.sel=0;this.pg=0;this.pg_=0;this.T=[];cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*this.k,y=(e.clientY-r.top)*this.k,h=this.pos.find(p=>p.g==this.pg&&x>=p.x-this.cw*.1&&x<=p.x+p.w+this.cw*.1&&y>=p.y&&y<=p.y+p.h);if(h&&h.p>=0)pick?.(h.p)});new ResizeObserver(()=>{if(this.T.length)this.lay()}).observe(cv)}
 set(T,sel=0,go){this.T=T;this.sel=sel;ready.then(()=>{this.lay();this.show(sel,go)})}
 lay(){const cv=this.cv,k=this.k=Math.min(2,devicePixelRatio||1),W=cv.width=Math.round(cv.clientWidth*k),H=cv.height=Math.round(cv.clientHeight*k);if(!W||!H)return;
  const m=Math.min(W,H)*.035,ch=Math.max(27*k,Math.min(H/11.5,W/8.2,62*k));this.rows=Math.max(6,Math.floor((H-m*2-8*k)/ch));this.ch=(H-m*2-8*k)/this.rows;this.cols=Math.max(4,Math.round((W-m*2)/(ch*1.26)));this.cw=(W-m*2)/this.cols;this.m=m;this.pos=[];
  let c=0,r=0;const nl=()=>{c++;r=0},P=(t,x,y,w,h,z,p)=>this.pos.push({g:Math.floor(c/this.cols),t,x,y,w,h,z,p});
  const X=()=>W-m-((c%this.cols)+1)*this.cw,Y=q=>m+4*k+q*this.ch;
  for(const q of this.T){if(q.nl&&r)nl();
   if(!q.n){[...q.t].forEach(a=>{if(r>=this.rows)nl();P(a,X(),Y(r),this.cw,this.ch,0,q.p);r++});if(q.dot)this.pos.at(-1).dot=1}
   else{let i=0,s=[...q.t];while(i<s.length){if(r>=this.rows)nl();const cap=(this.rows-r)*2,rest=s.length-i,n=Math.min(cap,Math.ceil(rest/2));for(let j=0;j<Math.min(2*n,rest);j++){const l=j>=n;P(s[i+j],X()+(l?this.cw*.03:this.cw*.5),Y(r)+(j%n)*this.ch/2,this.cw*.47,this.ch/2,1,q.p)}i+=2*n;r+=Math.ceil(n/2)}}
   if(q.nl2)nl()}
  this.pages=Math.floor(c/this.cols)+1;this.pg=Math.min(this.pg,this.pages-1);this.mk();this.paint(1e9)}
 mk(){const W=this.cv.width,H=this.cv.height,k=this.k,m=this.m;const mkc=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};this.L=mkc();this.D=mkc();
  const g=this.L.getContext('2d'),s=Math.max(W/1200,H/1200);if(PAPER.naturalWidth)g.drawImage(PAPER,(this.pg%2)*(W-1200*s),0,1200*s,1200*s);else{g.fillStyle='#d9c594';g.fillRect(0,0,W,H)}
  g.strokeStyle='#2a1d12';g.lineWidth=1.2*k;g.globalAlpha=.7;for(let i=1;i<this.cols;i++){const x=W-m-i*this.cw;g.beginPath();g.moveTo(x,m);g.lineTo(x,H-m);g.stroke()}g.globalAlpha=.95;g.lineWidth=3*k;g.strokeRect(m,m,W-2*m,H-2*m);g.lineWidth=k;g.strokeRect(m-5*k,m-5*k,W-2*m+10*k,H-2*m+10*k);
  g.fillStyle='#1d140c';g.textAlign='center';g.textBaseline='middle';g.globalAlpha=.93;const F=Math.min(this.ch*.94,this.cw*.8);
  for(const p of this.pos)if(p.g==this.pg){g.font=(p.z?F*.52:F)+'px ke,"Noto Serif TC",serif';g.fillText(p.t,p.x+p.w/2,p.y+p.h/2);if(p.dot){g.strokeStyle='#b8281c';g.lineWidth=1.6*k;g.beginPath();g.arc(p.x+p.w*.92,p.y+p.h*.9,this.cw*.07,0,7);g.stroke()}}
  const d=this.D.getContext('2d');d.drawImage(this.L,0,0);d.globalCompositeOperation='multiply';d.fillStyle='#5f5140';d.fillRect(0,0,W,H)}
 paint(n){const g=this.cv.getContext('2d');g.drawImage(this.D,0,0);let i=0;g.save();g.beginPath();for(const p of this.pos){if(p.p!==this.sel)continue;if(i++>n)break;if(p.g==this.pg)g.rect(p.x+(p.z?0:this.cw*.05),p.y-1,p.w-(p.z?0:this.cw*.1),p.h+2)}g.clip();g.drawImage(this.L,0,0);g.restore();return i>n}
 show(sel,anim=1){this.sel=sel;const f=this.pos?.find(p=>p.p===sel);if(!f)return;if(f.g!=this.pg){this.pg=f.g;this.mk()}cancelAnimationFrame(this.raf);if(!anim||matchMedia('(prefers-reduced-motion:reduce)').matches){this.paint(1e9);return}
  const t0=performance.now(),st=()=>{if(this.paint((performance.now()-t0)/34))this.raf=requestAnimationFrame(st)};st()}
 page(d){const g=this.pg+d;if(g<0||g>=this.pages)return null;return this.pos.find(p=>p.g==g&&p.p>=0)?.p}
}
const VID=[['QZeoT20PFYo','兵者國之大事','原文解說','yuanwen.html#c1-1','看這頁原文'],['YtfRqvOi-TM','它一直問你知道多少','研究總結','yanjiu-1.html','讀這篇研究']];
const video=(n=0)=>{const v=document.createElement('div');v.className='x';v.setAttribute('role','dialog');v.setAttribute('aria-label','影片');v.innerHTML='<iframe title="影片" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><div><span id="vb"></span><a class="btn"></a><button class="btn go">關閉</button></div>';document.body.append(v);const V=v.querySelector('iframe'),c=()=>{v.remove();removeEventListener('keydown',k)},k=e=>e.key=='Escape'&&c(),s=i=>{const x=VID[i];V.src='https://www.youtube-nocookie.com/embed/'+x[0]+'?autoplay=1&rel=0&playsinline=1';const a=v.querySelector('a');a.href=x[3];a.textContent=x[4];v.querySelector('#vb').innerHTML=VID.map((y,j)=>`<button class="btn" data-v="${j}" aria-pressed="${j==i}" style="margin-right:6px;${j==i?'background:var(--red);color:#fff':''}">${j+1}　${y[2]}</button>`).join('');v.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>s(+b.dataset.v))};v.querySelector('.go').onclick=c;addEventListener('keydown',k);s(n);v.querySelector('.go').focus()};
const loadText=()=>fetch('text.json').then(r=>{if(!r.ok)throw 0;return r.json()});
const HEAD=(c)=>({t:CN[c-1]+'第'+NUM[c-1],p:-1,nl2:1});
