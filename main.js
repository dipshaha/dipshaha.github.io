const menu=document.querySelector('#menu'),nav=document.querySelector('nav');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.textContent=open?'Close':'Menu';
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const links=[...nav.children];
function highlight(){
  let current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<150).pop();
  if(innerHeight+scrollY>=document.body.scrollHeight-2)current=links.at(-1);
  links.forEach(a=>a.classList.toggle('active',a===current));
}
addEventListener('scroll',highlight);highlight();
let collapsed=[];
onbeforeprint=()=>{collapsed=[...document.querySelectorAll('details:not([open])')];collapsed.forEach(e=>e.open=true)};
onafterprint=()=>collapsed.forEach(e=>e.open=false);

// Project a pair of smooth peaks onto an isometric wire mesh.
const c=document.querySelector('canvas').getContext('2d');
c.scale(2,2);
function point(x,y){
  const z=205*Math.exp(-((x+.24)**2*5+(y+.19)**2*4.8))+114*Math.exp(-((x-.58)**2*8+(y-.42)**2*7))-68*Math.exp(-((x+.48)**2*6+(y-.55)**2*8));
  return [325+156*x-132*y,300+66*x+78*y-z];
}
function line(points,color,width,fill){
  c.beginPath();points.forEach(p=>c.lineTo(...p));
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  c.lineWidth=width;c.strokeStyle=color;c.stroke();
}
c.setLineDash([4,5]);
for(let t=-1;t<=1;t+=.25){
 line([[193+156*t,403+66*t],[457+156*t,247+66*t]],'#a8bdde',1);
 line([[169-132*t,259+78*t],[481-132*t,391+78*t]],'#a8bdde',1);
}
c.setLineDash([]);
for(let i=0;i<46;i++)for(let j=0;j<46;j++){
 let x=i/23-1,y=j/23-1,d=1/23;
 line([point(x,y),point(x+d,y),point(x+d,y+d),point(x,y+d)],'#275bb0',.85,'#eaf3ff');
}
const color='#da602c';
line(Array.from({length:161},(_,i)=>point(i/80-1,-.19)),color,2.6);
const [x,y]=point(-.24,-.19);
line([[x,y],[x+52,y-25],[x+118,y-25]],color,1.3);
c.fillStyle=color;c.beginPath();c.arc(x,y,5,0,7);c.fill();
c.fillStyle='#245498';c.font='italic 21px Georgia';
c.fillText('f (x, y)',x+61,y-32);c.fillText('x',486,412);c.fillText('y',137,420);
