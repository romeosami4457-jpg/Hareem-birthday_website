(function(){
const a=new Audio('assets/music/birthday.mp3');a.loop=true;a.preload='auto';
a.volume=parseFloat(localStorage.hv||'.5');
const t=parseFloat(sessionStorage.mt||0);a.addEventListener('loadedmetadata',()=>{try{a.currentTime=t}catch(e){}});
const box=document.createElement('div');box.id='music';
box.innerHTML='<button id="mp" aria-label="Play or pause music">♪</button><button class="vol" id="mv" aria-label="Volume">🔊</button><input id="mr" type="range" min="0" max="1" step=".05" aria-label="Volume">';
document.body.appendChild(box);
const p=box.querySelector('#mp'),r=box.querySelector('#mr');r.value=a.volume;
const set=on=>{p.textContent=on?'❚❚':'♪'};
const play=()=>a.play().then(()=>{localStorage.mon='1';set(true)}).catch(()=>set(false));
p.onclick=()=>{if(a.paused)play();else{a.pause();localStorage.mon='0';set(false)}};
r.oninput=()=>{a.volume=r.value;localStorage.hv=r.value};
box.querySelector('#mv').onclick=()=>box.classList.toggle('open');
setInterval(()=>{if(!a.paused)sessionStorage.mt=a.currentTime},800);
window.addEventListener('pagehide',()=>{sessionStorage.mt=a.currentTime});
if(localStorage.mon==='1'){const go=()=>{play();['pointerdown','keydown'].forEach(e=>removeEventListener(e,go))};
 a.play().then(()=>set(true)).catch(()=>{['pointerdown','keydown'].forEach(e=>addEventListener(e,go,{once:true}))})}
window.HMusic={play};
})();
