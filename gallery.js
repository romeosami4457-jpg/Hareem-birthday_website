(function(){
const g=document.getElementById('grid');if(!g)return;
const imgs=['h1','h2','h3','h4','h5','h6'].map(n=>'assets/images/'+n+'.jpg');
g.innerHTML=imgs.map((s,i)=>`<div class="card" data-i="${i}"><img src="${s}" alt="Hareem, photo ${i+1}" loading="lazy"></div>`).join('');
const lb=document.getElementById('lb'),li=lb.querySelector('img');let k=0;
const show=n=>{k=(n+imgs.length)%imgs.length;li.src=imgs[k];lb.classList.add('on')};
g.addEventListener('click',e=>{const c=e.target.closest('.card');if(c)show(+c.dataset.i)});
lb.querySelector('.prev').onclick=e=>{e.stopPropagation();show(k-1)};
lb.querySelector('.nx').onclick=e=>{e.stopPropagation();show(k+1)};
lb.onclick=e=>{if(e.target===lb||e.target.classList.contains('x'))lb.classList.remove('on')};
let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX);lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(k+(d<0?1:-1))});
g.addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();
 const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${px*18}deg) rotateX(${-py*18}deg) scale(1.05)`});
g.addEventListener('pointerout',e=>{const c=e.target.closest('.card');if(c)c.style.transform=''});
})();
