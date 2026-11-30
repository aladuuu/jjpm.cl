'use strict';
const $ = id => document.getElementById(id);
const make = (tag, className, text) => {const node=document.createElement(tag);if(className) node.className=className;if(text!==undefined) node.textContent=text;return node;};
const STORAGE_KEY='clemente-adventure-v2';
let saved={};let canSave=true;
try {saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')||{};} catch {canSave=false;}
let chapter=Number.isInteger(saved.chapter)&&saved.chapter>=0&&saved.chapter<chapters.length?saved.chapter:0;
let feature=0;
let question=Number.isInteger(saved.question)&&saved.question>=0&&saved.question<questions.length?saved.question:0;
const completed=new Set((Array.isArray(saved.completed)?saved.completed:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<questions.length));
const discovered=new Set((Array.isArray(saved.discovered)?saved.discovered:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<features.length));
let answered=false;
let speakingButton=null;
let currentNarration=null;
let readingFrame=0;
let activeReadingWord=null;
let activeReadingBlock=null;
function clearReadingHighlight(){
  cancelAnimationFrame(readingFrame);readingFrame=0;
  activeReadingWord?.classList.remove('is-reading');activeReadingWord=null;activeReadingBlock=null;
}
function renderReadingWords(element,text,start){
  let index=start;
  element.replaceChildren(...text.split(/(\s+)/).filter(Boolean).map(part=>{
    if(/^\s+$/.test(part))return document.createTextNode(part);
    const word=make('span','reading-word',part);word.dataset.wordIndex=index++;return word;
  }));
  return index;
}
function startReadingHighlight(player,key){
  clearReadingHighlight();
  const isHelp=key.startsWith('help-');
  const isAnatomy=key.startsWith('feature-')||key==='inside';
  const timing=(isHelp?helpTimings:isAnatomy?anatomyTimings:chapterTimings)[key];
  const root=isHelp?$('section-help-dialog'):key==='inside'?document.querySelector('.inside-grid'):key.startsWith('feature-')?document.querySelector('.feature-answer'):$('story-panel');
  const follow=$(isAnatomy?'follow-anatomy-reading':'follow-reading');
  const words=[...root.querySelectorAll('.reading-word')];
  if(!timing||timing.src!==narrationAudio.entries[key].src||words.length!==timing.words.length||words.some((w,i)=>w.textContent!==timing.words[i][2]))return;
  function update(){
    if(currentNarration!==player){clearReadingHighlight();return;}
    const time=player.currentTime;
    const index=timing.words.findIndex(([start,end])=>time>=start&&time<end);
    const next=index<0?null:words[index];
    if(next!==activeReadingWord){
      activeReadingWord?.classList.remove('is-reading');activeReadingWord=next;
      if(next){
        next.classList.add('is-reading');const block=next.closest('p,h2,h3,li');
        if(isHelp){
          const rect=next.getBoundingClientRect();const bounds=root.getBoundingClientRect();
          const top=Math.max(0,bounds.top)+24;const bottom=Math.min(innerHeight,bounds.bottom)-24;
          if(rect.top<top||rect.bottom>bottom)root.scrollBy({top:rect.top-(top+bottom)/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        }else if(block!==activeReadingBlock){
          activeReadingBlock=block;
          const rect=next.getBoundingClientRect();
          if(follow.checked&&(rect.top<80||rect.bottom>innerHeight-70))next.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        }else if(follow.checked){
          const rect=next.getBoundingClientRect();
          if(rect.top<70||rect.bottom>innerHeight-45)next.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        }
      }
    }
    readingFrame=requestAnimationFrame(update);
  }
  update();
}
function saveProgress(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify({chapter,question,completed:[...completed],discovered:[...discovered]}));}catch{canSave=false;}}
function stopReading(){
  clearReadingHighlight();
  const player=currentNarration;currentNarration=null;
  if(player){player.pause();player.removeAttribute('src');player.load();}
  if(speakingButton){speakingButton.classList.remove('is-speaking');speakingButton.innerHTML=speakingButton.dataset.original;speakingButton.setAttribute('aria-pressed','false');speakingButton=null;}
}
// Ten chapters, with keyboard navigation and a separate listening control.
chapters.forEach((item,index)=>{
  const tab=make('button','','');tab.type='button';tab.role='tab';tab.id=`chapter-tab-${index}`;
  tab.setAttribute('aria-controls','story-panel');tab.dataset.chapter=index;
  const icon=make('span','',item.icon);icon.setAttribute('aria-hidden','true');tab.append(icon,document.createTextNode(item.label));
  tab.addEventListener('click',()=>setChapter(index));
  tab.addEventListener('keydown',event=>{
    let next=index;
    if(event.key==='ArrowRight')next=(index+1)%chapters.length;
    else if(event.key==='ArrowLeft')next=(index+chapters.length-1)%chapters.length;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=chapters.length-1;
    else return;
    event.preventDefault();setChapter(next,true);
  });
  $('story-tabs').append(tab);
});
const tabs=[...document.querySelectorAll('[data-chapter]')];
function setChapter(index,focus=false){
  stopReading();chapter=index;const item=chapters[index];
  $('chapter-time').textContent=item.time;
  let wordIndex=renderReadingWords($('chapter-title'),item.title,0);
  $('chapter-text').replaceChildren(...item.paragraphs.map(text=>{const p=make('p');wordIndex=renderReadingWords(p,text,wordIndex);return p;}));
  renderReadingWords($('chapter-wonder'),'Ahora imagina: '+item.wonder,wordIndex);
  const image=chapterImages[index];const photo=photos.find(p=>p.file===image.file);const storyPhoto=$('story-photo');
  storyPhoto.src=image.file;storyPhoto.alt=image.alt||photo.alt;storyPhoto.width=image.width;storyPhoto.height=image.height;
  $('story-photo-caption').textContent=image.caption;
  $('chapter-progress').textContent=`Capítulo ${index+1} de ${chapters.length}`;
  $('story-panel').setAttribute('aria-labelledby',tabs[index].id);
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;});
  $('previous-chapter').disabled=index===0;$('next-chapter').textContent=index===chapters.length-1?'Volver al primer capítulo':'Siguiente capítulo';
  saveProgress();if(focus)tabs[index].focus({preventScroll:true});
}
$('next-chapter').addEventListener('click',()=>setChapter((chapter+1)%chapters.length,true));
$('previous-chapter').addEventListener('click',()=>{if(chapter>0)setChapter(chapter-1,true);});
// Keep a single marker visible so the anatomy remains legible on a phone.
const groupNames=['LA CABEZA','EL CUERPO','LAS PATAS'];
function setFeature(index){
  stopReading();feature=index;const item=features[index];discovered.add(index);
  const head=item.group===0;const img=$('anatomy-image');
  img.src=head?'assets/portada.webp':'assets/caballo.webp';
  img.alt=head?'Cabeza de un caballo árabe castaño, vista de frente':'Caballo árabe negro de cuerpo entero, visto de lado';
  img.width=head?1600:1920;img.height=head?1600:1280;
  $('anatomy-photo').classList.toggle('whole-horse',!head);
  $('feature-pin').style.left=item.x+'%';$('feature-pin').style.top=item.y+'%';
  let wordIndex=renderReadingWords($('feature-title'),item.name+'.',0);
  wordIndex=renderReadingWords($('feature-text'),item.text,wordIndex);
  renderReadingWords($('feature-task'),item.task,wordIndex);
  $('feature-category').textContent=groupNames[item.group];
  $('anatomy-progress').textContent=`${discovered.size} de ${features.length} partes descubiertas`;
  document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.group)===item.group)));
  $('feature-choices').setAttribute('aria-label','Partes de '+['la cabeza','el cuerpo','las patas'][item.group]);
  if($('feature-choices').dataset.group!==String(item.group)){
    $('feature-choices').dataset.group=item.group;$('feature-choices').replaceChildren();
    features.forEach((part,i)=>{if(part.group!==item.group)return;const b=make('button','feature-choice',part.name);b.type='button';b.dataset.feature=i;b.addEventListener('click',()=>setFeature(i));$('feature-choices').append(b);});
  }
  document.querySelectorAll('[data-feature]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.feature)===index)));
  saveProgress();
}
document.querySelectorAll('[data-group]').forEach(button=>button.addEventListener('click',()=>setFeature(features.findIndex(f=>f.group===Number(button.dataset.group)))));
$('next-feature').addEventListener('click',()=>setFeature((feature+1)%features.length));
// Internal anatomy follows the same visible word order as its narration.
let insideWordIndex=0;
document.querySelectorAll('.inside-grid h3,.inside-grid p').forEach(element=>{
  const text=element.textContent+(element.tagName==='H3'?'.':'');
  insideWordIndex=renderReadingWords(element,text,insideWordIndex);
});
document.querySelector('.inside-horse').addEventListener('toggle',event=>{
  if(!event.target.open&&speakingButton?.dataset.read==='inside')stopReading();
});
// Photo album and a native, keyboard-accessible lightbox.
let photoFilter='todos';let visiblePhotos=photos.map((_,i)=>i);let photoPosition=0;
function licenseLink(photo){const a=make('a','',photo.license);a.href=photo.licenseUrl||photo.source;a.target='_blank';a.rel='noopener noreferrer';return a;}
function showGallery(filter){
  photoFilter=filter;visiblePhotos=photos.flatMap((p,i)=>filter==='todos'||p.tags.includes(filter)?[i]:[]);
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
  $('gallery-count').textContent=`${visiblePhotos.length} ${visiblePhotos.length===1?'foto para explorar':'fotos para explorar'}`;
  $('photo-grid').replaceChildren(...visiblePhotos.map((index,position)=>{
    const p=photos[index];const figure=make('figure','album-photo');const button=make('button','photo-open');button.type='button';button.setAttribute('aria-label','Ver foto: '+p.title);
    const img=make('img');img.src=p.file;img.alt=p.alt;img.loading='lazy';img.width=1000;img.height=750;img.style.objectPosition=p.position||'center';
    const zoom=make('span','photo-zoom','Ver en grande');zoom.setAttribute('aria-hidden','true');button.append(img,zoom);button.addEventListener('click',()=>{photoPosition=position;updatePhoto();$('photo-dialog').showModal();});
    figure.append(button,make('figcaption','',p.title));return figure;
  }));
}
function updatePhoto(){const p=photos[visiblePhotos[photoPosition]];const img=$('large-photo');img.src=p.file;img.alt=p.alt;$('photo-dialog-title').textContent=p.title;$('photo-dialog-description').textContent=p.alt;$('photo-position').textContent=`Foto ${photoPosition+1} de ${visiblePhotos.length}`;const credit=$('photo-dialog-credit');credit.replaceChildren(document.createTextNode(p.author+' · '),licenseLink(p));}
function movePhoto(step){photoPosition=(photoPosition+step+visiblePhotos.length)%visiblePhotos.length;updatePhoto();}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>showGallery(b.dataset.filter)));
$('close-photo').addEventListener('click',()=>$('photo-dialog').close());
$('previous-photo').addEventListener('click',()=>movePhoto(-1));$('next-photo').addEventListener('click',()=>movePhoto(1));
$('photo-dialog').addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();movePhoto(1);}if(event.key==='ArrowLeft'){event.preventDefault();movePhoto(-1);}});
$('photo-dialog').addEventListener('click',event=>{if(event.target===$('photo-dialog')){const r=$('photo-dialog').getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)$('photo-dialog').close();}});
photos.filter(p=>p.file.includes('gallery/')).forEach(p=>{const line=make('p');const source=make('a','',p.title);source.href=p.source;source.target='_blank';source.rel='noopener noreferrer';line.append(source,document.createTextNode(' · '+p.author+' · '),licenseLink(p));$('gallery-credits').append(line);});
// Six missions of six questions, with progress saved only on this device.
missions.forEach((mission,i)=>{
  const b=make('button','mission-button');b.type='button';b.dataset.mission=i;
  const icon=make('span','',mission.icon);icon.setAttribute('aria-hidden','true');b.append(icon,document.createTextNode(mission.name),make('small','mission-score','0/6'));
  b.addEventListener('click',()=>{stopReading();question=Array.from({length:6},(_,n)=>i*6+n).find(n=>!completed.has(n))??i*6;$('quiz-active').hidden=false;$('quiz-finish').hidden=true;renderQuestion(true);saveProgress();});
  $('mission-list').append(b);const star=make('span','','☆');star.setAttribute('aria-hidden','true');$('quiz-stars').append(star);
});
function updateProgress(){
  let count=0;
  missions.forEach((_,i)=>{const done=Array.from({length:6},(_,n)=>completed.has(i*6+n)).filter(Boolean).length;const b=$('mission-list').children[i];b.querySelector('small').textContent=done+'/6';b.classList.toggle('mission-done',done===6);b.setAttribute('aria-pressed',String(Math.floor(question/6)===i));const star=$('quiz-stars').children[i];star.textContent=done===6?'★':'☆';star.classList.toggle('won',done===6);if(done===6)count++;});
  $('quiz-stars').setAttribute('aria-label',`${count} de ${missions.length} misiones completadas`);$('total-progress').textContent=`${completed.size} de ${questions.length} preguntas descubiertas`;
}
function showCorrect(item){
  [...$('answers').children].forEach((b,i)=>{b.disabled=true;b.classList.toggle('correct',i===item.correct);b.classList.remove('wrong');});
  $('quiz-feedback').textContent=item.yes;document.querySelector('.feedback-listen').hidden=false;
  $('next-question').textContent=completed.size===questions.length?'Ver mi medalla':(question%6===5?'Seguir con otra misión':'Siguiente pregunta');$('next-question').hidden=false;
}
function renderQuestion(focus=false){
  const item=questions[question];answered=completed.has(question);$('question-count').textContent=`PREGUNTA ${question+1} DE ${questions.length}`;
  $('question-mission').textContent=missions[Math.floor(question/6)].name;$('question').textContent=item.text;$('quiz-feedback').textContent='';$('next-question').hidden=true;document.querySelector('.feedback-listen').hidden=true;
  $('answers').replaceChildren(...item.options.map(([emoji,label],index)=>{
    const b=make('button','answer');b.type='button';const icon=make('span','',emoji);icon.setAttribute('aria-hidden','true');b.append(icon,make('strong','',label));
    b.addEventListener('click',()=>{
      if(answered)return;stopReading();[...$('answers').children].forEach(a=>a.classList.remove('wrong'));
      if(index===item.correct){answered=true;completed.add(question);showCorrect(item);updateProgress();saveProgress();$('next-question').focus({preventScroll:true});}
      else{b.classList.add('wrong');$('quiz-feedback').textContent='¡Probemos otra vez! '+item.hint;document.querySelector('.feedback-listen').hidden=false;}
    });return b;
  }));
  if(answered)showCorrect(item);updateProgress();
  if(focus){$('question').tabIndex=-1;$('question').focus({preventScroll:true});}
}
$('next-question').addEventListener('click',()=>{
  if(!answered)return;stopReading();
  if(completed.size===questions.length){$('quiz-active').hidden=true;$('quiz-finish').hidden=false;$('quiz-finish').tabIndex=-1;$('quiz-finish').focus({preventScroll:true});}
  else{let next=(question+1)%questions.length;while(completed.has(next))next=(next+1)%questions.length;question=next;renderQuestion(true);saveProgress();}
});
function resetQuiz(){stopReading();completed.clear();question=0;$('quiz-active').hidden=false;$('quiz-finish').hidden=true;renderQuestion(true);saveProgress();$('reset-notice').textContent='¡Una nueva aventura! Las 36 preguntas están listas.';}
$('restart').addEventListener('click',resetQuiz);$('reset-quiz').addEventListener('click',resetQuiz);
// Photo memory: timer belongs to one board; resets cancel pending flips.
let pairs=8;let flipped=[];let memoryMatches=0;let memoryTries=0;let memoryTimer=null;let memoryLocked=false;
const memoryPhotoIndices=[0,2,3,5,6,8,9,10];
function shuffle(array){for(let i=array.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[array[i],array[j]]=[array[j],array[i]];}return array;}
function memoryStatus(){$('memory-status').textContent=`${memoryMatches} de ${pairs} parejas · ${memoryTries} ${memoryTries===1?'intento':'intentos'}`;}
function startMemory(count=pairs){
  stopReading();
  if(memoryTimer!==null){clearTimeout(memoryTimer);memoryTimer=null;}pairs=count;flipped=[];memoryMatches=0;memoryTries=0;memoryLocked=false;
  document.querySelectorAll('[data-pairs]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.pairs)===count)));
  $('memory-message').textContent='¡Vamos a buscar la primera pareja!';memoryStatus();
  const selected=shuffle([...memoryPhotoIndices]).slice(0,count);const deck=shuffle([...selected,...selected]);
  $('memory-grid').replaceChildren(...deck.map((photoIndex,position)=>{
    const p=photos[photoIndex];const b=make('button','memory-card');b.type='button';b.dataset.pair=photoIndex;b.dataset.position=position;
    b.setAttribute('aria-label',`Foto boca abajo, posición ${position+1}`);b.setAttribute('aria-pressed','false');
    const back=make('span','memory-back','✳');back.setAttribute('aria-hidden','true');const img=make('img');img.src=p.file;img.alt='';img.width=320;img.height=240;img.loading='lazy';img.style.objectPosition=p.position||'center';b.append(back,img);
    b.addEventListener('click',()=>{
      if(memoryLocked||b.disabled||b.classList.contains('flipped'))return;
      b.classList.add('flipped');b.setAttribute('aria-label',p.title);b.setAttribute('aria-pressed','true');flipped.push(b);
      if(flipped.length!==2)return;
      memoryTries++;const [a,c]=flipped;
      if(a.dataset.pair===c.dataset.pair){
        memoryMatches++;a.classList.add('matched');c.classList.add('matched');a.disabled=true;c.disabled=true;a.setAttribute('aria-label','Pareja encontrada: '+p.title);c.setAttribute('aria-label','Pareja encontrada: '+p.title);flipped=[];
        $('memory-message').textContent=memoryMatches===pairs?`¡Encontraste las ${pairs} parejas, Clemente! Puedes mezclar y volver a jugar.`:'¡Una pareja! Sigamos buscando.';
      }else{
        memoryLocked=true;$('memory-message').textContent='Son distintos. Mira bien y recuerda dónde están.';
        memoryTimer=setTimeout(()=>{[a,c].forEach(card=>{card.classList.remove('flipped');card.setAttribute('aria-label',`Foto boca abajo, posición ${Number(card.dataset.position)+1}`);card.setAttribute('aria-pressed','false');});flipped=[];memoryLocked=false;memoryTimer=null;},1200);
      }memoryStatus();
    });return b;
  }));
}
document.querySelectorAll('[data-pairs]').forEach(b=>b.addEventListener('click',()=>startMemory(Number(b.dataset.pairs))));$('restart-memory').addEventListener('click',()=>startMemory());
// Twelve care decisions, with explanations and unlimited retries.
let careRound=0;let careAnswered=false;let careFinished=false;
function renderCare(){
  careAnswered=false;careFinished=false;const item=careRounds[careRound];$('care-count').textContent=`MISIÓN ${careRound+1} DE ${careRounds.length}`;$('care-round-icon').textContent=item.icon;$('care-question').textContent=item.text;$('care-feedback').textContent='';$('care-next').hidden=true;
  $('care-options').replaceChildren(...item.options.map((label,i)=>{const b=make('button','care-option',label);b.type='button';b.addEventListener('click',()=>{
    if(careAnswered)return;stopReading();[...$('care-options').children].forEach(o=>o.classList.remove('wrong'));
    if(i===item.correct){careAnswered=true;b.classList.add('correct');[...$('care-options').children].forEach(o=>o.disabled=true);$('care-feedback').textContent='¡Muy bien! '+item.explanation;$('care-next').textContent=careRound===careRounds.length-1?'Terminar el día':'Siguiente misión';$('care-next').hidden=false;$('care-next').focus({preventScroll:true});}
    else{b.classList.add('wrong');$('care-feedback').textContent='Pensemos de nuevo. ¿Qué lo ayuda a estar tranquilo y sano?';}
  });return b;}));
}
$('care-next').addEventListener('click',()=>{
  if(!careAnswered)return;stopReading();
  if(careRound<careRounds.length-1){careRound++;renderCare();$('care-question').tabIndex=-1;$('care-question').focus({preventScroll:true});}
  else{careFinished=true;$('care-count').textContent='¡LAS 12 MISIONES COMPLETADAS!';$('care-round-icon').textContent='🏅';$('care-question').textContent='¡Un gran amigo de los caballos!';$('care-options').replaceChildren();$('care-feedback').textContent='Hoy ayudaste a cuidar, acompañar y respetar. ¡Muy bien, Clemente!';$('care-next').hidden=true;}
});
$('care-restart').addEventListener('click',()=>{stopReading();careRound=0;renderCare();});
// Only one YouTube player exists, created after an explicit video selection.
let currentVideo=null;
function closeVideo(){stopReading();$('video-player').replaceChildren();$('video-player').hidden=true;$('video-placeholder').hidden=false;$('video-controls').hidden=true;currentVideo=null;document.querySelectorAll('.video-select').forEach(b=>b.setAttribute('aria-pressed','false'));}
videos.forEach((video,index)=>{
  const article=make('article','video-item');const b=make('button','video-select');b.type='button';b.setAttribute('aria-label','Ver '+video.title);b.setAttribute('aria-pressed','false');
  const poster=make('span','video-poster');const img=make('img');img.src=`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;img.alt='';img.loading='lazy';img.width=480;img.height=360;img.addEventListener('error',()=>{if(img.getAttribute('src')!=='assets/portada.webp')img.src='assets/portada.webp';},{once:true});
  const play=make('span','play-icon','▶');play.setAttribute('aria-hidden','true');poster.append(img,play);b.append(poster,make('span','video-channel',video.channel),make('strong','',video.title));
  b.addEventListener('click',()=>{
    stopReading();currentVideo=index;document.querySelectorAll('.video-select').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    const iframe=make('iframe');iframe.src=`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0&origin=${encodeURIComponent(location.origin)}`;iframe.title=video.title+' · '+video.channel;iframe.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';
    $('video-player').replaceChildren(iframe);$('video-player').hidden=false;$('video-placeholder').hidden=true;$('video-controls').hidden=false;$('now-playing').textContent=video.title;$('youtube-fallback').href='https://www.youtube.com/watch?v='+video.id;
    $('video-stage').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});
  });article.append(b,make('p','',video.description));$('video-grid').append(article);
});
$('close-video').addEventListener('click',()=>{const selected=currentVideo;closeVideo();if(selected!==null)document.querySelectorAll('.video-select')[selected].focus({preventScroll:true});});
let selectedHelp=null;
const helpDialog=$('section-help-dialog');
document.querySelectorAll('[data-help]').forEach(button=>button.addEventListener('click',()=>{
  stopReading();if(currentVideo!==null)closeVideo();
  selectedHelp=sectionHelp.find(item=>item.id===button.dataset.help);
  let wordIndex=renderReadingWords($('section-help-title'),selectedHelp.title+'.',0);
  $('section-help-steps').replaceChildren(...selectedHelp.steps.map(text=>{const step=make('li');wordIndex=renderReadingWords(step,text,wordIndex);return step;}));
  helpDialog.querySelector('.audio-error')?.remove();
  helpDialog.showModal();helpDialog.scrollTop=0;$('listen-section-help').click();
}));
$('close-section-help').addEventListener('click',()=>helpDialog.close());
$('start-section').addEventListener('click',()=>helpDialog.close());
helpDialog.addEventListener('close',()=>{if(speakingButton?.dataset.read==='help')stopReading();});
helpDialog.addEventListener('click',event=>{
  if(event.target!==helpDialog)return;
  const rect=helpDialog.getBoundingClientRect();
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)helpDialog.close();
});
function narrationKey(kind){
  if(kind==='help')return 'help-'+selectedHelp.id;
  if(kind==='chapter')return `chapter-${chapter}`;
  if(kind==='feature')return `feature-${feature}`;
  if(kind==='question')return `question-${question}`;
  if(kind==='feedback')return `${answered?'correct':'hint'}-${question}`;
  if(kind==='memory')return `memory-${pairs}`;
  if(kind==='care-game')return careFinished?'care-game-finish':`care-game-${careAnswered?'answer-':''}${careRound}`;
  return kind;
}
document.querySelectorAll('[data-read]').forEach(button=>{
  button.dataset.original=button.innerHTML;button.setAttribute('aria-pressed','false');
  button.addEventListener('click',()=>{
    const same=speakingButton===button;stopReading();if(same)return;
    if(currentVideo!==null)closeVideo();
    button.parentElement.querySelector('.audio-error')?.remove();
    const key=narrationKey(button.dataset.read);const entry=narrationAudio.entries[key];
    const failed=()=>{
      stopReading();const message=make('span','audio-error','No se pudo cargar la voz. Toca Escuchar para intentarlo otra vez.');message.setAttribute('role','status');button.insertAdjacentElement('afterend',message);
    };
    if(!entry){failed();return;}
    const player=new Audio(entry.src);player.preload='auto';player.defaultPlaybackRate=.9;player.playbackRate=.9;player.preservesPitch=true;currentNarration=player;speakingButton=button;
    if(['chapter','feature','inside','help'].includes(button.dataset.read))player.onplaying=()=>{if(currentNarration===player)startReadingHighlight(player,key);};
    button.classList.add('is-speaking');button.innerHTML='<span aria-hidden="true">■</span> Detener';button.setAttribute('aria-pressed','true');
    $('audio-status').textContent='Dora está leyendo.';
    player.onended=()=>{if(currentNarration===player){stopReading();$('audio-status').textContent='Lectura terminada.';}};
    player.onerror=()=>{if(currentNarration===player)failed();};
    player.play().catch(()=>{if(currentNarration===player)failed();});
  });
});
window.addEventListener('pagehide',()=>{
  stopReading();
  if(memoryTimer!==null){clearTimeout(memoryTimer);memoryTimer=null;flipped.forEach(card=>{card.classList.remove('flipped');card.setAttribute('aria-label',`Foto boca abajo, posición ${Number(card.dataset.position)+1}`);card.setAttribute('aria-pressed','false');});flipped=[];memoryLocked=false;}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReading();});
setChapter(chapter);setFeature(feature);showGallery('todos');renderQuestion();startMemory();renderCare();
if(!canSave)document.querySelector('.quiz-intro>p:not(.eyebrow)').textContent='Gana una estrella en cada misión. En este navegador el avance se conserva mientras la página esté abierta.';
if('IntersectionObserver' in window){document.documentElement.classList.add('js-ready');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.06});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));}
