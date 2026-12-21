function createRaceGallery(root, finishTravel) {
 const SEM='Shell Eco-Marathon',KMHE='KMHE';
 const ghes='https://www.linkedin.com/posts/apatte62-brawijaya-team_apatte62-universitasbrawijaya-ghes2026-activity-7487771795970781184-zOJ5';
 const shots=[
 {file:'anagata.webp',key:'sunset',event:SEM,year:2026,model:'Anagata FCV',place:'Lusail, Qatar',alt:'Anagata FCV on a sunlit bend at Lusail International Circuit.',story:'Anagata FCV rounds a bend at sunset. On its fifth run, Apatte62 recorded 538.4 km/m³ to win the Prototype Hydrogen Fuel Cell class.',link:'https://results.sem-app.com/app/sem_2026_qa/team/ID0021002',label:'Results'},
 {file:'marsela.webp',key:'line',event:SEM,year:2026,model:'Marsela EV',place:'Lusail, Qatar',alt:'Marsela EV, number 702, on the main straight at Lusail.',story:'Marsela EV passes the pit wall at Lusail. Its best run of 213.3 km/kWh earned Apatte62 fourth place in Urban Concept Battery Electric.',link:'https://results.sem-app.com/app/sem_2026_qa/team/ID0021001',label:'Results'},
 {file:'diesel.webp',key:'diesel',event:KMHE,year:2026,model:'Nogososro Diesel',place:'Jember, Indonesia',alt:'Apatte62’s red and white Nogososro Diesel passing trees on the KMHE course.',story:'Nogososro Diesel races past the trees in Jember. Apatte62 won the Prototype Diesel class with a fuel efficiency of 585.18 km/L.',link:'https://swaindonesia.com/apatte62-brawijaya-borong-dua-gelar-juara-mobil-hemat-energi-2026/',label:'Swa News'},
 {file:'gasoline.jpg',key:'gasoline',event:KMHE,year:2025,model:'Marsela ICE Gasoline',place:'Jember, Indonesia',alt:'Marsela ICE Gasoline, number 602, turns past spectators at Universitas Jember.',story:'Marsela ICE Gasoline takes the bend at Universitas Jember. Apatte62 finished second in the Urban Gasoline class.',link:'https://jatim.antaranews.com/berita/996533/tim-apatte-62-brawijaya-sumbangkan-dua-gelar-di-ajang-kmhe-2025',label:'ANTARA'},
 {file:'gesits.webp',key:'bike',portrait:true,event:'PLN ICE',year:2026,model:'Gesits G1',place:'Kenjeran Park, Surabaya',alt:'Rider on Apatte62’s number 101 Gesits G1 under the PLN ICE start banner.',story:'Apatte62’s Gesits G1 waits at the start. The team took first place in both racing and engineering design in the Standard Modified class of Drag EV.',link:'https://www.its.ac.id/news/umumkan-juara-pln-ice-2026-lahirkan-para-inovator-muda-berprestasi/',label:'ITS News'},
 {file:'hydropulse.webp',key:'car',event:'GHES',year:2026,model:'Hydropulse',place:'Jakarta, Indonesia',alt:'The blue and white Hydropulse in the lineup outside the Jakarta International Convention Center.',story:'Hydropulse joins the vehicle lineup at the Global Hydrogen Ecosystem Summit & Exhibition. Apatte62 developed the hydrogen car with PLN Puslitbang.',link:ghes,label:'Apatte62'},
 {file:'motor.webp',key:'booth',portrait:true,event:'GHES',year:2026,model:'Hydropulse Moto',place:'Jakarta, Indonesia',alt:'The red Hydropulse motorcycle on display at the PLN booth.',story:'At the PLN booth, Apatte62 presented its red Hydropulse motorcycle alongside the team’s other hydrogen projects at the Jakarta International Convention Center.',link:ghes,label:'Apatte62'},
 ];
 const src=item=>'assets/our-car/gallery/photos/' + item.file;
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

 const photos=shots.map((s,i)=>{
   const frame=document.createElement('div');frame.className='shot '+(s.key||'')+(s.portrait?' portrait':'');frame.hidden=true;
   const img=new Image();img.src=src(s);img.alt=s.alt;img.draggable=false;frame.append(img);canvas.append(frame);
   const tick=document.createElement('button');tick.type='button';tick.textContent=['Anagata FCV','Marsela EV','Nogososro','Marsela ICE','Gesits G1','Hydropulse Car','Hydropulse Moto'][i];tick.dataset.num=pad(i+1);tick.setAttribute('aria-label','View '+s.model);
   tick.onclick=e=>{if(!e.detail||!scrubbed)select(i);};years.append(tick);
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
   const delta=photos[1].tick.getBoundingClientRect().x-base.x;
   return Math.max(0,Math.min(photos.length-1,Math.round((x-base.x-base.width/2)/delta)));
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
     mini.style.objectPosition=points[i];if(mini.src!==photos[i].img.src)mini.src=photos[i].img.src;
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
   photos.forEach(({frame,img},j)=>{
     frame.hidden=i!==j;frame.style.cssText='';img.style.transform='';
   });
 }
 function stop(){
   cancelAnimationFrame(raf);
   slide=null;
   single(index);
 }
 function start(i,direction){
   const next=photos[i].frame;
   next.hidden=false;next.style.zIndex='2';
   slide={origin:index,end:i,dir:direction,p:0};draw(0);
 }
 // The leading edge of the next shot follows the pointer.
 function draw(p){
   const {origin,end,dir}=slide,old=photos[origin],next=photos[end];
   slide.p=p;
   const x=100-117*p;
   let a=x,b=x+17;
   if(dir<0){a=100-x;b=100-x-17;}
   const edge=dir>0?100:0;
   next.frame.style.clipPath='polygon('+a+'% 0,'+edge+'% 0,'+edge+'% 100%,'+b+'% 100%)';
   next.img.style.transform='translateX('+(dir*10*(1-p))+'%) scale('+(1+.12*(1-p))+')';
   old.img.style.transform='translateX('+(-dir*5*p)+'%) scale('+(1+.12*p)+')';
   old.frame.style.filter='brightness('+(1-.46*p)+')';
   next.frame.style.setProperty('--angle',dir>0?'1':'-1');
   next.frame.style.setProperty('--seam',((dir>0?a:b)+8.5)+'%');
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
 const entry=root.querySelector('.album-entry'), preview=entry.querySelector('.glimpse'), photo=new Image();
 photo.alt='';
 preview.prepend(photo);
 entry.hidden=false;
 const points=['center bottom','70% 82%','48% 70%','65% 59%','center 67%','center','center 55%'];
 const models=['anagata-fcv','marsela-ev','nogososro','marsela-ice-gasoline','gesits-g1','hydropulse','hydropulse-motorcycle'];
 let from=entry,cover=0;
 function vehicle(id){
   cover=Math.max(0,models.indexOf(id));
   const item=shots[cover];
   photo.src=photos[cover].img.src;photo.style.objectPosition=points[cover];
   preview.querySelector('small').textContent=item.event+' '+item.year;
   preview.querySelector('strong').textContent=item.model;
   entry.setAttribute('aria-label','Open gallery, '+shots.length+' photos, starting with '+item.model);
   const old=go.querySelector('img');if(old)old.src=photos[cover].img.src;
 }
 entry.onpointerleave=()=>entry.classList.remove('quiet');
 entry.onblur=()=>entry.classList.remove('quiet');
 entry.onkeydown=e=>{if(e.key==='Escape')entry.classList.add('quiet')};
 entry.onclick=()=>open(true);
 function cue(){
   go.classList.add('mo-cue');
   const shot=new Image();shot.src=photos[cover].img.src;shot.alt='';go.prepend(shot);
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
   // Finish a pending vehicle selection before reading the cover or thumbnail.
   finishTravel();
   root.scrollIntoView({block:'start',behavior:'instant'});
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
   peek.classList.remove('visible');
   album.getAnimations({subtree:true}).forEach(a=>a.cancel());
   garage.forEach(e=>e.inert=false);
   album.hidden=true;sheet.hidden=true;album.style.backgroundColor='';
   [q('.pf-bar'),q('.pf-caption'),q('.sf'),q('.pf-nav'),years].forEach(el=>el.style.opacity='');sheet.style.opacity='';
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
