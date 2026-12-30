document.addEventListener('DOMContentLoaded',()=>{
 const groups=[...document.querySelectorAll('.project-group')];
 const buttons=[...document.querySelectorAll('[data-filter]')];

 function filter(key){groups.forEach(g=>{g.hidden=key!=='all'&&g.dataset.category!==key;if(g.hidden)g.querySelectorAll('video').forEach(v=>v.pause())});}
 buttons.forEach(b=>{b.setAttribute('aria-pressed',String(b.classList.contains('active')));b.addEventListener('click',()=>{buttons.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});filter(b.dataset.filter)})});
 const videos=[...document.querySelectorAll('video')];videos.forEach(v=>v.addEventListener('play',()=>videos.forEach(x=>{if(x!==v)x.pause()})));
});
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('video').forEach(v=>{const shell=document.createElement('div');shell.className='video-shell';v.before(shell);shell.append(v);const b=document.createElement('button');b.type='button';b.className='video-play';b.setAttribute('aria-label',(v.getAttribute('aria-label')||'')+' — '+"Воспроизвести видео");const icon=document.createElement('span');icon.className='play-icon';icon.setAttribute('aria-hidden','true');b.append(icon,document.createTextNode(v.classList.contains('showreel-video')?"Смотреть шоурил · 0:47":"Смотреть"));shell.append(b);b.addEventListener('click',()=>{v.play().catch(()=>{b.hidden=false})});v.addEventListener('play',()=>{b.hidden=true});v.addEventListener('ended',()=>{b.hidden=false});});});