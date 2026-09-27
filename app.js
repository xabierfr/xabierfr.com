const books = [...document.querySelectorAll('.book')];
const dialog = document.querySelector('#project');
const reader = document.querySelector('.reader');
const flying = document.querySelector('.flying-book');
const pages = document.querySelector('.opening-pages');
const closeButton = document.querySelector('#close-project');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0, sequence = 0, busy = false;

function pauseVideo() { document.querySelector('#demo-player')?.pause(); }
function setArt(element, index) { element.style.setProperty('--position', `${index * 100 / 3}%`); }
function populate(index) {
  pauseVideo();
  current = index;
  const p = projects[index];
  document.querySelector('#project-title').textContent = p.title;
  document.querySelector('#project-description').textContent = p.description;
  document.querySelector('#project-content').innerHTML = p.content;
  document.querySelector('#next-project').setAttribute('aria-label', `Open ${projects[(index + 1) % projects.length].title}`);
  document.querySelector('#next-project').innerHTML = `${projects[(index + 1) % projects.length].title} <span aria-hidden="true">→</span>`;
  dialog.style.setProperty('--accent', p.color);
  dialog.style.setProperty('--ink', p.ink);
  setArt(flying.querySelector('.book-art'), p.art ?? index);

  reader.scrollTop = 0;
  document.title = `${p.title} / xabierfr`;
}
async function animate(element, frames, options) {
  try { await element.animate(frames, { fill: 'forwards', ...options }).finished; } catch {}
}
function clearAnimations() { dialog.getAnimations({subtree:true}).forEach(a => a.cancel()); }
function flightGeometry(index) {
  const r = books[index].getBoundingClientRect();
  Object.assign(flying.style, {left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:`${r.height}px`});
  return {x: innerWidth/2-r.left-r.width/2, y:innerHeight/2-r.top-r.height/2, scale:Math.min(1.35, innerHeight*.74/r.height)};
}
async function openProject(index) {
  if (busy || dialog.open) return;
  busy = true;
  const token = ++sequence;
  populate(index);
  dialog.showModal();
  document.body.style.overflow='hidden';
  books[index].classList.add('selected');
  if (!reduced.matches) {
    const g = flightGeometry(index);
    const center=`translate(${g.x}px,${g.y}px) scale(${g.scale})`;
    await animate(flying,[{transform:'translate(0,0) rotate(0deg)'},{transform:'translate(0,-28px) rotate(-4deg)',offset:.24},{transform:`${center} rotate(0deg)`}],{duration:540,easing:'steps(7,end)'});
    if(token!==sequence)return;
    await Promise.all([
      animate(flying,[{transform:center,opacity:1},{transform:`${center} rotateY(-110deg)`,opacity:0}],{duration:390,easing:'steps(5,end)'}),
      animate(pages,[{opacity:0,transform:'translate(-50%,-50%) scale(.55) rotateY(70deg)'},{opacity:1,transform:'translate(-50%,-50%) scale(1) rotateY(0deg)'}],{duration:390,easing:'steps(5,end)'})
    ]);
    if(token!==sequence)return;
    await animate(pages,[{opacity:1,transform:'translate(-50%,-50%) scale(1)'},{opacity:1,transform:'translate(-50%,-50%) scale(5)'}],{duration:230,easing:'steps(3,end)'});
  }
  if(token!==sequence)return;
  dialog.classList.add('reading');
  clearAnimations();
  busy=false;
  closeButton.focus({preventScroll:true});
  reader.scrollTop = 0;
  dialog.scrollTop = 0;
  requestAnimationFrame(() => { reader.scrollTop = 0; dialog.scrollTop = 0; });
}
async function closeProject() {
  if(!dialog.open)return;
  pauseVideo();
  const wasReading=dialog.classList.contains('reading');
  const token=++sequence;
  busy=true;
  clearAnimations();
  dialog.classList.remove('reading');
  if(wasReading && !reduced.matches){
    const g=flightGeometry(current);
    await animate(flying,[{transform:`translate(${g.x}px,${g.y}px) scale(${g.scale}) rotate(-5deg)`,opacity:1},{transform:'translate(0,-18px) rotate(2deg)',opacity:1,offset:.8},{transform:'translate(0,0) rotate(0deg)',opacity:1}],{duration:460,easing:'steps(6,end)'});
  }
  if(token!==sequence)return;
  clearAnimations();
  books.forEach(b=>b.classList.remove('selected'));
  dialog.close();
  document.body.style.overflow='';
  document.title='xabierfr';
  busy=false;
  books[current].focus({preventScroll:true});
}
books.forEach((book,index)=>book.addEventListener('click',()=>openProject(index)));
closeButton.addEventListener('click',closeProject);
document.querySelector('#back-to-projects').addEventListener('click',closeProject);
dialog.addEventListener('cancel',event=>{event.preventDefault();closeProject();});
document.querySelector('#next-project').addEventListener('click',()=>{
  if(busy)return;
  books[current].classList.remove('selected');
  populate((current+1)%projects.length);
  books[current].classList.add('selected');
  closeButton.focus({preventScroll:true});
  reader.scrollTop = 0;
  dialog.scrollTop = 0;
  requestAnimationFrame(() => { reader.scrollTop = 0; dialog.scrollTop = 0; });
});
