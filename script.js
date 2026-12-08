const menuToggle=document.getElementById('menuToggle');
const menu=document.getElementById('menu');
menuToggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuToggle.classList.toggle('active',open);menuToggle.setAttribute('aria-label',open?'Close menu':'Open menu')});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.classList.remove('open');menuToggle.classList.remove('active')}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const progress=document.getElementById('progress');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const art=document.getElementById('heroArt');
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5)*12;const y=(e.clientY/innerHeight-.5)*12;art.style.transform=`translate3d(${x}px,${y}px,0)`},{passive:true});
}
