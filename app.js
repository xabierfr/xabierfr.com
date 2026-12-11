const books = [...document.querySelectorAll('.project-title-link')];
const dialog = document.querySelector('#project');
const reader = document.querySelector('.reader');
const flying = document.querySelector('.flying-book');
const pages = document.querySelector('.opening-pages');
const closeButton = document.querySelector('#close-project');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0, sequence = 0, busy = false;

function pauseVideo() { document.querySelectorAll('.reader video').forEach(video => video.pause()); }

const reviewBooks=readingCollection;
let reviewMode=false;
const reviewTriggers=[...document.querySelectorAll('[data-review]')];
const backButton=document.querySelector('#back-to-projects'),nextButton=document.querySelector('#next-project');
function activeTrigger(){return reviewMode?reviewTriggers[current]:books[current];}
function setArt(element,index){
 element.classList.toggle('review-art',reviewMode);
 element.style.backgroundImage='none';
 element.innerHTML=reviewMode?'<img src="assets/reading-'+reviewBooks[index].key+'.'+(reviewBooks[index].extension||'png')+'" alt="">':'';
}
function populate(index) {
  pauseVideo();
  current = index;
  const p = reviewMode?{...reviewBooks[index],description:reviewBooks[index].author,color:'#ebe5d8',ink:'#282823',content:'<section class="review-copy"><p>Your review will appear here.</p></section>'}:projects[index];
  document.querySelector('#project-title').textContent = p.title;
  document.querySelector('#project-description').textContent = p.description;
  document.querySelector('#project-content').innerHTML = p.content;
  document.querySelector('#next-project').setAttribute('aria-label', `Open ${projects[(index + 1) % projects.length].title}`);
  document.querySelector('#next-project').innerHTML = `${projects[(index + 1) % projects.length].title} <span aria-hidden="true">&#8594;</span>`;
  dialog.style.setProperty('--accent', p.color);
  dialog.style.setProperty('--ink', p.ink);
  setArt(flying.querySelector('.book-art'), index);
  nextButton.hidden=reviewMode;
  backButton.innerHTML=reviewMode?'Back to the reading list <span aria-hidden="true">&#8599;</span>':'Back to the projects <span aria-hidden="true">&#8599;</span>';
  closeButton.setAttribute('aria-label',reviewMode?'Close review and return to reading list':'Close project and return to projects');

  reader.scrollTop = 0;
  document.title = `${p.title} / xabierfr`;
}
async function animate(element, frames, options) {
  try { await element.animate(frames, { fill: 'forwards', ...options }).finished; } catch {}
}
function clearAnimations() { dialog.getAnimations({subtree:true}).forEach(a => a.cancel()); }
function flightGeometry(index) {
  const book = reviewMode?reviewTriggers[index]:books[index];
  const r = book.getBoundingClientRect();
  const style = getComputedStyle(book);
  // A rotated bounding box includes extra width; use the actual artwork size.
  const width = parseFloat(style.width), height = parseFloat(style.height);
  const left = r.left + (r.width - width) / 2;
  const top = r.top + (r.height - height) / 2;
  Object.assign(flying.style, {left:`${left}px`,top:`${top}px`,width:`${width}px`,height:`${height}px`});
  return {x: innerWidth/2-left-width/2, y:innerHeight/2-top-height/2, scale:Math.min(1.35, innerHeight*.74/height)};
}
async function openProject(index,isReview=false) {
  if (busy || dialog.open) return;
  reviewMode=isReview;
  busy = true;
  const token = ++sequence;
  populate(index);
  dialog.showModal();
  document.body.style.overflow='hidden';
  activeTrigger().classList.add('selected');
  if (!reduced.matches && reviewMode) {
    const g = flightGeometry(index);
    const center=`translate(${g.x}px,${g.y}px) scale(${g.scale})`;
    await animate(flying,[{transform:'translate(0,0) rotate(0deg)'},{transform:'translate(0,-28px) rotate(-4deg)',offset:.24},{transform:`${center} rotate(0deg)`}],{duration:540,easing:'steps(7,end)'});
    if(token!==sequence)return;
    await Promise.all([
      animate(flying,[{transform:center,opacity:1},{transform:center,opacity:0}],{duration:390,easing:'steps(5,end)'}),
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
  if(wasReading && !reduced.matches && reviewMode){
    const g=flightGeometry(current);
    await animate(flying,[{transform:`translate(${g.x}px,${g.y}px) scale(${g.scale}) rotate(-5deg)`,opacity:1},{transform:'translate(0,-18px) rotate(2deg)',opacity:1,offset:.8},{transform:'translate(0,0) rotate(0deg)',opacity:1}],{duration:460,easing:'steps(6,end)'});
  }
  if(token!==sequence)return;
  clearAnimations();
  [...books,...reviewTriggers].forEach(b=>b.classList.remove('selected'));
  dialog.close();
  document.body.style.overflow='';
  document.title='xabierfr';
  busy=false;
  activeTrigger().focus({preventScroll:true});
}
books.forEach((book,index)=>book.addEventListener('click',()=>openProject(index)));
// Short book takeaways use plain captions in reading-takeaways.js.
// The full review reader is retained for a future return to long reviews.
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
