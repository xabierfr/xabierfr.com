// One plain caption at a time. Add each personal takeaway as `note` in reading-data.js.
(()=>{
 const books=new Map(readingCollection.map(book=>[book.key,book]));
 const buttons=[...document.querySelectorAll('[data-review]')];
 const touch=matchMedia('(hover:none)');
 let active=null,pinned=false;
 function hide(){if(active){active.classList.remove('caption-visible');active.setAttribute('aria-expanded','false')}active=null;pinned=false}
 function position(){
  if(!active)return;
  const caption=active.querySelector('.reading-caption');caption.style.setProperty('--caption-shift','0px');
  const r=caption.getBoundingClientRect();const shift=r.left<16?16-r.left:r.right>innerWidth-16?innerWidth-16-r.right:0;
  caption.style.setProperty('--caption-shift',shift+'px');
 }
 function show(button,pin=false){hide();active=button;pinned=pin;button.classList.add('caption-visible');button.setAttribute('aria-expanded','true');position()}
 buttons.forEach(button=>{
  const book=books.get(button.dataset.review);if(!book)return;
  const caption=button.querySelector('.reading-caption'),takeaway=document.createElement('span');
  caption.id='caption-'+book.key;takeaway.className='reading-takeaway';takeaway.id='takeaway-'+book.key;
  const text=book.note||'Your one- or two-line takeaway will appear here.';
  const emphasis=book.noteEmphasis,at=emphasis?text.indexOf(emphasis):-1;
  if(at>=0){
   const word=document.createElement('em');word.textContent=emphasis;
   takeaway.append(document.createTextNode(text.slice(0,at)),word,document.createTextNode(text.slice(at+emphasis.length)));
  }else takeaway.textContent=text;
  caption.append(takeaway);
  button.setAttribute('aria-label',book.title+' by '+book.author);button.setAttribute('aria-describedby',takeaway.id);button.setAttribute('aria-controls',caption.id);button.setAttribute('aria-expanded','false');
  button.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')show(button)});
  button.addEventListener('pointerleave',()=>{if(active===button&&!pinned&&!button.matches(':focus-visible'))hide()});
  button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))show(button)});
  button.addEventListener('blur',()=>{if(active===button)hide()});
  button.addEventListener('click',()=>{if(touch.matches){if(active===button&&pinned)hide();else show(button,true)}});
 });
 document.addEventListener('pointerdown',event=>{if(active&&!active.contains(event.target))hide()});
 document.addEventListener('keydown',event=>{if(event.key==='Escape')hide()});
 window.addEventListener('resize',position);
 window.addEventListener('scroll',position,true);
})();
