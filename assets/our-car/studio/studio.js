// The portal router calls createOurCar(root) once, then setCarActive(boolean).
(() => {
'use strict';
// Resolve the asset profile once so rotating a phone never reloads all the photos.
const compactDevice=matchMedia('(pointer:coarse), (max-width:740px)').matches || navigator.connection?.saveData;
const fileFor=asset=>compactDevice && asset.lite ? asset.lite : asset.full;
function createRaceGallery(root, finishTravel) {
 const SEM='Shell Eco-Marathon',KMHE='KMHE';
 const ghes='https://www.linkedin.com/posts/apatte62-brawijaya-team_apatte62-universitasbrawijaya-ghes2026-activity-7487771795970781184-zOJ5';
 const shots=[
 {file:{"full":"assets/our-car/studio/media/race-1.webp","preview":"assets/our-car/studio/media/race-1-thumb.webp","lite":"assets/our-car/studio/media/race-1-lite.webp"},key:'sunset',event:SEM,year:2026,model:'Anagata FCV',place:'Lusail, Qatar',alt:'Anagata FCV on a sunlit bend at Lusail International Circuit.',story:'Anagata FCV rounds a bend at sunset. On its fifth run, Apatte62 recorded 538.4 km/m³ to win the Prototype Hydrogen Fuel Cell class.',link:'https://results.sem-app.com/app/sem_2026_qa/team/ID0021002',label:'Results'},
 {file:{"full":"assets/our-car/studio/media/race-2.webp","preview":"assets/our-car/studio/media/race-2-thumb.webp","lite":"assets/our-car/studio/media/race-2-lite.webp"},key:'line',event:SEM,year:2026,model:'Marsela EV',place:'Lusail, Qatar',alt:'Marsela EV, number 702, on the main straight at Lusail.',story:'Marsela EV passes the pit wall at Lusail. Its best run of 213.3 km/kWh earned Apatte62 fourth place in Urban Concept Battery Electric.',link:'https://results.sem-app.com/app/sem_2026_qa/team/ID0021001',label:'Results'},
 {file:{"full":"assets/our-car/studio/media/race-3.webp","preview":"assets/our-car/studio/media/race-3-thumb.webp","lite":"assets/our-car/studio/media/race-3-lite.webp"},key:'diesel',event:KMHE,year:2026,model:'Nogososro Diesel',place:'Jember, Indonesia',alt:'Apatte62’s red and white Nogososro Diesel passing trees on the KMHE course.',story:'Nogososro Diesel races past the trees in Jember. Apatte62 won the Prototype Diesel class with a fuel efficiency of 585.18 km/L.',link:'https://swaindonesia.com/apatte62-brawijaya-borong-dua-gelar-juara-mobil-hemat-energi-2026/',label:'Swa News'},
 {file:{"full":"assets/our-car/studio/media/race-4.jpeg","preview":"assets/our-car/studio/media/race-4-thumb.webp"},key:'gasoline',event:KMHE,year:2025,model:'Marsela ICE Gasoline',place:'Jember, Indonesia',alt:'Marsela ICE Gasoline, number 602, turns past spectators at Universitas Jember.',story:'Marsela ICE Gasoline takes the bend at Universitas Jember. Apatte62 finished second in the Urban Gasoline class.',link:'https://jatim.antaranews.com/berita/996533/tim-apatte-62-brawijaya-sumbangkan-dua-gelar-di-ajang-kmhe-2025',label:'ANTARA'},
 {file:{"full":"assets/our-car/studio/media/race-5.webp","preview":"assets/our-car/studio/media/race-5-thumb.webp","lite":"assets/our-car/studio/media/race-5-lite.webp"},key:'bike',portrait:true,event:'PLN ICE',year:2026,model:'Gesits G1',place:'Kenjeran Park, Surabaya',alt:'Rider on Apatte62’s number 101 Gesits G1 under the PLN ICE start banner.',story:'Apatte62’s Gesits G1 waits at the start. The team took first place in both racing and engineering design in the Standard Modified class of Drag EV.',link:'https://www.its.ac.id/news/umumkan-juara-pln-ice-2026-lahirkan-para-inovator-muda-berprestasi/',label:'ITS News'},
 {file:{"full":"assets/our-car/studio/media/race-6.webp","preview":"assets/our-car/studio/media/race-6-thumb.webp","lite":"assets/our-car/studio/media/race-6-lite.webp"},key:'car',event:'GHES',year:2026,model:'Hydropulse',place:'Jakarta, Indonesia',alt:'The blue and white Hydropulse in the lineup outside the Jakarta International Convention Center.',story:'Hydropulse joins the vehicle lineup at the Global Hydrogen Ecosystem Summit & Exhibition. Apatte62 developed the hydrogen car with PLN Puslitbang.',link:ghes,label:'Apatte62'},
 {file:{"full":"assets/our-car/studio/media/race-7.webp","preview":"assets/our-car/studio/media/race-7-thumb.webp","lite":"assets/our-car/studio/media/race-7-lite.webp"},key:'booth',portrait:true,event:'GHES',year:2026,model:'Hydropulse Moto',place:'Jakarta, Indonesia',alt:'The red Hydropulse motorcycle on display at the PLN booth.',story:'At the PLN booth, Apatte62 presented its red Hydropulse motorcycle alongside the team’s other hydrogen projects at the Jakarta International Convention Center.',link:ghes,label:'Apatte62'},
 ];
 function ensurePhoto(i){
   const {img}=photos[i];
   if(!img.hasAttribute('src')){
     const asset=shots[i].file;
     img.onerror=()=>{img.onerror=null;img.src=asset.preview};
     img.src=fileFor(asset);
   }
 }
 function loadGrid(){
   for(const [i,{tile}] of photos.entries()){
     const img=tile.querySelector('img');
     if(!img.hasAttribute('src'))img.src=shots[i].file.preview;
   }
 }
 const garage=[...root.children], go=root.querySelector('.go');
 const album=document.createElement('div');
 album.className='pf';
 album.tabIndex=-1;
 album.hidden=true;
 album.setAttribute('role','region');
 album.setAttribute('aria-label','Apatte62 Race Moments');
 root.append(album);
 const icon=path=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
 const arrow=icon('M2 12h20m-8-8 8 8-8 8');
 const grid=icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z');
 const cross=icon('M4 4l16 16M4 20 20 4'), full=icon('M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6');
 album.innerHTML=`
 <div class="canvas"></div>
 <div class="sf"></div>
 <div class="pf-bar">
  <button type="button" class="pf-back" aria-label="Return to the garage">${arrow}<span>Garage</span></button>
  <div class="pf-title"><i></i>Race <b>Moments</b></div>
  <div class="pf-modes"><button class="all" type="button" aria-label="All photos">${grid}<span>All photos</span></button><button class="expand" type="button" aria-label="View full photo">${full}</button></div>
 </div>
 <div class="pf-caption" aria-live="polite" aria-atomic="true">
  <div class="place">${icon('M12 22C10 19 4 13 4 9a8 8 0 1 1 16 0c0 4-6 10-8 13zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}<span></span></div>
  <div class="event"><strong></strong> <b></b></div>
  <div class="story"></div>
 </div>
 <div class="pf-nav"><button type="button" aria-label="Previous photo">${arrow}</button><div class="pf-num"><b></b> <span>/</span> ${String(shots.length).padStart(2,"0")}</div><button type="button" aria-label="Next photo">${arrow}</button></div>
 <div class="years" role="group" aria-label="Select vehicle"><i></i></div>
 <div class="sheet" hidden><div class="tiles"></div></div>
 `;
 const q=s=>album.querySelector(s), canvas=q('.canvas'), years=q('.years'),sheet=q('.sheet');
 const wrap=i=>(i+shots.length)%shots.length;
 const pad=i=>('0'+i).slice(-2),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const ease='cubic-bezier(.21,.8,.24,1)';
 let active=false,index=0,mode='story',drag=null,raf=0,slide=null,locked=false,last=0,generation=0;
 const seasons=shots.map(s=>s.key);
 const first=shots.map((s,i)=>i);
 const photos=shots.map((s,i)=>{
   const frame=document.createElement('div');frame.className='shot '+(s.key||'')+(s.portrait?' portrait':'');frame.hidden=true;
   const img=new Image();img.decoding="async";img.alt=s.alt;img.draggable=false;frame.append(img);canvas.append(frame);
   const tick=document.createElement('button');tick.type='button';tick.textContent=['Anagata FCV','Marsela EV','Nogososro','Marsela ICE','Gesits G1','Hydropulse Car','Hydropulse Moto'][i];tick.dataset.num=pad(i+1);tick.setAttribute('aria-label','View '+s.model);
   tick.onclick=e=>{if(!e.detail||!scrubbed)select(i);};if(first.includes(i))years.append(tick);
   const tile=document.createElement('button');tile.type='button';tile.className='tile '+(s.key||'');
   const thumb=img.cloneNode();thumb.alt='';
   const label=document.createElement('span');label.textContent=s.model||s.event;
   const number=document.createElement('b');number.textContent=s.year;
   tile.append(thumb,label,number);q('.tiles').append(tile);
   tile.onclick=()=>toggleGrid(i);
   return {frame,img,tick,tile};
 });
 const peek=document.createElement('div'),mini=new Image();
 peek.className='peek';mini.alt='';peek.append(mini);years.append(peek);
 let scrub=null,scrubbed=false;
 function findYear(x){
   const base=photos[0].tick.getBoundingClientRect();
   const delta=photos[first[1]].tick.getBoundingClientRect().x-base.x;
   return first[Math.max(0,Math.min(first.length-1,Math.round((x-base.x-base.width/2)/delta)))];
 }
 years.onpointerdown=e=>{
   if(!e.isPrimary||locked||e.button!==0)return;
   e.stopPropagation();scrub={x:e.clientX,id:e.pointerId};
   scrubbed=false;
   peek.classList.remove('visible');
   years.setPointerCapture(e.pointerId);
 };
 years.onpointermove=e=>{
   const i=findYear(e.clientX);
   if(scrub){
     if(Math.abs(e.clientX-scrub.x)>5)scrubbed=true;
     if(scrubbed&&i!==index){stop();index=i;single(i);info();}
   }else if(e.pointerType==='mouse'&&innerWidth>=960){
     peek.classList.toggle('visible',i!==index);
     const tick=photos[i].tick;
     peek.style.left=tick.offsetLeft+tick.offsetWidth/2+'px';
     mini.style.objectPosition=points[i];if(mini.dataset.id!==String(i)){mini.dataset.id=i;mini.src=shots[i].file.preview;}
   }
 };
 years.onpointerup=e=>{
   if(!scrub)return;
   scrub=null;scrubbed=true;select(findYear(e.clientX));
 };
 years.onpointercancel=()=>{scrub=null;};
 years.onpointerleave=()=>peek.classList.remove('visible');
 function motion(el,frames,duration,delay=0,easing=ease){
   if(reduced.matches)return;
   return el.animate(frames,{duration,delay,easing,fill:'backwards'});
 }
 function info(delay=0,dir=1){
   const shot=shots[index];q('.place span').textContent=shot.place;
   album.dataset.scene=shot.key||'';
   album.classList.toggle('portrait-mode',!!shot.portrait);
   q('.event strong').textContent=shot.event;q('.event b').textContent=shot.year;
   q('.story').textContent=shot.story;
   if(shot.link){
     const source=document.createElement('a');
     source.href=shot.link;source.target='_blank';source.rel='noopener noreferrer';
     source.textContent=shot.label+' ';source.insertAdjacentHTML('beforeend',icon('M5 19L19 5M6 5h13v13'));
     q('.story').append(' ',source);
   }q('.pf-num b').textContent=pad(index+1);
   album.classList.toggle('short',shot.event!==SEM);
   photos.forEach(({tile,tick},i)=>{
    tile.setAttribute('aria-pressed',String(i===index));tick.setAttribute('aria-pressed',String(i===index));
   });
   years.style.setProperty('--at',index);
   [q('.place'),q('.event strong'),q('.event b'),q('.story'),q('.pf-num b')].forEach((el,i)=>{
    el.getAnimations().forEach(a=>a.cancel());
    motion(el,[{opacity:0,transform:'translateY('+dir*(i===1||i===2?64:15)+'%)'},{opacity:1,transform:'none'}],540,delay+(i%4)*52);
   });
 }
 function single(i){
   if(active)ensurePhoto(i);
   photos.forEach(({frame,img},j)=>{
     frame.hidden=i!==j;frame.style.cssText='';img.style.transform='';
   });
 }
 function stop(){
   cancelAnimationFrame(raf);
   if(slide){index=slide.end;slide=null;}
   single(index);
 }
 function start(i,direction){
   ensurePhoto(i);
   const next=photos[i].frame;
   next.hidden=false;next.style.zIndex='2';
   slide={origin:index,end:i,dir:direction,p:0};draw(0);
 }
 // The leading edge of the next shot follows the pointer.
 function draw(p){
   const {origin,end,dir}=slide,old=photos[origin],next=photos[end];
   slide.p=p;
   // Keep the photos cached as layers. The edge moves with the incoming frame.
   next.frame.style.transform='translate3d('+(dir*100*(1-p))+'%,0,0)';
   old.frame.style.transform='translate3d('+(-dir*15*p)+'%,0,0)';
   old.frame.style.opacity=1-.42*p;
 }
 function settle(accept=true){
   const {origin,end,p,dir}=slide;
   const target=accept?1:0,delta=target-p;
   index=accept?end:origin;
   if(accept)info(p>.3?0:90,dir);
   const duration=reduced.matches?0:Math.abs(delta)*680;
   const t0=performance.now();
   function tick(t){
     const f=duration?Math.min(1,Math.max(0,(t-t0)/duration)):1;
     draw(p+delta*(1-(1-f)**3*(1+2*f)));
     if(f<1)raf=requestAnimationFrame(tick);
     else{slide=null;single(index);}
   }
   tick(t0);
 }
 function select(i,dir){
   if(locked||mode==='grid')return;
   peek.classList.remove('visible');stop();i=wrap(i);if(i===index)return;
   start(i,dir||Math.sign(i-index));settle();
 }
 function step(dir){select(index+dir,dir);}
 const entry=root.querySelector('.album-entry'), preview=entry.querySelector('.glimpse'), photo=preview.querySelector('img');
 const points=['center bottom','70% 82%','48% 70%','65% 59%','center 67%','center','center 55%'];
 const models=['anagata-fcv','marsela-ev','nogososro','marsela-ice-gasoline','gesits-g1','hydropulse','hydropulse-motorcycle'];
 let from=entry,cover=0;
 function vehicle(id){
   cover=Math.max(0,models.indexOf(id));
   const item=shots[cover];
   if(entry.matches(':hover,:focus-visible'))photo.src=item.file.preview;
   else photo.removeAttribute('src');
   photo.style.objectPosition=points[cover];
   preview.querySelector('small').textContent=item.event+' '+item.year;
   preview.querySelector('strong').textContent=item.model;
   entry.setAttribute('aria-label','Open gallery, '+shots.length+' photos, starting with '+item.model);
   const old=go.querySelector('img');if(old)old.src=shots[cover].file.preview;
 }
 const showPreview=()=>{if(!photo.hasAttribute('src'))photo.src=shots[cover].file.preview;};
 entry.onpointerenter=e=>{if(e.pointerType==='mouse')showPreview()};
 entry.onfocus=showPreview;
 entry.onpointerleave=()=>entry.classList.remove('quiet');
 entry.onblur=()=>entry.classList.remove('quiet');
 entry.onkeydown=e=>{if(e.key==='Escape')entry.classList.add('quiet')};
 entry.onclick=()=>open(true);
 function cue(){
   go.classList.add('mo-cue');
   const shot=new Image();shot.src=shots[cover].file.preview;shot.alt='';go.prepend(shot);
 }
 function refresh(){
   const gridOn=mode==='grid',zoom=mode==='zoom';
   album.classList.toggle('grid-open',gridOn);
   album.classList.toggle('zoomed',zoom);
   q('.all').innerHTML=gridOn?cross+'<span>Back</span>':grid+'<span>All photos</span>';
   q('.all').setAttribute('aria-label',gridOn?'Back to photo':'All photos');
   q('.expand').innerHTML=zoom?cross:full;
   q('.expand').setAttribute('aria-label',zoom?'Restore story':'View full photo');
   [q('.pf-caption'),years].forEach(e=>e.inert=mode!=='story');
   q('.pf-nav').inert=gridOn;
 }
 function reveal(){
   if(mode!=='story')return;
   [q('.pf-bar'),q('.pf-nav'),years].forEach((el,i)=>motion(el,[{opacity:0,translate:i?'0 24px':'0 -15px'},{opacity:1,translate:'none'}],560,105+i*58));
 }
 function transform(from,to){
   return 'translate('+(from.x+from.width/2-to.x-to.width/2)+'px,'+(from.y+from.height/2-to.y-to.height/2)+'px) scale('+(from.width/to.width)+','+(from.height/to.height)+')';
 }
 async function flight(el,small,into,ms){
   const r=el.getBoundingClientRect();
   if(!r.width||!r.height)return;
   const k=[{transform:transform(small,r),borderRadius:'5px'},{transform:'none',borderRadius:'0px'}];
   const anim=motion(el,into?k:k.reverse(),ms);
   if(anim)await anim.finished.catch(()=>{});
 }
 async function toggleGrid(to=index){
   if(locked||mode==='zoom')return;
   stop();drag=null;locked=true;const g=++generation;
   const entering=mode!=='grid';
   index=to;single(index);
   const chosen=photos[index].tile;
   if(entering)loadGrid();
   sheet.hidden=false;
   mode=entering?'grid':'story';refresh();
   if(entering)sheet.scrollTop=Math.max(0,chosen.offsetTop-sheet.clientHeight*.28);
   const small=chosen.querySelector('img').getBoundingClientRect();
   chosen.style.visibility='hidden';
   canvas.style.zIndex=5;
   if(!entering){info(180);reveal();sheet.style.opacity='0';}
   motion(sheet,entering?[{opacity:0},{opacity:1}]:[{opacity:1},{opacity:0}],370);
   if(entering) photos.forEach(({tile},i)=>{
     if(i===index)return;
     motion(tile,[{opacity:0,transform:'translateY(26px) scale(.95)'},{opacity:1,transform:'none'}],470,55+i*38);
   });
   await flight(canvas,small,!entering,600);
   if(g!==generation)return;
   canvas.style.zIndex='';chosen.style.visibility='';
   sheet.hidden=!entering;sheet.style.opacity='';
   if(entering)chosen.focus({preventScroll:true});else album.focus({preventScroll:true});
   locked=false;
 }
 function zoom(){
   if(locked||mode==='grid')return;
   stop();mode=mode==='zoom'?'story':'zoom';refresh();
   motion(canvas,[{opacity:.5,transform:'scale(.975)'},{opacity:1,transform:'none'}],370);
   if(mode==='story'){info();reveal();}
 }
 function open(initial=false){
   if(active||locked)return;
   finishTravel();
   from=initial?entry:go;index=cover;const g=++generation;active=true;mode='story';refresh();
   const small=initial?(Number(getComputedStyle(preview).opacity)>.55?preview:entry).getBoundingClientRect():go.querySelector('img').getBoundingClientRect();
   entry.classList.add('quiet');
   album.hidden=false;garage.forEach(e=>e.inert=true);album.focus({preventScroll:true});
   last=performance.now();single(index);info(220);reveal();

   locked=true;
   motion(album,[{backgroundColor:'transparent'},{backgroundColor:'#09090b'}],600);
   motion(q('.sf'),[{opacity:0},{opacity:1}],540);
   flight(canvas,small,true,780).then(()=>{if(g===generation)locked=false;});
 }
 function reset(){
   ++generation;active=false;locked=false;drag=null;scrub=null;stop();
   album.getAnimations({subtree:true}).forEach(a=>a.cancel());
   garage.forEach(e=>e.inert=false);
   album.hidden=true;sheet.hidden=true;sheet.style.opacity='';
   photos.forEach(({tile})=>tile.style.visibility='');canvas.style.zIndex='';
   mode='story';refresh();
 }
 async function back(force=false){
   if(locked)return;
   if(!force&&mode==='grid')return toggleGrid();
   if(!force&&mode==='zoom')return zoom();
   stop();locked=true;const g=++generation;
   sheet.hidden=true;mode='story';refresh();
   const thumb=from===entry?entry:go.querySelector('img');
   if(!thumb){reset();return;}
   
   const small=thumb.getBoundingClientRect();
   const els=[q('.pf-bar'),q('.pf-caption'),q('.sf'),q('.pf-nav'),years];
   els.forEach(el=>{motion(el,[{opacity:1},{opacity:0}],250);el.style.opacity=0;});
   motion(album,[{backgroundColor:'#09090b'},{backgroundColor:'transparent'}],460);
   album.style.backgroundColor='transparent';
   await flight(canvas,small,false,560);
   album.style.backgroundColor='';
   els.forEach(el=>el.style.opacity='');
   if(g!==generation)return;
   reset();entry.classList.add("quiet");from.focus({preventScroll:true});
 }
 q('.pf-back').onclick=()=>back(true);q('.all').onclick=()=>toggleGrid();q('.expand').onclick=zoom;
 q('.pf-nav button').onclick=()=>step(-1);q('.pf-nav button:last-child').onclick=()=>step(1);
 album.onkeydown=e=>{
   e.stopPropagation();
   if(e.altKey||e.metaKey||e.ctrlKey||locked)return;
   if(['Escape','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();back();}
   if(mode==='grid')return;
   if(['ArrowLeft','ArrowRight','ArrowDown','PageDown'].includes(e.key)){
     e.preventDefault();step(e.key==='ArrowLeft'?-1:1);
   }
 };
 album.addEventListener('wheel',e=>{
   if(e.ctrlKey||mode==='grid')return;
   e.preventDefault();
   const t=performance.now(),wait=t-last;last=t;
   if(wait<175||locked||drag)return;
   if(Math.abs(e.deltaX)>Math.abs(e.deltaY))step(Math.sign(e.deltaX));
   else if(e.deltaY<0)back();else if(e.deltaY>0)step(1);
 },{passive:false});
 album.onpointerdown=e=>{
   if(locked||!e.isPrimary||e.button!==0||mode==='grid'||e.target.closest('button,a'))return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null,onPhoto:canvas.contains(e.target)};
   album.setPointerCapture(e.pointerId);
 };
 album.onpointermove=e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.axis&&Math.hypot(dx,dy)>7){
     drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';stop();
   }
   if(drag.axis==='x'&&!reduced.matches){
     const d=dx<0?1:-1;
     if(!slide||slide.dir!==d){slide=null;single(index);start(wrap(index+d),d);}
     draw(Math.min(1,Math.abs(dx)/(.78*album.clientWidth)));
   }
 };
 album.onpointerup=e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const a=drag,dx=e.clientX-a.x,dy=e.clientY-a.y;drag=null;
   if(a.axis==='x'){
     if(slide)settle(Math.abs(dx)>38);
     else if(Math.abs(dx)>38)step(dx<0?1:-1);
   }else if(a.axis==='y'){if(dy>45)back();else if(dy< -45)step(1);}
   else if(a.onPhoto)zoom();
 };
 album.onpointercancel=()=>{if(drag&&slide)settle(false);drag=null;};
 
 return {vehicle,cue,open,reset,get visible(){return active;}};
}
function createOurCar(root) {
  'use strict';

  root.querySelector('.glimpse img')?.classList.remove('missing');
  const moments = createRaceGallery(root,finishTravel);
  function finishTravel(){
    if(drag && main.hasPointerCapture(drag.id))main.releasePointerCapture(drag.id);
    drag=null;
    cancelAnimationFrame(dragFrame);dragFrame=0;
    for(const axis of [horizontal,vertical]){
      pause(axis);
      axis.pos=axis.target;
    }
    render();
  }
  const photos = [
    {"full":"assets/our-car/studio/media/car-1.webp","preview":"assets/our-car/studio/media/car-1-thumb.webp","lite":"assets/our-car/studio/media/car-1-lite.webp","w":1580,"h":911},
    {"full":"assets/our-car/studio/media/car-2.webp","preview":"assets/our-car/studio/media/car-2-thumb.webp","lite":"assets/our-car/studio/media/car-2-lite.webp","w":944,"h":1250},
    {"full":"assets/our-car/studio/media/car-3.webp","preview":"assets/our-car/studio/media/car-3-thumb.webp","lite":"assets/our-car/studio/media/car-3-lite.webp","w":1580,"h":645},
    {"full":"assets/our-car/studio/media/car-4.webp","preview":"assets/our-car/studio/media/car-4-thumb.webp","lite":"assets/our-car/studio/media/car-4-lite.webp","w":1580,"h":760},
    {"full":"assets/our-car/studio/media/car-5.webp","preview":"assets/our-car/studio/media/car-5-thumb.webp","lite":"assets/our-car/studio/media/car-5-lite.webp","w":1580,"h":444},
    {"full":"assets/our-car/studio/media/car-6.webp","preview":"assets/our-car/studio/media/car-6-thumb.webp","lite":"assets/our-car/studio/media/car-6-lite.webp","w":1580,"h":633},
    {"full":"assets/our-car/studio/media/car-7.webp","preview":"assets/our-car/studio/media/car-7-thumb.webp","lite":"assets/our-car/studio/media/car-7-lite.webp","w":1580,"h":855},
    {"full":"assets/our-car/studio/media/car-8.webp","preview":"assets/our-car/studio/media/car-8-thumb.webp","lite":"assets/our-car/studio/media/car-8-lite.webp","w":1979,"h":1319},
    {"full":"assets/our-car/studio/media/car-9.webp","preview":"assets/our-car/studio/media/car-9-thumb.webp","lite":"assets/our-car/studio/media/car-9-lite.webp","w":1340,"h":2048},
  ];
  // Each callout stores a label, value, normalized photo coordinates and
  // separate desktop and phone positions. Different views can share a photo.
  const fleet = [
    {
      id: 'marsela-ev',
      name: 'Marsela EV',
      type: 'Urban Electric',
      img: 0,
      angle: 7,
      best: '257.69',
      unit: 'km/kWh',
      perKm: 'Wh',
      story: 'Marsela EV combines a 48 V lithium-ion battery with a brushless motor and a Kevlar body.',
      specs: [
        ['Battery', 'Lithium-ion 48 V', 0.31, 0.28, 'leftTop', 'topCenter'],
        ['Body material', 'Aramid Kevlar', 0.1, 0.42, 'leftMid', 'topLeft'],
        ['Chassis', 'Hollow aluminium', 0.26, 0.64, 'leftLow', 'lowLeft'],
        ['Electric motor', 'BLDC 48 V', 0.88, 0.41, 'rightTop', 'topRight'],
        ['Brakes', 'Hydraulic disc', 0.53, 0.88, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'marsela-ice-gasoline',
      name: 'Marsela ICE',
      label: 'ICE · Gasoline',
      type: 'Urban Gasoline',
      img: 3,
      angle: -4,
      best: '321',
      unit: 'km/L',
      perKm: 'mL',
      story:
        'The gasoline version pairs a Scoopy FI engine with a Kevlar body and a hollow aluminium chassis.',
      specs: [
        ['Battery', 'Lithium-ion 12 V', 0.65, 0.17, 'leftTop', 'topCenter'],
        ['Body material', 'Aramid Kevlar', 0.135, 0.405, 'leftMid', 'topLeft'],
        ['Brakes', 'Hydraulic disc', 0.438, 0.883, 'leftLow', 'lowLeft'],
        ['Engine', 'Scoopy FI', 0.78, 0.4, 'rightTop', 'topRight'],
        ['Chassis', 'Hollow aluminium', 0.54, 0.8, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'marsela-ice-ethanol',
      name: 'Marsela ICE',
      label: 'ICE · Ethanol',
      type: 'Urban Ethanol',
      img: 6,
      angle: -3,
      best: '272',
      unit: 'km/L',
      perKm: 'mL',
      story:
        'This Marsela runs on ethanol. Its carbon-fibre body covers an aluminium chassis and a Scoopy FI engine.',
      specs: [
        ['Body material', 'Carbon fibre', 0.14, 0.51, 'leftMid', 'topLeft'],
        ['Engine', 'Scoopy FI', 0.795, 0.405, 'centerHigh', 'topCenter'],
        ['Battery', 'Lithium-ion 12 V', 0.85, 0.51, 'rightTop', 'topRight'],
        ['Brakes', 'Hydraulic disc', 0.145, 0.89, 'leftLow', 'lowLeft'],
        ['Chassis', 'Hollow aluminium', 0.34, 0.82, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'nogososro',
      name: 'Nogososro',
      type: 'Prototype Diesel',
      img: 4,
      angle: -4,
      best: '652.91',
      unit: 'km/L',
      perKm: 'mL',
      story:
        'Nogososro carries its Yanmar L48 diesel engine at the rear of a low, narrow carbon–Kevlar body.',
      specs: [
        ['Battery', 'Lithium polymer', 0.295, 0.22, 'leftMid', 'topLeft'],
        ['Body material', 'Carbon–Kevlar', 0.74, 0.14, 'centerHigh', 'topCenter'],
        ['Chassis', 'Hollow aluminium', 0.8, 0.603, 'leftLow', 'lowLeft'],
        ['Engine', 'Yanmar L48', 0.908, 0.35, 'rightTop', 'topRight'],
        ['Brakes', 'Hydraulic disc', 0.85, 0.735, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'anagata-fcv',
      name: 'Anagata FCV',
      type: 'Prototype Hydrogen',
      img: 5,
      angle: 6,
      best: '538.4',
      unit: 'km/m³ H₂',
      perKm: 'L H₂',
      story: 'A Horizon H-1000 XP fuel cell converts hydrogen into electricity for the 48 V motor.',
      specs: [
        ['Body material', 'Carbon–Kevlar', 0.098, 0.175, 'leftTop', 'topLeft'],
        ['Chassis', 'Hollow aluminium', 0.14, 0.525, 'leftLow', 'lowLeft'],
        ['Fuel cell', 'Horizon H-1000 XP', 0.68, 0.15, 'centerHigh', 'topCenter'],
        ['Electric motor', 'BLDC 48 V', 0.852, 0.46, 'rightTop', 'topRight'],
        ['Brakes', 'Shimano disc', 0.66, 0.892, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'prototipe-listrik',
      name: 'Prototipe Listrik',
      type: 'Prototype Electric',
      img: 7,
      angle: 0,
      soon: true,
    },
    {
      id: 'gesits-g1',
      name: 'Gesits G1',
      type: 'Drag EV Standard',
      img: 1,
      angle: -8,
      best: '11.06',
      unit: 's / 201 m',
      distance: 201,
      story: 'The G1 pairs a 72 V battery with a mid-drive motor for the 201-metre Drag EV Standard sprint.',
      specs: [
        ['Motor controller', 'EM-100 · 10.08 kW', 0.635, 0.305, 'leftTop', 'topLeft'],
        ['Battery', 'NCM lithium-ion 72 V', 0.475, 0.7, 'leftLow', 'lowLeft'],
        ['Motor', 'Mid-drive PMSM', 0.775, 0.29, 'rightTop', 'topRight'],
        ['Peak torque', '35.81 N·m', 0.745, 0.595, 'rightLow', 'lowRight'],
      ],
    },
    {
      id: 'hydropulse',
      name: 'Hydropulse',
      type: 'Fuel Cell Electric',
      img: 2,
      angle: 0,
      partner: 'PLN PUSLITBANG',
      story:
        'Apatte62 and PLN PUSLITBANG collaborated on the installation of a closed-cathode fuel cell in Hydropulse.',
      specs: [
        ['Electric motor', 'PMSM', 0.137, 0.53, 'leftTop', 'topLeft', 'Permanent magnet synchronous motor'],
        ['Battery', 'LFP · 50.6 kWh', 0.48, 0.795, 'leftLow', 'lowLeft', 'Lithium iron phosphate'],
        ['Fuel cell', 'Closed cathode', 0.808, 0.464, 'rightTop', 'topRight'],
      ],
    },
    {
      id: 'hydropulse-motorcycle',
      name: 'Hydropulse Motorcycle',
      type: 'Hydrogen Motorcycle',
      img: 8,
      angle: 0,
      partner: 'PLN PUSLITBANG',
      // Centre x/y (%) and scale in Overview, Specifications and Achievements.
      framing: {
        desktop: [[50, 50, 1], [56, 47, 1.05], [28.5, 44.5, 1.16]],
        mobile: [[50, 45, 1], [50, 46.5, 0.83], [50, 23, 0.72]],
      },
      highlights: [
        ['Power', '2.57 → 2.78 HP'],
        ['Range (+13%)', '36.76 → 41.60 km'],
        ['Battery use', '2.72 → 2.50 %/km'],
        ['Hydrogen use', '3.32 bar/km'],
      ],
      specs: [
        ['Fuel cell', 'Open cathode', 0.16, 0.398, 'leftTop', 'topLeft', 'Supplementary power'],
        ['Battery', 'Lithium-ion', 0.335, 0.656, 'leftLow', 'lowLeft', '48 V · 30.6 Ah'],
        ['Power management', 'Current booster', 0.31, 0.515, 'rightTop', 'topRight', 'Power switching'],
        ['Self-charging', 'While idle', 0.43, 0.705, 'rightLow', 'lowRight'],
      ],
    },
  ];
  const award =
    '<div class="eyebrow"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3h12v6a6 6 0 0 1-12 0zM6 5H2c0 5 2 7 5 7M18 5h4c0 5-2 7-5 7M12 15v3q0 3 5 3H7q5 0 5-3"/></svg>Best result</div>';
  const arrow = '<svg aria-hidden="true" viewBox="0 0 26 20"><path d="M2 10H24M17 3l7 7-7 7"/></svg>';
  const collaboration =
    '<div class="eyebrow"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/></svg>In collaboration with</div>';
  function result(v) {
    if (v.soon) return award + '<div class="value pending">Soon</div>';
    if (v.partner) return collaboration + '<div class="value partner">' + v.partner + '</div>';
    const caption = v.distance ? 'Best time' : 'Best efficiency';
    return (
      award.replace('Best result', caption) +
      '<div class="value">' +
      v.best +
      '<small>' +
      v.unit +
      '</small></div>'
    );
  }
  function performanceNote(v) {
    if (v.soon) return '';
    if (v.highlights) {
      const rows = v.highlights.map(([key, value]) => '<dt>' + key + '</dt><dd>' + value + '</dd>');
      return '<div class="eyebrow">Research highlight</div><dl class="findings">' + rows.join('') + '</dl>';
    }
    if (v.partner) return '<p>' + v.story + '</p>';
    // Derived from the displayed record, not an independent measurement.
    const label = v.distance ? 'Average speed over 201 m' : 'Consumption per km';
    const figure = v.distance ? (v.distance * 3.6) / Number(v.best) : 1000 / Number(v.best);
    return (
      '<p>' +
      v.story +
      '</p><div class="equivalent"><span>' +
      label +
      '</span><strong>≈ ' +
      figure.toFixed(2) +
      ' ' +
      (v.distance ? 'km/h' : v.perKm) +
      '</strong></div>'
    );
  }
  const $ = (selector) => root.querySelector(selector);
  const main = $('.car-scene'),
    tabs = [...root.querySelectorAll('.car-tabs button')],
    total = fleet.length;
  const picker = $('.car-picker'),
    stage = $('.car-stage'),
    counter = $('.car-count b');
  counter.after(' / ' + String(total).padStart(2, '0'));
  const small = matchMedia('(max-width:740px) and (min-height:511px),(max-aspect-ratio:4/5)'),
    reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const wrap = (n, len = total) => ((n % len) + len) % len;
  const offset = (n, len = total) => wrap(n + len / 2, len) - len / 2;
  const clamp = (n) => Math.max(0, Math.min(1, n));
  const mix = (a, b, t) => a + (b - a) * t;
  function ease(a, b, n) {
    const t = clamp((n - a) / (b - a));
    return t * t * (3 - 2 * t);
  }
  let current = -1,
    page = -1,
    drag = null;
  const horizontal = { pos: 0, target: 0, frame: 0 },
    vertical = { pos: 0, target: 0, frame: 0 };
  const go = $('.go'),
    shade = $('.shade');
  function specifications(v) {
    const labels = v.specs
      .map(
        ([key, value, x, y, part, slot, detail]) =>
          '<div class="spec ' +
          part +
          ' ' +
          slot +
          '"><span class="eyebrow">' +
          key +
          '</span><strong>' +
          value +
          '</strong>' +
          (detail ? '<span class="detail">' + detail + '</span>' : '') +
          '</div>'
      )
      .join('');
    const links = v.specs
      .map(
        () =>
          '<g><path class="rim" pathLength="1"/><path pathLength="1"/><g><circle class="halo" r="5.8"/><circle class="point" r="2.25"/></g></g>'
      )
      .join('');
    return (
      '<div class="diagram"><svg class="leaders" aria-hidden="true">' + links + '</svg>' + labels + '</div>'
    );
  }
  // The anchor coordinates are relative to the original, uncropped photo.
  // Use its actual rendered bounds so the pins follow the image during zoom and drag.
  function drawDiagram(slide, progress, phone) {
    const { diagram, anchors, pic } = slide;
    if (!diagram || (!progress && diagram.style.visibility==='hidden')) return;
    diagram.style.visibility = progress > 0 ? 'visible' : 'hidden';
    if (!progress) return;
    const box = diagram.getBoundingClientRect(),
      image = pic.getBoundingClientRect();
    if (!image.width || !image.height) return;
    if(!slide.bounds||slide.bx!==box.left||slide.by!==box.top){
      slide.bx=box.left;slide.by=box.top;
      slide.bounds=anchors.map(a=>a.label.getBoundingClientRect());
    }
    const bounds=slide.bounds;
    anchors.forEach(({ label, paths, pin, x, y, part, slot }, i) => {
      const b = bounds[i],
        px = image.left - box.left + x * image.width,
        py = image.top - box.top + y * image.height;
      const stagger = i * 0.061,
        phase = clamp((progress - stagger) / 0.75);
      const length = ease(0.02, 0.84, phase),
        size = ease(0, 0.4, phase) * (phone ? 0.82 : 1);
      let ax, ay, elbow;
      if (phone || part === 'centerHigh') {
        const lower = slot.startsWith('low');
        ax = b.left - box.left + b.width * 0.5;
        ay = (lower ? b.top - 8 : b.bottom + 8) - box.top;
        const bend = ay + (py - ay) * 0.46;
        elbow = ' L' + ax + ' ' + bend;
      } else {
        const right = part.startsWith('right');
        ax = (right ? b.left - 15 : b.right + 15) - box.left;
        ay = b.top - box.top + b.height * 0.5;
        const bend = ax + (px - ax) * 0.57;
        elbow = ' L' + bend + ' ' + ay;
      }
      const line = 'M' + px + ' ' + py + elbow + ' L' + ax + ' ' + ay;
      paths.forEach((path) => {
        path.setAttribute('d', line);
        path.setAttribute('stroke-dasharray', length + ' 1');
        path.style.opacity = phase > 0 ? 1 : 0;
      });
      pin.setAttribute('transform', 'translate(' + px + ' ' + py + ') scale(' + size + ')');
      label.style.opacity = ease(0.48, 1, phase);
    });
  }
  // One photo per vehicle, shared by all three views.
  const slides = fleet.map((v,i) => {
    const btn = document.createElement('button');
    const cardNames=['Marsela EV','Marsela ICE','Marsela ICE','Nogososro','Anagata FCV','Prototipe Listrik','Gesits G1','Hydropulse','Hydropulse'];
    const classes=['Urban Electric','Gasoline','Ethanol','Prototype Diesel','Hydrogen','Electric','Drag Electric','Fuel Cell Car','Hydrogen Bike'];
    btn.innerHTML='<span class="slot">'+String(i+1).padStart(2,'0')+'</span><span class="thumb"><img draggable="false" alt=""></span><span>'+cardNames[i]+'</span><small>'+classes[i]+'</small>';
    if(v.soon)btn.classList.add('upcoming');
    const asset=photos[v.img];
    btn.querySelector('img').src=asset.preview;
    btn.setAttribute('aria-label', v.name + ' · ' + v.type);
    btn.type = 'button';
    picker.append(btn);
    const el = document.createElement('section');
    const variant = v.label ? ' · ' + v.type.split(' ')[1] : '';
    el.className = 'slide';
    if (v.framing) el.classList.add('motorcycle');
    if (v.soon) el.classList.add('prototype-ev');
    el.dataset.vehicle = v.id;
    el.style.setProperty('--angle', v.angle + 'deg');
    el.style.setProperty('--size', Math.min(21, 180 / v.name.length) + 'vw');
    const machine =
      '<div class="visual"><div class="car-image"><div class="shadow"></div><img class="photo" draggable="false" alt="' +
      v.name +
      ' · ' +
      v.type +
      '"></div></div>';
    const title =
      '<div class="heading"><div class="category">' +
      v.type +
      '</div><h1>' +
      v.name.toUpperCase().replace(/ (\S+)$/, ' <em>$1</em>') +
      '</h1></div>';
    const tech =
      '<div class="info tech' + (v.specs ? ' annotated' : '') + '"><div class="category">Specifications' +
      variant +
      '</div><h2>' +
      v.name +
      '</h2>' +
      (v.soon ? '<p>Soon</p>' : '') +
      '</div>' +
      (v.specs ? specifications(v) : '');
    const record =
      '<div class="info record"><div class="category">Achievements' +
      variant +
      '</div><h2>' +
      v.name +
      '</h2>' +
      result(v) +
      performanceNote(v) +
      '</div>';
    el.innerHTML = title + machine + '<div class="result">' + result(v) + '</div>' + tech + record;
    const find = (s) => el.querySelector(s);
    const hero=find('.photo');
    hero.decoding='async';
    hero.style.aspectRatio=asset.w+' / '+asset.h;
    hero.style.setProperty('--ratio',asset.w/asset.h);
    hero.style.setProperty('--native',asset.w+'px');
    if(!i)hero.fetchPriority='high';
    stage.append(el);
    const pic = find('.photo'),
      diagram = find('.diagram');
    const anchors = (v.specs || []).map(([key, value, x, y, part, slot], index) => {
      const group = diagram.querySelector('.leaders').children[index];
      return {
        label: find('.spec.' + part),
        paths: group.querySelectorAll('path'),
        pin: group.querySelector('g'),
        x,
        y,
        part,
        slot,
      };
    });
    return {
      asset,btn,
      el,
      pic,
      diagram,
      anchors,
      visual: find('.visual'),
      name: find('.heading'),
      score: find('.result'),
      tech: find('.tech'),
      record: find('.record'),
    };
  });
  let completeCount;
  let ignitionDone = false, finishTimer, countFrame, followFrame;
  function centerCard(i, instant=false) {
    cancelAnimationFrame(followFrame);
    followFrame=requestAnimationFrame(()=>{
      const btn=slides[i].btn;
      if(picker.scrollWidth<=picker.clientWidth)return;
      picker.scrollTo({left:btn.offsetLeft+(btn.offsetWidth-picker.clientWidth)/2,
                       behavior:instant||reduced.matches?'instant':'smooth'});
    });
  }
  function countBest(i,delay=0){
    cancelAnimationFrame(countFrame);
    completeCount?.();
    const value=fleet[i].best;
    const node=slides[i].score.querySelector('.value:not(.partner):not(.pending)');
    if(!node || !value || reduced.matches)return;
    const number=node.firstChild, places=(value.split('.')[1]||'').length;
    completeCount=()=>{number.nodeValue=value};
    const start=performance.now()+delay;
    let previous=-Infinity;
    function tick(t){
      const f=clamp((t-start)/(delay?325:475));
      if(f<1 && (f===0&&previous!==-Infinity || t-previous<32)){
        countFrame=requestAnimationFrame(tick);
        return;
      }
      previous=t;
      number.nodeValue=f===1?value:(Number(value)*(1-(1-f)**3)).toFixed(places);
      if(f<1)countFrame=requestAnimationFrame(tick);else completeCount=null;
    }
    tick(performance.now());
  }
  function endReveal(){
    if(!root.classList.contains('ignition'))return;
    clearTimeout(finishTimer);
    root.classList.remove('ignition');

    cancelAnimationFrame(countFrame);
    completeCount?.();completeCount=null;
  }
  function revealGarage(){
    if(ignitionDone)return;
    ignitionDone=true;
    if(reduced.matches)return;
    root.classList.add('ignition');
    if(!compactDevice)countBest(0,1170);
    finishTimer=setTimeout(endReveal,1530);
  }
  function flank(e){
    if(page!==0 || e.target.closest('button'))return 0;
    const box=main.getBoundingClientRect(),y=(e.clientY-box.y)/box.height,x=(e.clientX-box.x)/box.width;
    if(y<.31||y>.74)return 0;
    const edge=small.matches ? .126 : .18;
    return x<edge?-1:x>1-edge?1:0;
  }

  // Static textures for reflections, the body gloss mask, the flank photos and LEDs.
  const studio=(()=>{
    const textures={"mirror": ["assets/our-car/studio/media/mirror-0.webp", "assets/our-car/studio/media/mirror-1.webp", "assets/our-car/studio/media/mirror-2.webp", "assets/our-car/studio/media/mirror-3.webp", "assets/our-car/studio/media/mirror-4.webp", "assets/our-car/studio/media/mirror-5.webp", "assets/our-car/studio/media/mirror-6.webp", "assets/our-car/studio/media/mirror-7.webp", "assets/our-car/studio/media/mirror-8.webp"], "spec": ["assets/our-car/studio/media/spec-0.webp", "assets/our-car/studio/media/spec-1.webp", "assets/our-car/studio/media/spec-2.webp", "assets/our-car/studio/media/spec-3.webp", "assets/our-car/studio/media/spec-4.webp", "assets/our-car/studio/media/spec-5.webp", "assets/our-car/studio/media/spec-6.webp", "assets/our-car/studio/media/spec-7.webp", "assets/our-car/studio/media/spec-8.webp"], "side": ["assets/our-car/studio/media/side-0.webp", "assets/our-car/studio/media/side-1.webp", "assets/our-car/studio/media/side-2.webp", "assets/our-car/studio/media/side-3.webp", "assets/our-car/studio/media/side-4.webp", "assets/our-car/studio/media/side-5.webp", "assets/our-car/studio/media/side-6.webp", "assets/our-car/studio/media/side-7.webp", "assets/our-car/studio/media/side-8.webp"], "led": ["assets/our-car/studio/media/led-0.webp", "assets/our-car/studio/media/led-1.webp", "assets/our-car/studio/media/led-2.webp"], "fog": "assets/our-car/studio/media/fog-0.webp"};
    const control=$('.motion-control'),fx=$('.studio-fx'),wall=$('.light-bank');
    // Local files have opaque origins and CSS masks require CORS.
    if(location.protocol==='file:'){
      const script=document.createElement('script');
      script.src='assets/our-car/studio/media/local-masks.js';
      script.onload=()=>{
        textures.spec=window.localGlossMasks;
        delete window.localGlossMasks;
        if(initialMaskPending)sweep(active,1,true);
      };
      document.head.append(script);
    }
    let initialMaskPending=false;
    const stripNodes=[];
    let paused=reduced.matches,visible=true,mounted=false,active=-1,lastDepth=-1;
    const chases=new Map();
    let currentShot=null,mouseFrame=0,moveX=0,moveY=0,animating=false,initial=true;
    let timer=0, direction=1, moving=false;
    function schedule(wait){
      clearTimeout(timer);
      if(!running()||moving||active<0||fleet[active].soon)return;
      timer=setTimeout(()=>{
        if(!running()||moving)return;
        sweep(active,direction);
        direction=-direction;
        schedule(compactDevice?9600:5650);
      },wait);
    }
    function layer(parent,name,url){
      const node=document.createElement(url?'img':'div');
      node.className=name;node.setAttribute('aria-hidden','true');
      if(url){node.alt='';node.draggable=false;node.src=url;}
      parent.append(node);return node;
    }
    for(const side of [-1,1]){
      for(let i=0;i<3;i++){
        const strip=layer(wall,'led-strip',textures.led[i]);
        strip.style[side<0?'left':'right']=((28+66*i-40)/16)+'%';
        if(side>0)strip.style.transform='scaleX(-1)';
        strip.style.animationDelay=(-i*.58)+'s';
        stripNodes.push(strip);
      }
    }
    const fog=layer(fx,'fog-sheet');
    fog.style.backgroundImage='url('+textures.fog+')';
    const parts=slides.map(({pic})=>{
      const box=pic.parentElement;
      return {box,pic};
    });
    function load(i){
      const part=parts[i];
      if(part.mirror)return;
      const {box,pic}=part;
      const asset=slides[i].asset;
      pic.style.background='center/100% 100% no-repeat url('+asset.preview+')';
      pic.onload=()=>pic.style.removeProperty('background');
      pic.onerror=()=>{pic.onerror=null;pic.src=asset.preview};
      pic.src=fileFor(asset);
      part.mirror=layer(box,'mirror',textures.mirror[i]);
      box.prepend(part.mirror);
      part.flank=layer(box,'flank-photo',textures.side[i]);
      part.gloss=layer(box,'studio-sheen');part.gloss.hidden=true;
      part.band=layer(part.gloss,'gloss-band');
    }
    function running(){
      return mounted&&visible&&!document.hidden&&!moments.visible&&!paused&&lastDepth>0;
    }
    function clearPointer(){
      cancelAnimationFrame(mouseFrame);mouseFrame=0;
      if(active>=0)parts[active].box.style.removeProperty('translate');
    }
    function sync(){
      const play=running();
      if(play!==animating){
        animating=play;
        main.classList.toggle('studio-running',play);
        if(play)schedule(3500);
        else{
          clearTimeout(timer);
          clearPointer();currentShot?.cancel();
          for(const a of chases.values())a.cancel();
          chases.clear();
        }
      }
      control.hidden=page!==0;
      control.setAttribute('aria-pressed',String(!paused));
      control.title=paused?'Play studio animation':'Pause studio animation';
    }
    function sweep(i,dir=1,intro=false){
      if(!running()||moving||i<0||fleet[i].soon)return;
      const part=parts[i];
      if(!part?.band)return;
      if(location.protocol==='file:' && !textures.spec[i].startsWith('data:')){
        initialMaskPending=true;
        return;
      }
      if(!part.mask){
        const mask=part.mask=new Image();
        mask.onload=()=>{
          part.gloss.style.maskImage='url('+textures.spec[i]+')';
          if(active===i&&running()&&!moving)sweep(i,dir,intro);
        };
        mask.src=textures.spec[i];
        return;
      }
      if(!part.gloss.style.maskImage)return;
      const start=dir>0?-125:125;
      currentShot?.cancel();
      part.gloss.style.opacity=1;part.gloss.hidden=false;
      const shot=currentShot=part.band.animate([
        {transform:'translate3d('+start+'%,0,0)',opacity:0},
        {opacity:1,offset:.24},{opacity:.96,offset:.72},
        {transform:'translate3d('+(-start)+'%,0,0)',opacity:0}
      ],{duration:intro?850:770,delay:intro?660:12,easing:'cubic-bezier(.26,.58,.52,.92)',fill:'backwards'});
      shot.onfinish=shot.oncancel=()=>{if(currentShot===shot||active!==i)part.gloss.hidden=true};
    }
    function change(distance){
      direction=distance>0?-1:1;
      moving=true;
      clearTimeout(timer);
      currentShot?.cancel();
      clearPointer();
    }
    function update(i,depth,pos){
      const changed=active!==i;
      if(changed){clearPointer();currentShot?.cancel();active=i;}
      if(depth!==lastDepth||control.hidden!==(page!==0)){
        lastDepth=depth;
        fx.style.opacity=depth;
        sync();
      }
      if(initial&&depth>.96&&i===wrap(horizontal.target)){
        if(initial&&running())stripNodes.forEach((el,n)=>{
          const delay=130+(2-n%3)*100;
          chases.set(el,el.animate([{opacity:0},{opacity:.95},{opacity:.75}],{delay,duration:390,fill:'backwards'}));
        });
        sweep(i,1,true);
      }
      initial=false;
      if(moving&&!drag&&Math.abs(pos-horizontal.target)<.00001){
        moving=false;
        schedule(80);
      }
    }
    // Blend two cached versions. No dynamic blur on the full-size vehicle.
    function reflect(i,overview,side){
      const part=parts[i],v=1-ease(.03,.91,side);
      part.pic.style.opacity=1-ease(.25,.67,side);
      part.flank.style.opacity=ease(.27,.69,side);
      part.mirror.style.opacity=overview*(small.matches ? .39:.44)*(1-side*.52);
      if(!part.gloss.hidden)part.gloss.style.opacity=overview*v;
    }
    const visibleObserver=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()});
    const galleryObserver=new MutationObserver(sync);
    function start(signal){
      mounted=true;
      control.addEventListener('click',()=>{paused=!paused;sync();if(animating)sweep(active)},{signal});
      main.addEventListener('pointermove',e=>{
        if(!animating||moving||compactDevice||e.pointerType!=='mouse'||e.buttons||e.target.closest('button'))return;
        moveX=e.clientX;moveY=e.clientY;
        if(!mouseFrame)mouseFrame=requestAnimationFrame(()=>{
          mouseFrame=0;
          if(!animating||moving||active<0)return;
          const rect=main.getBoundingClientRect();
          const dx=(moveX-rect.left-rect.width/2)*.012;
          const dy=(moveY-rect.top-rect.height/2)*.009;
          parts[active].box.style.translate=dx.toFixed(2)+'px '+dy.toFixed(2)+'px';
        });
      },{signal});
      main.addEventListener('pointerleave',clearPointer,{signal});
      main.addEventListener('pointerdown',clearPointer,{signal});
      reduced.addEventListener('change',()=>{paused=reduced.matches;sync()},{signal});
      document.addEventListener('visibilitychange',sync,{signal});
      galleryObserver.observe($('.pf'),{attributes:true,attributeFilter:['hidden']});
      visibleObserver.observe(main);sync();
    }
    function stop(){moving=false;mounted=false;sync();visibleObserver.disconnect();galleryObserver.disconnect()}
    return {start,stop,update,change,reflect,load};
  })();

  const desktop = [
    [50, 52.5, 1],
    [68, 50, 1.02],
    [31, 50, 0.97],
  ];
  const mobile = [
    [50, 46, 1],
    [58, 26, 0.79],
    [42, 26, 0.84],
  ];
  function show(el, amount, x = 0, y = 0) {
    if(amount<.001 && el.style.visibility==='hidden')return;
    el.style.opacity = amount;
    el.style.visibility = amount < 0.001 ? 'hidden' : 'inherit';
    el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  }
  // Progress between camera positions. The stage, header and footer stay fixed.
  function render() {
    if (!controller) return;
    const pos = horizontal.pos,
      active = wrap(Math.round(pos)),
      p = wrap(vertical.pos, 3),
      nextPage = Math.round(p) % 3;
    if (current !== active) {
      const firstVisit=current===-1;
      current = active;
      if(firstVisit || active===wrap(horizontal.target) || drag)centerCard(active,firstVisit);
      if(!compactDevice && !firstVisit && nextPage===0 && !reduced.matches && (drag || active===wrap(horizontal.target)))countBest(active);
      moments.vehicle(fleet[active].id);
      counter.textContent = String(current + 1).padStart(2, '0');
      slides.forEach(({ btn, el }, i) => {
        btn.setAttribute('aria-pressed', i === active);
        el.setAttribute('aria-hidden', i !== active);
      });
    }
    if (page !== nextPage) {
      page = nextPage;
      main.dataset.page = page;
      tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === page));
      go.classList.remove('mo-cue');
      go.innerHTML = ['Specifications', 'Achievements', 'Race Moments'][page] + arrow;
      if (page === 2) moments.cue();
    }
    const phone = small.matches,
      poses = phone ? mobile : desktop,
      k = Math.floor(p),
      f = p - k;
    const start = poses[k],
      end = poses[(k + 1) % 3],
      arc = Math.sin(Math.PI * f) ** 2;
    const annotated = fleet[active].specs ? 1 - ease(0, 0.5, Math.abs(offset(active - pos))) : 0;
    const mapWeight = (k === 0 ? f : k === 1 ? 1 - f : 0) * annotated;
    const lift = arc * (phone ? 1 : 1.6);
    const zoomArc = arc * (phone ? 0.07 : k === 1 ? 0.035 : 0.105);
    const x = mix(start[0], end[0], f) - mapWeight * (phone ? 5 : 9),
      y = mix(start[1], end[1], f) + mapWeight * (phone ? 21 : 0) - lift;
    const zoom = mix(start[2], end[2], f) + mapWeight * (phone ? 0.14 : -0.11) + zoomArc;
    const overview = Math.abs(offset(p, 3)),
      technical = Math.abs(offset(p - 1, 3)),
      achieved = Math.abs(offset(p - 2, 3));
    const shift = ease(0, 0.72, overview);
    const galleryDepth=1-ease(.08,.30,overview);
    // Batch visibility and size reads before per-slide transforms.
    const range=galleryDepth>0?1.49:1;
    for(let i=0;i<slides.length;i++){
      const slide=slides[i],hidden=Math.abs(offset(i-pos))>=range;
      if(slide.el.hidden!==hidden)slide.el.hidden=hidden;
      if(!hidden)studio.load(i);
    }
    const stageWidth=viewportWidth||main.clientWidth,stageHeight=viewportHeight||main.clientHeight;
    for(const slide of slides){
      if(slide.el.hidden || (slide.w===stageWidth&&slide.h===stageHeight&&slide.rw&&slide.rh))continue;
      slide.w=stageWidth;slide.h=stageHeight;
      slide.rw=slide.pic.offsetWidth/Math.max(stageWidth,1);
      slide.rh=slide.pic.offsetHeight/Math.max(stageHeight,1);
    }
    studio.update(active,galleryDepth,pos);


    if(lastShade!==shift && phone){shade.style.opacity=shift; lastShade=shift}
    go.style.opacity = 1 - ease(0.18, 0.5, Math.min(f, 1 - f));
    slides.forEach(({ el, visual, name, score, tech, record }, i) => {
      const d = offset(i - pos),
        u = Math.abs(d);
      if(el.hidden)return;
      const visible = 1 - ease(0.01, 0.34, u);
      const step = phone ? 78 : 63;
      const side=ease(.02,1,u)*galleryDepth;
      const relativeWidth=slides[i].rw,relativeHeight=slides[i].rh;
      const nearScale=phone ? .85 : .96;
      const farScale=Math.min(phone ? .53 : .69,(phone ? .34 : .37)/Math.max(.1,relativeHeight));
      const peek=Math.min(phone?10.5:16,relativeWidth*farScale*69);
      const edge=50+relativeWidth*farScale*50-peek;
      const spacing=mix(step,edge,galleryDepth);
      const distance=d*spacing;
      
      let cx = x, cy = y, scale = zoom;
      const framing = fleet[i].framing;
      if (framing) {
        const views = phone ? framing.mobile : framing.desktop;
        const from = views[k], to = views[(k + 1) % 3];
        cx = mix(from[0], to[0], f);
        cy = mix(from[1], to[1], f) - lift;
        scale = mix(from[2], to[2], f) + zoomArc;
      }
      const anchor=fleet[i].soon ? .25 : .5;
      const contact=(phone?59:68)-relativeHeight*nearScale*anchor*100;
      cy+=galleryDepth*(Math.max(phone?44:cy-1.45,Math.min(phone?55:58,contact))-cy);
      const activeScale=scale*mix(1,nearScale,galleryDepth);
      const carScale=mix(activeScale*(1-Math.min(1,u*u)*.28*(1-galleryDepth)),farScale,side);
      visual.style.transform='translate3d('+(cx-50+distance)+'%,'+(mix(cy,phone?47:54,side)-50)+'%,0) scale('+carScale+')';
      visual.style.opacity=mix(1-ease(.26,.97,u),(1-.16*side)*(1-ease(1,1.48,u)),galleryDepth);
      visual.style.zIndex=String(2-Math.min(2,Math.round(u*2)));
      studio.reflect(i, galleryDepth,side);
      const hero = 1 - ease(0.02, 0.48, overview);
      show(name, hero * visible, d * 45, 26*(1-visible)-42*(1-hero));
      name.style.scale = 1 + 0.06 * (1 - hero);
      show(score, (1 - ease(0, 0.35, overview)) * visible, -32 * (1 - hero));
      const s = 1 - ease(0.09, 0.46, technical),
        r = 1 - ease(0.08, 0.46, achieved);
      show(tech, s * visible, -(phone ? 24 : 64) * (1 - s) + d * 80);
      show(record, r * visible, (phone ? 24 : 64) * (1 - r) + d * 80);
      drawDiagram(slides[i], (1 - ease(0, 0.145, technical)) * (1 - ease(0, 0.145, u)), phone);
    });
  }
  function pause(axis) {
    cancelAnimationFrame(axis.frame);
    axis.frame = 0;
  }
  function travel(axis, n, directTab = false) {
    if (moments.visible) return;
    if (!directTab && axis === vertical && axis.frame && n > axis.target && wrap(axis.target,3) === 2) return;
    if (!directTab && axis === vertical && wrap(axis.target,3) === 2 && n > axis.target && page === 2 && !axis.frame) {
      axis.pos = axis.target;
      render();
      moments.open();
      return;
    }
    pause(axis);
    axis.target = n;
    const origin = axis.pos,
      dist = n - origin;
    if (reduced.matches || Math.abs(dist) < 0.001) {
      axis.pos = n;
      render();
      return;
    }
    if(axis===horizontal){
      studio.change(dist);
      studio.load(wrap(n));
    }
    const start = performance.now(),
      duration =
        axis === vertical
          ? (compactDevice?490:Math.min(900, 240 + 640 * Math.abs(dist)))
          : (compactDevice?Math.min(570,310+160*Math.abs(dist)):Math.min(970,430+320*Math.abs(dist)));
    function tick(time) {
      const f = clamp((time - start) / duration);
      const progress = axis === vertical ? f * f * (3 - 2 * f) : 1 - Math.pow(1 - f, 4) * (1 + 4 * f);
      axis.pos = f === 1 ? n : origin + dist * progress;
      render();
      axis.frame = f < 1 ? requestAnimationFrame(tick) : 0;
    }
    axis.frame = requestAnimationFrame(tick);
  }
  const prev = $('.prev'),
    next = $('.next');
  prev.innerHTML = next.innerHTML = arrow;

  function startDrag(e) {
    if (!root.classList.contains('at-top') || e.target.closest('button') || !e.isPrimary || e.button !== 0)
      return;
    root.focus({ preventScroll: true });
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, axis: null, start: performance.now() };
    main.setPointerCapture(e.pointerId);
  }
  function moveDrag(e) {
    if(!drag && e.pointerType==='mouse')main.classList.toggle('on-flank',!!flank(e));
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) <= 6) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) ? horizontal : vertical;
      pause(drag.axis);
      if(drag.axis===horizontal)studio.change(-dx);
      drag.origin = drag.axis.pos;
      drag.span =
        drag.axis === vertical ? main.clientHeight * 0.55 : main.clientWidth * (small.matches ? 0.78 : 0.63);
    }
    // Keep the photo cue anchored until the upward gesture is committed.
    if (drag.axis === vertical && wrap(vertical.target,3) === 2 && dy < 0) {
      vertical.pos = vertical.target;
      render();
      return;
    }
    const a = drag.axis,
      delta = a === vertical ? dy : dx;
    a.pos = drag.origin - Math.max(-1, Math.min(1, delta / drag.span));
    if (!reduced.matches&&!dragFrame)dragFrame=requestAnimationFrame(()=>{dragFrame=0;render()});
  }
  let dragFrame=0;
  function release(e, cancelled = false) {
    if (!drag || e.pointerId !== drag.id) return;
    const g = drag;
    if(dragFrame){cancelAnimationFrame(dragFrame);dragFrame=0}
    drag = null;
    const axis = g.axis;
    if (!axis) {
      if(!cancelled){
        const dir=flank(e);
        if(dir)travel(horizontal,horizontal.target+dir);
      }
      return;
    }
    const delta = axis === vertical ? e.clientY - g.y : e.clientX - g.x;
    const threshold = axis === vertical ? 40 : Math.min(95, main.clientWidth * 0.15);
    const flick = performance.now() - g.start < 340 && Math.abs(delta) > 26;
    const change = !cancelled && (Math.abs(delta) > threshold || flick);
    let destination = Math.round(axis.pos);
    if (change) {
      const dir = -Math.sign(delta);
      destination = dir > 0 ? Math.floor(g.origin + 0.04) + 1 : Math.ceil(g.origin - 0.04) - 1;
    }
    travel(axis, destination);
  }
  let lastWheel = -Infinity,
    wheelSum = 0,
    wheelAxis = null,
    locked = false;
  function onWheel(e) {
    if (e.ctrlKey || drag || !root.classList.contains('at-top')) return;
    const axis = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? horizontal : vertical;
    const delta = axis === horizontal ? e.deltaX : e.deltaY;
    if (!delta) return;
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 170) {
      locked = false;
      wheelSum = 0;
      wheelAxis = null;
    }
    lastWheel = now;
    if (locked) return;
    if (!wheelAxis) wheelAxis = axis;
    if (wheelAxis !== axis) return;
    wheelSum += delta * (e.deltaMode ? 36 : 1);
    if (Math.abs(wheelSum) >= 26) {
      locked = true;
      if (!axis.frame || Math.sign(wheelSum) !== Math.sign(axis.target - axis.pos))
        travel(axis, axis.target + Math.sign(wheelSum));
    }
  }
  function onKey(e) {
    if (moments.visible || !root.classList.contains('at-top') || e.altKey || e.ctrlKey || e.metaKey || drag) return;
    const horizontalKey = ['ArrowLeft', 'ArrowRight'].includes(e.key);
    if (!horizontalKey && !['ArrowUp', 'ArrowDown', 'PageDown', 'PageUp'].includes(e.key)) return;
    e.preventDefault();
    const axis = horizontalKey ? horizontal : vertical;
    if (!e.repeat || !axis.frame)
      travel(axis, axis.target + (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key) ? -1 : 1));
  }
  // Only the scene owns swipes. The tabs and picker remain native scroll areas
  // for reaching the competition link and the site footer.
  function updateScroll() {
    root.classList.toggle('at-top', window.scrollY <= 1);
  }
  let controller,lastShade;
  let viewportWidth=0, viewportHeight=0;
  const observer=new ResizeObserver(entries=>{
    const {width,height}=entries[0].contentRect;
    if(!width||!height)return;
    viewportWidth=width;viewportHeight=height;
    for(const slide of slides)slide.bounds=null;
    render();
  });
  return function setActive(active) {
    if (!active) {
      moments.reset();
      if (!controller) return;
      endReveal();
      studio.stop();
      cancelAnimationFrame(dragFrame);dragFrame=0;
      cancelAnimationFrame(followFrame);
      controller.abort();
      controller = null;
      observer.disconnect();viewportWidth=viewportHeight=0;
      if (drag && main.hasPointerCapture(drag.id)) main.releasePointerCapture(drag.id);
      drag = null;
      for (const axis of [horizontal, vertical]) {
        pause(axis);
        axis.pos = axis.target;
      }
      return;
    }
    root.focus({ preventScroll: true });
    updateScroll();
    if (controller) return;
    controller = new AbortController();
    const { signal } = controller;
    initStudioMeter(signal);
    lastWheel = -Infinity;
    tabs.forEach((b, i) =>
      b.addEventListener('click', () => travel(vertical, vertical.target + offset(i - vertical.target, 3), true), {
        signal,
      })
    );
    slides.forEach(({ btn, pic }, i) => {
      btn.addEventListener(
        'click',
        () => travel(horizontal, horizontal.target + offset(i - horizontal.target)),
        { signal }
      );

    });
    go.addEventListener('click', () => travel(vertical, vertical.target + 1), { signal });
    prev.addEventListener('click', () => travel(horizontal, horizontal.target - 1), { signal });
    next.addEventListener('click', () => travel(horizontal, horizontal.target + 1), { signal });
    main.addEventListener('pointerdown', startDrag, { signal });
    main.addEventListener('pointermove', moveDrag, { signal });
    main.addEventListener('pointerup', (e) => release(e), { signal });
    for (const type of ['pointercancel', 'lostpointercapture'])
      main.addEventListener(type, (e) => release(e, true), { signal });
    main.addEventListener('wheel', onWheel, { passive: false, signal });
    root.addEventListener('keydown', onKey, { signal });
    window.addEventListener('scroll', updateScroll, { passive: true, signal });
    small.addEventListener('change', render, { signal });
    for(const type of ['pointerdown','keydown','wheel','click'])
      root.addEventListener(type,endReveal,{signal,capture:true,passive:true});
    studio.start(signal);
    observer.observe(main);
    window.addEventListener('resize',()=>centerCard(current,true),{signal});
    function refreshBounds(){
      for(const slide of slides)slide.bounds=null;
      render();
    }
    document.fonts.ready.then(refreshBounds);
    document.fonts.addEventListener('loadingdone', refreshBounds, { signal });
    render();
    revealGarage();
  };
}


// Optional diagnostic. No frame loop or DOM updates until explicitly enabled.
function initStudioMeter(signal){
  let frame=0;
  const meter=document.createElement('output');
  meter.setAttribute('aria-hidden','true');
  meter.style.cssText='position:fixed;top:2px;left:2px;z-index:9999;padding:4px 7px;background:#09090bf0;color:#fff;font:12px monospace;pointer-events:none';
  function toggle(){
    if(meter.isConnected){meter.remove();cancelAnimationFrame(frame);return}
    meter.textContent='… FPS';document.body.append(meter);
    let start=0,n=0,prev=0;
    function tick(t){
      if(t-prev>900||!start){start=t;n=0}
      else n++;
      prev=t;
      if(t-start>=1000){
        meter.textContent=(n*1000/(t-start)).toFixed(1)+' FPS';
        start=t;n=0;
      }
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  if(new URLSearchParams(location.search).get('fps')==='1'||location.hash==='#fps')toggle();
  window.addEventListener('keydown',e=>{
    if(e.code==='KeyF'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest('input,textarea,[contenteditable]'))toggle();
  },{signal});
  signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);meter.remove()},{once:true});
}

window.createOurCar=createOurCar;
})();
