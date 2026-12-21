
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)},eo=x=>1-Math.pow(1-clamp(x,0,1),3);
function rng(a){return()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const R=rng(94239),mk=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const cv=[$('mc'),$('uc')],cc=cv.map(c=>c.getContext('2d')),dim=[{w:1,h:1},{w:1,h:1}],M=cc[0],U=cc[1];
function resize(){const d=Math.min(devicePixelRatio||1,1.5);cv.forEach((c,i)=>{const r=c.getBoundingClientRect();dim[i].w=r.width;dim[i].h=r.height;c.width=r.width*d|0;c.height=r.height*d|0;cc[i].setTransform(d,0,0,d,0,0)})}
addEventListener('resize',resize);
/* ---------- MICRO : 10 atomes, chaîne causale ---------- */
const V=12,WOB=.035;
const A=[[-.62,0,-1],[-.2,-.4,0],[-.18,.42,0],[.28,-.66,1],[.3,-.12,1],[.26,.26,2],[.2,.66,2],[.68,-.74,3],[.64,-.42,3],[.72,-.02,4]].map(([x,y,par],i)=>({i,x,y,par,ch:[]}));
A.forEach(a=>{if(a.par<0){a.g=0;a.tA=.07;a.tF=.12}else{const p=A[a.par];a.g=p.g+1;a.tA=p.tF+Math.hypot(a.x-p.x,a.y-p.y)/V;a.tF=a.tA+WOB;p.ch.push(a)}a.ang=R()*3.14});
const PC=Math.max(...A.map(a=>a.tF))+.006;
const N=[{x0:-1.2,y0:-.05,x1:A[0].x,y1:A[0].y,t0:0,t1:.07}];
A.forEach(a=>{a.ch.forEach(c=>N.push({x0:a.x,y0:a.y,x1:c.x,y1:c.y,t0:a.tF,t1:c.tA}));const lk=3-a.ch.length;
for(let j=0;j<lk;j++){const an=Math.atan2(a.y+.04,a.x-.05)+(j-(lk-1)/2)*1.3+(R()-.5)*.4,L=1.4;N.push({x0:a.x,y0:a.y,x1:a.x+Math.cos(an)*L,y1:a.y+Math.sin(an)*L,t0:a.tF,t1:a.tF+L/V,leak:1})}});
const WS=A.reduce((s,a)=>s+2**a.g,0),en=P=>A.reduce((s,a)=>s+2**a.g*ss(a.tF,a.tF+.012,P),0)/WS,pulse=P=>A.reduce((s,a)=>s+(P>=a.tF?Math.exp(-(P-a.tF)/.01):0),0);
const NU=mk(60,()=>{const a=R()*6.283,b=Math.acos(2*R()-1),r=Math.cbrt(R());return{x:Math.sin(b)*Math.cos(a)*r,y:Math.sin(b)*Math.sin(a)*r,z:Math.cos(b)*r,p:R()<.39}}).sort((a,b)=>a.x-b.x);
NU.forEach((n,i)=>n.f=i<34?0:1);
const CEN=[0,1].map(f=>{const s=NU.filter(n=>n.f==f);return{x:s.reduce((q,n)=>q+n.x,0)/s.length,y:s.reduce((q,n)=>q+n.y,0)/s.length}});
const NUz=[...NU].sort((a,b)=>a.z-b.z);
function nuc(g,x,y,rn,sep){const nr=rn*.26;for(const n of NUz){let px=n.x*rn,py=n.y*rn;if(sep>=0){const c=CEN[n.f];px=(n.x-c.x)*rn*.9+(n.f?1:-1)*sep;py=(n.y-c.y)*rn*.9}
g.fillStyle=n.p?(n.z>0?'#fb923c':'#c2410c'):(n.z>0?'#7dd3fc':'#2563eb');g.beginPath();g.arc(x+px,y+py,nr*(.85+.3*n.z),0,7);g.fill()}}
const zs=$('zs');
function micro(P){const{w,h}=dim[1],g=U,S=Math.min(w*.52,(h-100)/1.5),zm=+zs.value,f=clamp((zm-1)/1.5,0,1),fx=lerp(.05,A[0].x,f),fy=lerp(-.04,A[0].y,f),X0=w/2,Y0=h/2-4,sc=S*zm;
const bl=P>=PC,xp=bl?1+1.6*eo((P-PC)/.5):1,E=en(P),rn=.05*sc,cl=.14*sc;
const P2=(x,y)=>[X0+(.05+(x-.05)*xp-fx)*sc,Y0+(-.04+(y+.04)*xp-fy)*sc];
const bg=g.createRadialGradient(X0,Y0,10,X0,Y0,Math.max(w,h)*.7);bg.addColorStop(0,'#0f1e36');bg.addColorStop(.6,'#08101e');bg.addColorStop(1,'#04070d');g.fillStyle=bg;g.fillRect(0,0,w,h);
if(E>0){g.fillStyle=`rgba(255,170,90,${E*E*.22})`;g.fillRect(0,0,w,h)}
const dim2=bl?1-.55*ss(PC+.04,PC+.4,P):1;
A.forEach(a=>{const[ax,ay]=P2(a.x,a.y),pre=P<a.tF,dt=P-a.tF;g.globalAlpha=dim2;
const cg=g.createRadialGradient(ax,ay,0,ax,ay,cl);cg.addColorStop(0,`rgba(56,189,248,${pre?.22:.07})`);cg.addColorStop(1,'rgba(56,189,248,0)');g.fillStyle=cg;g.beginPath();g.arc(ax,ay,cl,0,7);g.fill();
if(pre){g.lineWidth=1;for(let j=0;j<3;j++){const rot=j*1.047,t=P*70*(1+j*.3)+j*2,u1=Math.cos(t)*cl*.85,v1=Math.sin(t)*cl*.32;g.strokeStyle='rgba(125,211,252,.16)';g.beginPath();g.ellipse(ax,ay,cl*.85,cl*.32,rot,0,7);g.stroke();g.fillStyle='#bae6fd';g.beginPath();g.arc(ax+u1*Math.cos(rot)-v1*Math.sin(rot),ay+u1*Math.sin(rot)+v1*Math.cos(rot),2,0,7);g.fill()}
let sx=1,sy=1,wob=0;if(P>=a.tA){wob=ss(a.tA,a.tF,P);const o=Math.abs(Math.sin((P-a.tA)*420));sx=1+.3*o*wob;sy=1-.15*o*wob;
const eg=g.createRadialGradient(ax,ay,rn*.3,ax,ay,rn*(2.6+wob));eg.addColorStop(0,`rgba(251,191,36,${.3+.5*wob})`);eg.addColorStop(1,'rgba(251,191,36,0)');g.fillStyle=eg;g.beginPath();g.arc(ax,ay,rn*3.6,0,7);g.fill();
if(P-a.tA<.012){g.strokeStyle=`rgba(255,255,255,${1-(P-a.tA)/.012})`;g.lineWidth=2;g.beginPath();g.arc(ax,ay,rn*(1.2+(P-a.tA)*150),0,7);g.stroke()}}
g.save();g.translate(ax,ay);g.scale(sx,sy);nuc(g,0,0,rn,-1);g.restore()}
else{g.globalCompositeOperation='lighter';
if(dt<.03){const k=1-dt/.03,wg=g.createRadialGradient(ax,ay,0,ax,ay,sc*.3*k+rn);wg.addColorStop(0,`rgba(255,250,230,${.9*k})`);wg.addColorStop(1,'rgba(255,160,60,0)');g.fillStyle=wg;g.beginPath();g.arc(ax,ay,sc*.3*k+rn,0,7);g.fill()}
if(dt<.06){g.strokeStyle=`rgba(196,181,253,${1-dt/.06})`;g.lineWidth=3-dt*30;g.beginPath();g.arc(ax,ay,sc*(.05+dt*3),0,7);g.stroke()}
g.fillStyle='#fdba74';for(let j=0;j<14;j++){const an=j*.449+a.i,d=sc*dt*(1.2+(j%4)*.5);if(dt<.09){g.globalAlpha=dim2*(1-dt/.09);g.fillRect(ax+Math.cos(an)*d,ay+Math.sin(an)*d,2,2)}}
g.globalAlpha=dim2;g.globalCompositeOperation='source-over';
const sep=sc*(.035+.11*(1-Math.exp(-dt*28))+.06*dt)*(bl?1+.5*(xp-1):1);
g.save();g.translate(ax,ay);g.rotate(a.ang);const hg=g.createRadialGradient(0,0,0,0,0,sep+rn*1.6);hg.addColorStop(0,`rgba(251,146,60,${.4*Math.exp(-dt*9)})`);hg.addColorStop(1,'rgba(251,146,60,0)');g.fillStyle=hg;g.beginPath();g.arc(0,0,sep+rn*1.6,0,7);g.fill();nuc(g,0,0,rn,sep);g.restore()}
g.fillStyle='rgba(203,213,225,.8)';g.font='11px system-ui';g.textAlign='center';g.fillText(P<a.tA?'Pu-239':pre?'Pu-240*':'Xe + Zr',ax,ay+cl+12);g.globalAlpha=1});
g.globalCompositeOperation='source-over';
N.forEach(n=>{if(P<n.t0||P>=n.t1)return;const s=(P-n.t0)/(n.t1-n.t0),[X1,Y1]=P2(n.x0,n.y0),[X2,Y2]=P2(n.x1,n.y1),x=lerp(X1,X2,s),y=lerp(Y1,Y2,s),L=Math.hypot(X2-X1,Y2-Y1)||1,dx=(X2-X1)/L,dy=(Y2-Y1)/L,al=n.leak?1-s*s:1;
g.strokeStyle=`rgba(125,211,252,${.5*al})`;g.lineWidth=1.5;g.beginPath();for(let j=0;j<16;j++){const b=j*5,wv=Math.sin(j*.9-P*500)*4*(1-j/16),px=x-dx*b-dy*wv,py=y-dy*b+dx*wv;j?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();
g.globalAlpha=al;g.fillStyle='#f0f9ff';g.shadowColor='#38bdf8';g.shadowBlur=14;g.beginPath();g.arc(x,y,4.5,0,7);g.fill();g.shadowBlur=0;g.globalAlpha=1});
if(bl){const fa=.85*Math.exp(-(P-PC)/.012);if(fa>.01){g.fillStyle=`rgba(255,250,235,${fa})`;g.fillRect(0,0,w,h)}}}
/* ---------- MACRO : explosion à particules ---------- */
function spr(r,gg,b){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${r},${gg},${b},1)`);q.addColorStop(.5,`rgba(${r},${gg},${b},.45)`);q.addColorStop(1,`rgba(${r},${gg},${b},0)`);x.fillStyle=q;x.fillRect(0,0,64,64);return c}
const FI=[[255,250,230],[255,225,150],[255,180,70],[255,120,35],[220,70,20],[140,40,15]].map(c=>spr(...c)),SM=[[60,56,56],[105,92,86],[160,142,130]].map(c=>spr(...c)),DU=spr(125,100,76),WH=spr(235,245,255);
const CAP=mk(1100,()=>({th:R()*6.283,ph:R()*6.283,rr:Math.sqrt(R()),s:R(),v:R()})),STEM=mk(520,()=>({h:Math.pow(R(),.8),x:(R()-.5)*2,s:R(),v:R()})),SURGE=mk(280,()=>({d:R(),side:R()<.5?-1:1,s:.5+R()*.9,v:R(),y:R()}));
const CORE=mk(520,()=>{const a=R()*6.283,b=Math.acos(2*R()-1),r=Math.cbrt(R());return{x:Math.sin(b)*Math.cos(a)*r,y:Math.cos(b)*r,r,s:R(),v:R()}});
const SPARK=mk(200,()=>({a:Math.PI*(.06+.88*R()),v:.5+R()*1.6,t0:R()*.04,c:R()})),STAR=mk(70,()=>({x:R(),y:R()*.7,s:1+R()})),RAYS=mk(26,()=>({a:Math.PI*R(),w:.01+.03*R(),l:.6+.8*R()}));
let playing=false;
function macro(P){const{w,h}=dim[0],g=M,y0=h*.8,cx=w/2,k=Math.min(w,h*1.3),zp=.16*k/150,th=30.48*zp,bl=P>=PC,u=bl?(P-PC)/(1-PC):0,E=en(P),pu=Math.min(pulse(P),2.5);
const gl=bl?ss(0,.05,u)*(1-.55*ss(.3,1,u)):0,fR=k*(.012+.16*eo(u/.3)),cu=clamp((u-.04)/.96,0,1),head=y0-Math.max(fR*.75,th)-h*.44*Math.pow(cu,.62);
const amp=playing&&bl?9*Math.exp(-u/.05):0,now=performance.now();
g.save();g.fillStyle='#000';g.fillRect(0,0,w,h);if(amp>.1)g.translate(Math.sin(now*.09)*amp,Math.cos(now*.11)*amp*.6);
const sg=g.createLinearGradient(0,0,0,y0);sg.addColorStop(0,`rgb(${4+30*gl|0},${7+10*gl|0},18)`);sg.addColorStop(.6,`rgb(${11+80*gl|0},${24+30*gl|0},48)`);sg.addColorStop(1,`rgb(${60+190*gl|0},${55+80*gl|0},${70-30*gl|0})`);
g.fillStyle=sg;g.fillRect(-20,-20,w+40,y0+20);
g.fillStyle=`rgba(220,235,255,${.7*(1-ss(0,.03,u))*(1-E*.8)})`;STAR.forEach(s=>g.fillRect(s.x*w,s.y*y0,s.s,s.s));
g.save();g.beginPath();g.rect(-20,-20,w+40,y0+k*.012+20);g.clip();
if(bl){g.globalCompositeOperation='lighter';const br=k*(.35+.9*eo(u/.4)),ba=.6*Math.exp(-u/.12)+.28*(1-ss(.2,.9,u)),bg=g.createRadialGradient(cx,head,0,cx,head,br);bg.addColorStop(0,`rgba(255,215,150,${ba})`);bg.addColorStop(.4,`rgba(255,120,40,${ba*.4})`);bg.addColorStop(1,'rgba(255,60,10,0)');g.fillStyle=bg;g.fillRect(-20,-20,w+40,h+40);
if(u<.14){g.fillStyle=`rgba(255,240,210,${.22*(1-u/.14)})`;for(const r of RAYS){const L=k*r.l*(.4+u*4),oy=y0-fR*.5;g.beginPath();g.moveTo(cx,oy);g.lineTo(cx+Math.cos(r.a-r.w)*L,oy-Math.sin(r.a-r.w)*L);g.lineTo(cx+Math.cos(r.a+r.w)*L,oy-Math.sin(r.a+r.w)*L);g.fill()}}
g.globalCompositeOperation='source-over'}
const RR=k*(.02+.2*eo(cu*1.6)),aa=k*(.02+.085*eo(cu*1.4)),capA=ss(0,.1,u);
const fire=(img,x,y,r,a)=>{g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(img,x-r,y-r,r*2,r*2);g.globalCompositeOperation='source-over'};
if(u>.02){const sa=ss(.02,.12,u),top=head+aa*.4,sw=k*(.016+.03*eo(cu*1.2));
for(const p of STEM){const y=lerp(y0,top,p.h),fl=1+2.4*Math.pow(1-p.h,6),x=cx+p.x*sw*fl*(1+.35*Math.sin(p.v*30+u*14+p.h*6)),r=sw*(.9+.6*p.s)*fl*.9,T=clamp(.9-u*2-p.h*.2+p.v*.15,0,1);
g.globalAlpha=.3*sa;g.drawImage(SM[p.h>.6?1:0],x-r,y-r,r*2,r*2);if(T>.06)fire(FI[Math.min(5,(1-T)*6|0)],x,y,r,.3*sa*T)}}
const cap=pass=>{if(!bl)return;for(const p of CAP){const ph=p.ph+u*12+Math.sin(p.v*6)*.3,rho=RR+aa*Math.cos(ph)*p.rr,vt=aa*Math.sin(ph)*p.rr,dep=rho*Math.sin(p.th);if((dep>0)!==(pass==0))continue;
const X=cx+rho*Math.cos(p.th),Y=head-vt-dep*.2,r=aa*(.7+.6*p.s),T=clamp(.95-u*1.25-p.rr*.3+p.v*.2,0,1);
g.globalAlpha=.34*capA;g.drawImage(SM[vt>.35*aa?2:vt>-.3*aa?1:0],X-r,Y-r,r*2,r*2);if(T>.06)fire(FI[Math.min(5,(1-T)*6|0)],X,Y,r,.3*capA*T)}};
cap(0);
if(bl&&u<.9){const ca=1-ss(.3,.9,u);for(const p of CORE){const j=1+.12*Math.sin(p.v*9+u*40),X=cx+p.x*fR*j,Y=head+p.y*fR*j,r=fR*(.3+.35*p.s),T=clamp(1-u*2.4-p.r*.55+p.v*.15,0,1);fire(FI[Math.min(5,(1-T)*6|0)],X,Y,r,.4*ca)}}
cap(1);g.globalAlpha=1;
const sp=clamp(u/.6,0,1);if(bl&&sp<1){const Rs=k*.85*Math.pow(sp,.55),al=Math.pow(1-sp,1.3);g.globalCompositeOperation='lighter';
[[26,.12],[8,.35],[2.5,.9]].forEach(([lw,a])=>{g.strokeStyle=`rgba(210,235,255,${a*al})`;g.lineWidth=lw*(.4+1-sp);g.beginPath();g.arc(cx,y0,Rs,Math.PI,0);g.stroke()});
const wl=ss(.04,.14,u)*(1-ss(.3,.48,u));if(wl>.01)for(let i=0;i<120;i++){const th=Math.PI*i/119,r=k*.03*(.6+Math.sin(i*12.9)*.5+.5);g.globalAlpha=.3*wl;g.drawImage(WH,cx+Rs*.97*Math.cos(th)-r,y0-Rs*.97*Math.sin(th)-r,r*2,r*2)}
g.globalAlpha=1;g.globalCompositeOperation='source-over'}
if(bl){g.globalCompositeOperation='lighter';g.lineWidth=1.5;for(const p of SPARK){const tau=(u-p.t0)*3.2;if(tau<=0)continue;const pos=t=>[cx+Math.cos(p.a)*p.v*k*.5*t,y0-Math.sin(p.a)*p.v*k*.5*t+k*.55*t*t],[x,y]=pos(tau),[x2,y2]=pos(Math.max(0,tau-.06));if(y>y0)continue;g.strokeStyle=`rgba(255,${150+p.c*90|0},70,${(1-ss(.05,.5,u))*.9})`;g.beginPath();g.moveTo(x2,y2);g.lineTo(x,y);g.stroke()}g.globalCompositeOperation='source-over'}
g.restore();
const lit=`rgb(${12+60*gl|0},${11+28*gl|0},${12+10*gl|0})`,gg=g.createLinearGradient(0,y0-16,0,h);gg.addColorStop(0,lit);gg.addColorStop(1,'#060607');g.fillStyle=gg;g.beginPath();g.moveTo(-20,h);g.lineTo(-20,y0);for(let x=-20;x<=w+20;x+=12)g.lineTo(x,y0+2-Math.min(1,Math.abs(x-cx)/(w*.22))*(9*(.5+.5*Math.sin(x*.011+1))+5*Math.sin(x*.037)));g.lineTo(w+20,h);g.fill();
if(u>.02){const ext=k*.55*eo(u/.8),sa=ss(.02,.12,u)*(1-.4*ss(.6,1,u));for(const p of SURGE){const x=cx+p.side*(p.d*ext+k*.02),y=y0-k*(.01+.03*Math.sqrt(p.d)*p.y*(.6+.4*Math.sin(p.v*9+u*8))),r=k*.05*p.s*(.5+p.d);g.globalAlpha=.3*(1-p.d*.6)*sa;g.drawImage(DU,x-r,y-r,r*2,r*2)}g.globalAlpha=1}
if(!bl){const bw=10.7*zp,tw=bw*.5,yb=y0+2,yt=y0-th,NP=6;g.strokeStyle='#aab6c6';g.lineWidth=1;g.beginPath();
for(let i=0;i<NP;i++){const ya=lerp(yb,yt,i/NP),yc=lerp(yb,yt,(i+1)/NP),wa=lerp(bw,tw,i/NP)/2,wc=lerp(bw,tw,(i+1)/NP)/2;g.moveTo(cx-wa,ya);g.lineTo(cx+wc,yc);g.moveTo(cx+wa,ya);g.lineTo(cx-wc,yc);g.moveTo(cx-wc,yc);g.lineTo(cx+wc,yc)}
g.moveTo(cx-bw/2,yb);g.lineTo(cx-tw/2,yt);g.moveTo(cx+bw/2,yb);g.lineTo(cx+tw/2,yt);g.stroke();
g.fillStyle='#7b8594';g.fillRect(cx-tw*.9,yt-1,tw*1.8,1.5);g.fillStyle='#6b7480';g.fillRect(cx-2.5*zp,yt-1-3.5*zp,5*zp,3.5*zp);g.fillStyle='#1b222c';g.fillRect(cx-2.5*zp,yt-1-3.5*zp,1.2*zp,3.5*zp);
}
if(!bl||P<PC+.05){const fd=1-ss(PC,PC+.05,P),pr=8+46*E*E+pu*4,pg=g.createRadialGradient(cx,y0-th,0,cx,y0-th,pr);pg.addColorStop(0,`rgba(255,235,200,${Math.min(1,E*1.3+.1+pu*.15)*fd})`);pg.addColorStop(1,'rgba(255,140,60,0)');g.globalCompositeOperation='lighter';g.fillStyle=pg;g.beginPath();g.arc(cx,y0-th,pr,0,7);g.fill();g.globalCompositeOperation='source-over';
}
g.restore();
const fa=bl?.95*Math.exp(-u/.014):Math.pow(E,6)*.35;if(fa>.01){g.fillStyle=`rgba(255,250,235,${Math.min(1,fa)})`;g.fillRect(0,0,w,h)}}
/* ---------- Horloge commune, pédagogie, contrôles ---------- */
const T0=6e-8,rT=P=>P<PC?P/PC*T0:T0*Math.pow(30/T0,(P-PC)/(1-PC)),fmt=s=>s<1e-6?(s*1e9).toFixed(0)+' ns':s<1e-3?(s*1e6).toFixed(1)+' µs':s<1?(s*1e3).toFixed(1)+' ms':s.toFixed(1)+' s';
const nu=(a,z,s)=>`<span class="nu"><span class="sc"><i>${a}</i><i>${z}</i></span>${s}</span>`;
$('eq').innerHTML=[['e1',nu(239,94,'Pu')],'+',['e2',nu(1,0,'n')],'→',['e3',nu(240,94,'Pu*')],'→',['e4',nu(134,54,'Xe')+' + '+nu(103,40,'Zr')],'+',['e5','3 '+nu(1,0,'n')],'+',['e6','≈ 200 MeV']].map(x=>typeof x=='string'?`<span class="op">${x}</span>`:`<span class="t" id="${x[0]}">${x[1]}</span>`).join('');
const PH=[[0,'Phase 1 — Un neutron arrive','Un neutron lent se dirige vers un noyau de plutonium-239. Côté macro, le dispositif repose au sommet d’une tour d’acier de 30,5 m (100 pieds), comme à Trinity. Tour et boule de feu sont à la même échelle ; la tour sera vaporisée.'],
[.07,'Phase 2 — Capture : noyau composé ²⁴⁰Pu*','Le noyau absorbe le neutron et devient du ²⁴⁰Pu* excité. Il vibre et se déforme comme une goutte de liquide.'],
[.12,'Phase 3 — Scission du premier noyau','La répulsion électrostatique l’emporte : le noyau se casse en deux fragments (ici ¹³⁴Xe et ¹⁰³Zr) et libère 3 neutrons. Sur les ≈ 200 MeV, la majeure partie est l’énergie cinétique des fragments, qui chauffe la matière.'],
[.2,'Phase 4 — Réaction en chaîne','Chaque neutron peut toucher un voisin : 1 → 2 → 4… Certains s’échappent. L’énergie libérée double à chaque génération (~10 ns), donc presque tout est libéré dans les dernières. Le point lumineux macro grossit au rythme des fissions.'],
[PC,'Phase 5 — Flash et boule de feu','Le dernier maillon libère l’énergie en quelques dizaines de ns : flash aveuglant, matière vaporisée à des millions de degrés. Les deux vues montrent exactement le même instant.'],
[.45,'Phase 6 — Onde de choc et nuage de Wilson','Une onde de choc sphérique file plus vite que le son. L’air comprimé puis détendu se condense en un dôme blanc éphémère. Le temps défile désormais sur une échelle logarithmique.'],
[.62,'Phase 7 — La colonne monte','La boule de feu, plus légère que l’air, s’élève comme une montgolfière et aspire poussières et débris : c’est le pied du champignon.'],
[.8,'Phase 8 — Le chapeau en champignon','L’anneau de gaz chaud s’enroule sur lui-même (vortex toroïdal) et forme le chapeau, pendant qu’un déferlement de poussière s’étale au sol.']];
function ui(P){const t='t = '+fmt(rT(P));$('t1').textContent=$('t2').textContent=t;
const fs=A.filter(a=>P>=a.tF),nn=N.filter(n=>P>=n.t0&&P<n.t1).length;$('st').textContent=`Fissions ${fs.length}/10 · Génération ${fs.length?Math.max(...fs.map(a=>a.g))+1:0} · Neutrons en vol ${nn} · Énergie ${Math.round(en(P)*100)} %`;
$('zl').textContent='×'+(+zs.value).toFixed(1);
['e1','e2','e3','e4','e5','e6'].forEach(i=>$(i).className='t');const on=(i,c)=>$(i).classList.add(c);
if(P<.07){on('e1','a');on('e2','c')}else if(P<.12)on('e3','a');else if(P<PC){on('e4','g');on('e5','c');on('e6','v')}else{on('e6','v');on('e5','c')}
let ph=PH[0];PH.forEach(p=>{if(P>=p[0])ph=p});$('pt').textContent=ph[1];$('pd').textContent=ph[2]}
let P=0,spd=1,last=0;const DUR=32,bp=$('bp'),tl=$('tl');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches?.35:1;
function flash(P){const d=P-PC;let o=0;if(P>=PC-.002)o=P<PC?ss(PC-.002,PC,P):d<.008?1:.7*Math.exp(-(d-.008)/.012)+.3*Math.exp(-(d-.008)/.05);$('fl').style.opacity=o*RM}
function loop(ts){const dt=Math.min(last?(ts-last)/1000:0,.1);last=ts;if(playing){P+=dt*spd/DUR;if(P>=1){P=1;playing=false;bp.textContent='Lire'}tl.value=P}macro(P);micro(P);flash(P);ui(P);requestAnimationFrame(loop)}
bp.onclick=()=>{if(P>=1)P=0;playing=!playing;bp.textContent=playing?'Pause':'Lire'};
$('br').onclick=()=>{P=0;tl.value=0;playing=true;bp.textContent='Pause'};
tl.oninput=()=>{P=+tl.value};
[.25,.5,1,2].forEach(s=>{const b=document.createElement('button');b.className='b'+(s==1?' on':'');b.textContent='×'+String(s).replace('.',',');b.onclick=()=>{spd=s;[...$('sp').children].forEach(c=>c.classList.remove('on'));b.classList.add('on')};$('sp').appendChild(b)});
[[0,'Approche'],[.07,'Capture'],[.12,'Fission'],[.2,'Chaîne'],[PC,'Flash'],[.45,'Onde'],[.62,'Colonne'],[.8,'Champignon']].forEach(([v,n])=>{const s=document.createElement('span');s.textContent=n;s.onclick=()=>{P=v;tl.value=v};$('mk').appendChild(s)});
addEventListener('keydown',e=>{if(e.code=='Space'){e.preventDefault();bp.click()}});
$('fw').textContent='⚠ Flash blanc plein écran à ≈ '+Math.round(PC*DUR)+' s (×1)';resize();requestAnimationFrame(loop);
