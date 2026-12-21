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
