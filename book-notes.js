// Short personal takeaways stay on the shelf. Add an optional `note` to a book in reading-data.js.
(()=>{
 const note=document.querySelector('#book-note'),close=note.querySelector('.book-note-close');
 const titles=new Map(readingCollection.map(book=>[book.key,book]));
 let anchor=null;
 const clear=()=>{if(anchor){anchor.classList.remove('note-selected');anchor.setAttribute('aria-expanded','false')}anchor=null};
 const dismiss=(returnFocus=false)=>{const previous=anchor;if(note.matches(':popover-open'))note.hidePopover();clear();if(returnFocus)previous?.focus({preventScroll:true})};
 function position(){
  if(!anchor||!note.matches(':popover-open'))return;
  const r=anchor.getBoundingClientRect(),pad=10;
  if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth){dismiss();return}
  // Use the unrotated paper dimensions so repeated scroll/resize events do not drift.
  note.style.setProperty('--note-width',Math.max(68,Math.min(92,anchor.offsetWidth*.98))+'px');
  const width=note.offsetWidth,height=note.offsetHeight;
  let x=r.left+r.width/2-width/2;
  let y=r.bottom-height+3;
  x=Math.max(pad,Math.min(x,innerWidth-width-pad));y=Math.max(pad,Math.min(y,innerHeight-height-pad));
  note.style.left=x+'px';note.style.top=y+'px';
 }
 document.querySelectorAll('[data-review]').forEach(button=>{
  const book=titles.get(button.dataset.review);if(!book)return;
  button.setAttribute('aria-label','Read note: '+book.title);
  button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','book-note');button.setAttribute('aria-expanded','false');
  button.addEventListener('click',()=>{
   if(anchor===button&&note.matches(':popover-open')){dismiss();return}
   dismiss();anchor=button;
   const seed=[...book.key].reduce((n,c)=>((n*31+c.charCodeAt(0))>>>0),7);
   note.dataset.fold=seed%2?'left':'right';
   note.style.setProperty('--note-angle',[-2,-1,1,2][seed%4]+'deg');
   note.style.setProperty('--paper-light',[.97,1,1.025][seed%3]);
   note.style.setProperty('--note-corner',[15,20,24][seed%3]+'px');
   note.style.setProperty('--note-paper',['#f5e8ab','#f0e5b6','#f3e8bf'][seed%3]);
   note.querySelector('#book-note-title').textContent=book.title;
   note.querySelector('.book-note-author').textContent=book.author;
   note.querySelector('.book-note-text').textContent=book.note||'A thought to keep.';
   note.querySelector('.book-note-placeholder').hidden=Boolean(book.note);
   anchor.classList.add('note-selected');anchor.setAttribute('aria-expanded','true');
   note.showPopover();position();
  });
 });
 close.addEventListener('click',()=>dismiss(true));
 note.addEventListener('toggle',event=>{if(event.newState==='closed')clear()});
 window.addEventListener('resize',position);
 window.addEventListener('scroll',position,true);
})();
