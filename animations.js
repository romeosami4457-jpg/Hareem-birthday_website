(function(){
const A=window.A={};
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.45,metalness:.08},o||{}));
A.tween=(d,f,done)=>{const t0=performance.now();(function s(n){const p=Math.min(1,(n-t0)/d);f(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2);p<1?requestAnimationFrame(s):done&&done()})(t0)};
A.stage=(cam)=>{if(!window.THREE)return null;try{
 const host=document.getElementById('stage3d');const r=new THREE.WebGLRenderer({antialias:true,alpha:true});
 r.setPixelRatio(Math.min(devicePixelRatio,2));host.appendChild(r.domElement);
 const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(45,1,.1,100);
 s.add(new THREE.HemisphereLight(0xffffff,0xffb6cc,.95));
 const d=new THREE.DirectionalLight(0xfff0f5,1.1);d.position.set(3,6,4);s.add(d);
 const p=new THREE.PointLight(0xff9ec0,.9,25);p.position.set(-3,2,3);s.add(p);
 const fn=[];const size=()=>{const w=host.clientWidth,h=host.clientHeight;r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix();
  const k=Math.max(1,1.15/c.aspect);c.position.set(cam[0],cam[1]*k,cam[2]*k);c.lookAt(0,cam[3]||1,0)};
 addEventListener('resize',size);size();const ck=new THREE.Clock();
 (function loop(){requestAnimationFrame(loop);const t=ck.getElapsedTime();fn.forEach(f=>f(t));r.render(s,c)})();
 return{s,c,r,on:f=>fn.push(f),host}}catch(e){return null}};
A.petals3d=(st,n)=>{const g=new THREE.SphereGeometry(.12,10,8),ms=[0xffb6cb,0xff8fb1,0xffe0ea].map(c=>M(c,{roughness:.6}));const a=[];
 for(let i=0;i<(n||36);i++){const m=new THREE.Mesh(g,ms[i%3]);m.scale.set(1,.15,1.5);m.position.set((Math.random()-.5)*9,Math.random()*8-2,(Math.random()-.5)*5);m.userData={v:.4+Math.random()*.6,p:Math.random()*6};st.s.add(m);a.push(m)}
 st.on(t=>a.forEach(m=>{m.position.y-=m.userData.v*.012;m.position.x+=Math.sin(t+m.userData.p)*.004;m.rotation.x=t+m.userData.p;m.rotation.z=t*.7;if(m.position.y<-3)m.position.y=6}))};
A.sparkles=(st,n,col)=>{const pos=new Float32Array(n*3);for(let i=0;i<n*3;i++)pos[i]=(Math.random()-.5)*(i%3==1?7:9);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const p=new THREE.Points(g,new THREE.PointsMaterial({color:col||0xffe2a8,size:.07,transparent:true,opacity:.9}));st.s.add(p);st.on(t=>{p.rotation.y=t*.04;p.material.opacity=.6+Math.sin(t*2)*.3})};
A.giftBox=(body,rib)=>{const g=new THREE.Group();
 const b=new THREE.Mesh(new THREE.BoxGeometry(2,1.4,2),M(body));b.position.y=.7;g.add(b);
 const r1=new THREE.Mesh(new THREE.BoxGeometry(.4,1.42,2.03),M(rib,{roughness:.25,metalness:.2}));r1.position.y=.7;g.add(r1);
 const r2=r1.clone();r2.rotation.y=Math.PI/2;g.add(r2);
 const lid=new THREE.Group();lid.position.set(0,1.4,-1.1);
 const t=new THREE.Mesh(new THREE.BoxGeometry(2.2,.42,2.2),M(body));t.position.set(0,.21,1.1);lid.add(t);
 const l1=new THREE.Mesh(new THREE.BoxGeometry(.4,.44,2.22),M(rib,{roughness:.25,metalness:.2}));l1.position.set(0,.21,1.1);lid.add(l1);
 const l2=l1.clone();l2.rotation.y=Math.PI/2;l2.position.set(0,.21,1.1);lid.add(l2);
 for(const s of[-1,1]){const lp=new THREE.Mesh(new THREE.TorusGeometry(.38,.11,14,32),M(rib,{roughness:.25,metalness:.2}));lp.position.set(s*.42,.62,1.1);lp.rotation.set(0,Math.PI/2+s*.3,0);lp.scale.set(1,1.3,1);lid.add(lp)}
 const kn=new THREE.Mesh(new THREE.SphereGeometry(.2,20,16),M(rib,{roughness:.25}));kn.position.set(0,.55,1.1);lid.add(kn);
 g.add(lid);g.lid=lid;
 g.glow=new THREE.PointLight(0xffc0d8,0,8);g.glow.position.set(0,1.2,0);g.add(g.glow);
 g.open=(done)=>{A.tween(1500,e=>{lid.rotation.x=-2.05*e;lid.position.y=1.4+.5*e;g.glow.intensity=5*e;g.position.y=.15*Math.sin(e*3)},done)};
 return g};
