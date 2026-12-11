// Reserve each spine's original dimensions; request artwork only near the shelf.
(()=>{
 const shelf=document.querySelector('.reading-library');
 if(!shelf)return;
 let observer;
 function load(){
  observer?.disconnect();
  shelf.querySelectorAll('img[data-book-src]').forEach(image=>{
   image.src=image.dataset.bookSrc;
   image.removeAttribute('data-book-src');
  });
 }
 if(!('IntersectionObserver' in window)){load();return;}
 observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting))load();
 },{rootMargin:'500px 0px'});
 observer.observe(shelf);
 shelf.addEventListener('focusin',load,{once:true});
})();
