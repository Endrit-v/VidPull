const captions=["Browse saved videos and photos, pin favorites and drag files straight into an editor.","Save a single video, queue several links or choose an audio preset for your car.","Follow a channel or podcast. Save new uploads on a schedule or pick them yourself.","Trim a video down to the frame, then copy the clip or turn it into a GIF."];
const tabs=document.querySelectorAll('.tabs button'),shots=document.querySelectorAll('.screen img');
tabs.forEach((tab,i)=>tab.addEventListener('click',()=>{
  tabs.forEach((item,j)=>{item.setAttribute('aria-pressed',j===i);shots[j].hidden=j!==i});
  document.querySelector('#caption').textContent=captions[i]
}));
const dialog=document.querySelector('dialog'),video=document.querySelector('video');
if(dialog){
 document.querySelector('#watch').onclick=e=>{if(e.ctrlKey||e.shiftKey||e.metaKey||!dialog.showModal)return;e.preventDefault();dialog.showModal();video.play().catch(()=>{})};
 document.querySelector('#close').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.onclose=()=>video.pause();
}