A.rose=(c)=>{const g=new THREE.Group();[[.2,c],[.15,0xff7aa6],[.1,0xe8507f]].forEach(([r,col],i)=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),M(col,{roughness:.55}));m.scale.set(1,.7,1);m.position.y=i*.05;g.add(m)});
 for(const a of[0,Math.PI]){const l=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),M(0x6fae7e));l.scale.set(1.6,.2,.8);l.position.set(Math.cos(a)*.22,-.05,Math.sin(a)*.22);l.rotation.y=-a;g.add(l)}return g};
/* scenes */
A.scenes={};
A.scenes.gift=(onOpen)=>{const st=A.stage([0,3.2,8,1.1]);if(!st)return null;const g=A.giftBox(0xf6a0bd,0xfff4f7);st.s.add(g);
 A.petals3d(st,40);A.sparkles(st,140);st.on(t=>{g.rotation.y=Math.sin(t*.6)*.5+.4;g.position.y=g.userData.o?g.position.y:Math.sin(t*1.5)*.08});
 return{g,open:()=>{g.userData.o=1;g.open(onOpen)},st}};
A.scenes.hero=()=>{const st=A.stage([0,1,9,.5]);if(!st)return;A.sparkles(st,160);A.petals3d(st,24);
 const cols=[0xff9bbb,0xffc6d8,0xf4a8a0,0xffffff,0xe8799b,0xf6b9d0];
 for(let i=0;i<9;i++){const b=new THREE.Group();const m=new THREE.Mesh(new THREE.SphereGeometry(.55,24,20),M(cols[i%6],{roughness:.15,metalness:.25}));m.scale.y=1.2;b.add(m);
  const k=new THREE.Mesh(new THREE.ConeGeometry(.08,.14,8),M(cols[i%6]));k.position.y=-.68;k.rotation.x=Math.PI;b.add(k);
  const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,-.75,0),new THREE.Vector3(.1,-1.6,0),new THREE.Vector3(-.05,-2.4,0)]),new THREE.LineBasicMaterial({color:0xffffff}));b.add(l);
  const sx=i%2?1:-1;b.position.set(sx*(2.2+Math.random()*1.8),(Math.random()*4)-1,-2-Math.random()*2.5);b.userData={p:Math.random()*6,y:b.position.y};st.s.add(b);
  st.on(t=>{b.position.y=b.userData.y+Math.sin(t*.7+b.userData.p)*.5;b.rotation.z=Math.sin(t+b.userData.p)*.08})}
 for(let i=0;i<5;i++){const r=A.rose(i%2?0xff8fb1:0xf15f8d);r.position.set(-3+i*1.5,-2.4,-1);r.scale.setScalar(1.4);st.s.add(r);st.on(t=>r.rotation.y=t*.4+i)}};
