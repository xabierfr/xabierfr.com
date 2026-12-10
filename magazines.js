// Local essay reader; publication remains a separate explicit action.
const postDrafts = [{title:aiChaosEssay.title, name:aiChaosEssay.title, html:aiChaosEssay.html}];
const postDialog=document.querySelector('#post'), postReader=postDialog.querySelector('.post-reader');
const tatButtons=[...document.querySelectorAll('.tat')];
let activePost=0, opener, frame=0, overlay;
tatButtons.forEach((b,i)=>{const img=new Image(); img.alt=''; img.src='assets/tat-'+(i?'blue':'kraft')+'.png'; b.querySelector('.tat-art').append(img);b.onclick=()=>openPost(i);});
function renderPost(i){
 activePost=i;const p=postDrafts[i];document.querySelector('#post-content').innerHTML=p.html;postReader.scrollTop=0;document.title=p.name+' / xabierfr';
}
function finishPaper(){cancelAnimationFrame(frame);overlay?.remove();overlay=null;postDialog.classList.remove('unfolding');postReader.style.removeProperty('opacity');}
function openPost(i){
 if(postDialog.open)return;
 opener=tatButtons[i];const art=opener.querySelector('img'), rect=art.parentElement.getBoundingClientRect();
 const matrix=new DOMMatrixReadOnly(getComputedStyle(art).transform==='none'?undefined:getComputedStyle(art).transform),angle=Math.atan2(matrix.b,matrix.a);
 const unfold=!reduced.matches&&art.complete&&art.naturalWidth>0;
 renderPost(i);postDialog.classList.toggle('unfolding',unfold);
 let paint;
 if(unfold){
  overlay=document.createElement('canvas');overlay.className='unfold-paper';overlay.setAttribute('aria-hidden','true');postDialog.append(overlay);
  paint=createPaperTake(overlay,art,rect,angle);paint(0);
 }
 postDialog.showModal();document.body.style.overflow='hidden';
 document.querySelector('#close-post').focus({preventScroll:true});postReader.scrollTop=0;
 if(!unfold)return;
 const start=performance.now();
 function tick(now){const t=Math.min(1,(now-start)/1660);paint(t);postReader.style.opacity=String(Math.max(0,(t-.95)/.05));if(t<1)frame=requestAnimationFrame(tick);else finishPaper();}
 frame=requestAnimationFrame(tick);
}
function closePost(){finishPaper();postDialog.close();document.body.style.overflow='';document.title='xabierfr';opener?.focus({preventScroll:true});}
document.querySelector('#close-post').onclick=closePost;document.querySelector('#back-to-shelf').onclick=closePost;
postDialog.oncancel=e=>{e.preventDefault();closePost();};
