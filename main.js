import barba from '@barba/core';
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const fade=(el,from,to)=>reduced()?Promise.resolve():el.animate([{opacity:from},{opacity:to}],{duration:250,fill:'both'}).finished;
barba.init({preventRunning:true,transitions:[{name:'fade',leave:({current})=>fade(current.container,1,0),enter:({next})=>fade(next.container,0,1)}]});
barba.hooks.after(({next})=>{document.querySelector('#status').textContent='Barba transition completed: '+next.namespace; next.container.focus();});
document.querySelector('#status').textContent='Barba initialized';