A.scenes.cake=(onBlow)=>{const st=A.stage([0,3.6,8.5,1.3]);if(!st)return null;A.petals3d(st,22);const g=new THREE.Group();st.s.add(g);
 const plate=new THREE.Mesh(new THREE.CylinderGeometry(2.3,2.3,.14,48),M(0xe3b59d,{metalness:.7,roughness:.25}));plate.position.y=-.07;g.add(plate);
 const pearl=M(0xfffaf5,{metalness:.3,roughness:.15}),lay=[[1.7,.8,.4,0xffc4d6],[1.25,.75,1.175,0xf9a8c4],[.85,.7,1.9,0xffe6ee]];
 lay.forEach(([r,h,y,c],i)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,56),M(c,{roughness:.9}));m.position.y=y;g.add(m);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(r,.09,12,56),M(0xfffafc,{roughness:.8}));rim.rotation.x=Math.PI/2;rim.position.y=y+h/2;g.add(rim);
  const n=Math.round(r*15);for(let k=0;k<n;k++){const a=k/n*6.283;const p=new THREE.Mesh(new THREE.SphereGeometry(.065,12,10),pearl);p.position.set(Math.cos(a)*(r+.03),y-h/2+.08,Math.sin(a)*(r+.03));g.add(p)}
  const m2=Math.round(r*9);for(let k=0;k<m2;k++){const a=k/m2*6.283;const d=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),M(0xfffafc,{roughness:.8}));d.position.set(Math.cos(a)*r*.97,y+h/2-.12,Math.sin(a)*r*.97);d.scale.y=1.6;g.add(d)}});
 for(let k=0;k<6;k++){const a=k/6*6.283,r=A.rose(k%2?0xff7aa6:0xf15f8d);r.position.set(Math.cos(a)*1.25,1.62,Math.sin(a)*1.25);g.add(r)}
 const fl=[],cc=[0xffffff,0xffb3c9];const L=new THREE.PointLight(0xffb060,1.4,6);L.position.set(0,3.2,0);g.add(L);
 for(let k=0;k<5;k++){const a=k/5*6.283,x=Math.cos(a)*.42,z=Math.sin(a)*.42;
  const c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.55,12),M(cc[k%2]));c.position.set(x,2.5,z);g.add(c);
  const f=new THREE.Mesh(new THREE.SphereGeometry(.075,12,10),new THREE.MeshBasicMaterial({color:0xffc94a}));f.scale.y=1.9;f.position.set(x,2.9,z);g.add(f);fl.push(f)}
 let lit=1,drag=0,vy=.004,sx=0,moved=0;
 st.on(t=>{fl.forEach((f,i)=>{f.visible=!!lit;f.scale.y=1.9+Math.sin(t*14+i*2)*.35;f.scale.x=1+Math.sin(t*11+i)*.12});L.intensity=lit?1.2+Math.sin(t*13)*.3:0;
  if(!drag)g.rotation.y+=vy;g.position.y=-.2+Math.sin(t)*.05});
 const h=st.host.parentNode;addEventListener('pointerdown',e=>{if(e.target.closest('a,button,#music,.nav'))return;drag=1;sx=e.clientX;moved=0});
 addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-sx;sx=e.clientX;moved+=Math.abs(d);g.rotation.y+=d*.01});
 addEventListener('pointerup',()=>{if(!drag)return;drag=0;if(moved<8&&lit){lit=0;onBlow&&onBlow()}});
 return{relight:()=>{lit=1}}};
A.scenes.surprise=(onOpen)=>{const st=A.stage([0,3,8,1.1]);if(!st)return null;const g=A.giftBox(0xe3b09a,0xffffff);st.s.add(g);A.sparkles(st,160,0xffd9a0);A.petals3d(st,20);
 st.on(t=>{g.rotation.y=g.userData.o?g.rotation.y:Math.sin(t*.8)*.6;if(!g.userData.o){g.position.y=Math.sin(t*2)*.1;g.rotation.z=Math.sin(t*6)*.015}});
 return{open:()=>{if(g.userData.o)return;g.userData.o=1;g.open(onOpen)}}};
/* 2D effects */
A.fx=(()=>{const c=document.getElementById('cv');if(!c)return{};const x=c.getContext('2d');let W,H,ps=[],on=0;const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
 const col=['#ff8fb1','#ffd1e0','#fff','#e3b09a','#f15f8d','#ffe08a'];
 function loop(){x.clearRect(0,0,W,H);ps=ps.filter(p=>p.l>0);ps.forEach(p=>{p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=p.f;p.l--;p.r+=p.vr;x.save();x.globalAlpha=Math.min(1,p.l/30);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;
  if(p.t)x.fillRect(-p.s,-p.s/2,p.s*2,p.s);else{x.beginPath();x.arc(0,0,p.s/2,0,7);x.fill()}x.restore()});
  if(ps.length||on)requestAnimationFrame(loop);else x.clearRect(0,0,W,H)}
 const go=()=>{if(!on&&ps.length<5)requestAnimationFrame(loop)};
 return{confetti(n){for(let i=0;i<(n||140);i++)ps.push({x:W/2+(Math.random()-.5)*60,y:H*.6,vx:(Math.random()-.5)*14,vy:-8-Math.random()*12,g:.28,f:.99,l:170+Math.random()*80,s:4+Math.random()*5,r:0,vr:Math.random()*.3-.15,c:col[Math.random()*6|0],t:1});go()},
  burst(px,py,n){const cc=col[Math.random()*6|0];for(let i=0;i<(n||70);i++){const a=Math.random()*6.283,s=2+Math.random()*5;ps.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.05,f:.97,l:70+Math.random()*30,s:3,r:0,vr:0,c:cc,t:0})}go()},
  fireworks(){on=1;requestAnimationFrame(loop);const f=()=>{A.fx.burst(W*(.15+Math.random()*.7),H*(.12+Math.random()*.35),80);setTimeout(f,700+Math.random()*700)};f()}}})();
A.tilt=(el)=>{addEventListener('pointermove',e=>{const px=e.clientX/innerWidth-.5,py=e.clientY/innerHeight-.5;el.style.transform=`rotateY(${px*22}deg) rotateX(${-py*18}deg)`})};
})();
