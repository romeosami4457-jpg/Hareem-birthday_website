(function(){
const P=['index','welcome','gallery','memories','letter','cake','surprise','final'];
const L={index:'Begin',welcome:'Hello',gallery:'Album',memories:'Memories',letter:'Letter',cake:'Cake',surprise:'Surprise',final:'Finale'};
const cur=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
const i=Math.max(0,P.indexOf(cur));
window.go=u=>{document.body.classList.add('leaving');setTimeout(()=>{location.href=u},600)};
document.addEventListener('click',e=>{const a=e.target.closest('a[data-go]');if(a){e.preventDefault();go(a.getAttribute('href'))}});
if(i>0){const n=document.createElement('nav');n.className='nav';
 n.innerHTML=`<a data-go href="${P[i-1]}.html">‹ ${L[P[i-1]]}</a><div class="dots">${P.slice(1).map((p,k)=>`<i class="${k+1===i?'on':''}"></i>`).join('')}</div>`+
 (i<P.length-1?`<a data-go class="next" href="${P[i+1]}.html">${L[P[i+1]]} ›</a>`:`<a data-go class="next" href="index.html">Replay ↻</a>`);
 document.body.appendChild(n)}
// petals + hearts layer
const c=document.getElementById('petals');
if(c){const x=c.getContext('2d');let W,H;const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
 const N=innerWidth<500?22:36,ps=[];const cols=['#ffb6cb','#f78fb0','#ffd9e5','#f4c0a8','#ffffff'];
 const mk=(top)=>({x:Math.random()*W,y:top?-20:Math.random()*H,s:6+Math.random()*10,v:.4+Math.random()*.9,w:Math.random()*6,r:Math.random()*6,c:cols[Math.random()*5|0],h:Math.random()<.15});
 for(let k=0;k<N;k++)ps.push(mk());
 (function f(){x.clearRect(0,0,W,H);ps.forEach((p,k)=>{p.y+=p.v;p.w+=.02;p.x+=Math.sin(p.w)*.7;p.r+=.02;if(p.y>H+20)ps[k]=mk(1);
  x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=.8;x.beginPath();
  if(p.h){x.scale(p.s/12,p.s/12);x.moveTo(0,4);x.bezierCurveTo(-10,-4,-4,-12,0,-5);x.bezierCurveTo(4,-12,10,-4,0,4)}
  else x.ellipse(0,0,p.s*.5,p.s*.8*Math.abs(Math.cos(p.w))+1,0,0,7);x.fill();x.restore()});requestAnimationFrame(f)})()}
})();
