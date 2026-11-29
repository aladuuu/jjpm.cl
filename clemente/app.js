'use strict';
const chapters = [
  {time:'HACE MUCHÍSIMO TIEMPO',title:'Todo empezó en Arabia.',text:'En una tierra con grandes desiertos, las personas criaron unos caballos muy resistentes. Podían recorrer caminos largos. Así se desarrolló el caballo árabe.',caption:'Arabia · una tierra de desiertos'},
  {time:'DURANTE MUCHAS GENERACIONES',title:'Amigos en el camino.',text:'Las familias beduinas viajaban por el desierto. Cuidaban mucho a sus caballos y compartían con ellos el agua y el alimento. ¡Eran compañeros de aventura!',caption:'Los beduinos · pueblos que cuidaban a sus caballos'},
  {time:'CON EL TIEMPO… Y HASTA HOY',title:'¡Su historia llegó muy lejos!',text:'Los caballos árabes viajaron a otros lugares del mundo. Hoy acompañan a las personas en paseos y deportes. Son famosos por recorrer distancias largas.',caption:'Del desierto · a muchas partes del mundo'}
];
const features = [
  {title:'¡Orejas atentas!',text:'Sus orejas son pequeñas. ¡Mira cómo apuntan hacia arriba!',symbol:'✦'},
  {title:'Un cuello curvado.',text:'Su cuello forma una curva, como un arco. ¿Puedes verla en la foto?',symbol:'⌒'},
  {title:'Una cola muy especial.',text:'Cuando se mueve, suele llevar la cola levantada. Es una pista para reconocerlo.',symbol:'✳'}
];
const questions = [
  {text:'¿Dónde comienza la historia del caballo árabe?',options:[['🏜️','En el desierto'],['🧊','En el hielo'],['🌊','En el mar']],correct:0,yes:'¡Sí! Su historia está muy unida a los desiertos de Arabia.',hint:'Piensa en un lugar con mucha arena y sol.'},
  {text:'¿Quiénes cuidaban a estos caballos en el desierto?',options:[['🏴‍☠️','Los piratas'],['🏕️','Los beduinos'],['🧑‍🚀','Los astronautas']],correct:1,yes:'¡Muy bien! Las familias beduinas cuidaban a sus caballos.',hint:'Eran familias que viajaban por el desierto.'},
  {text:'¿Qué necesita un caballo para estar bien?',options:[['🍬','Solo dulces'],['📺','Una tele'],['💧','Agua y cuidados']],correct:2,yes:'¡Eso es! Agua, alimento, descanso y buen trato.',hint:'Piensa en lo que necesita un ser vivo para estar sano.'}
];
let chapter = 0;
let feature = -1;
let question = 0;
let answered = false;
let speakingButton = null;
let currentSpeech = null;
const $ = id => document.getElementById(id);
const tabs = [...document.querySelectorAll('[data-chapter]')];
function setChapter(index, focus = false) {
  stopReading(); chapter = index;
  const item = chapters[index];
  $('chapter-time').textContent = item.time;
  $('chapter-title').textContent = item.title;
  $('chapter-text').textContent = item.text;
  $('art-caption').textContent = item.caption;
  $('story-panel').setAttribute('aria-labelledby', tabs[index].id);
  $('story-panel').dataset.scene = index;
  tabs.forEach((tab,i) => {tab.setAttribute('aria-selected',String(i === index));tab.tabIndex = i === index ? 0 : -1;});
  $('next-chapter').innerHTML = (index === 2 ? 'Volver al inicio' : 'Siguiente parte') + ' <span aria-hidden="true">＋</span>';
  if (focus) tabs[index].focus();
}
tabs.forEach((tab,index) => {
  tab.addEventListener('click',() => setChapter(index));
  tab.addEventListener('keydown', event => {
    let next = index;
    if(event.key === 'ArrowRight') next = (index + 1) % 3;
    else if(event.key === 'ArrowLeft') next = (index + 2) % 3;
    else if(event.key === 'Home') next = 0;
    else if(event.key === 'End') next = 2;
    else return;
    event.preventDefault();setChapter(next,true);
  });
});
$('next-chapter').addEventListener('click',() => setChapter((chapter+1)%3,true));
document.querySelectorAll('[data-feature]').forEach(button => button.addEventListener('click',() => {
  stopReading();feature=Number(button.dataset.feature);const item=features[feature];
  $('feature-title').textContent=item.title;$('feature-text').textContent=item.text;$('feature-symbol').textContent=item.symbol;
  document.querySelectorAll('[data-feature]').forEach(b => b.setAttribute('aria-pressed',String(b===button)));
}));
function renderQuestion(focus = false) {
  const item=questions[question];answered=false;
  $('question-count').textContent=`PREGUNTA ${question+1} DE 3`;
  $('question').textContent=item.text;$('quiz-feedback').textContent='';$('next-question').hidden=true;
  $('answers').replaceChildren();
  item.options.forEach(([emoji,label], index) => {
    const button=document.createElement('button');button.type='button';button.className='answer';
    const icon=document.createElement('span');icon.setAttribute('aria-hidden','true');icon.textContent=emoji;
    const text=document.createElement('strong');text.textContent=label;button.append(icon,text);
    button.addEventListener('click',() => {
      if(answered) return;
      stopReading();
      document.querySelectorAll('.answer').forEach(b=>b.classList.remove('wrong'));
      if(index===item.correct) {
        answered=true;button.classList.add('correct');
        document.querySelectorAll('.answer').forEach(b=>b.disabled=true);
        $('quiz-feedback').textContent=item.yes;
        const stars=document.querySelectorAll('.quiz-stars span');stars[question].textContent='★';stars[question].classList.add('won');
        document.querySelector('.quiz-stars').setAttribute('aria-label',`${question+1} de 3 preguntas resueltas`);
        $('next-question').textContent=question===2?'Ver mi medalla':'Siguiente pregunta';$('next-question').hidden=false;
        $('next-question').focus({preventScroll:true});
      } else {button.classList.add('wrong');$('quiz-feedback').textContent='¡Probemos otra vez! '+item.hint;}
    });
    $('answers').append(button);
  });
  if(focus){$('question').tabIndex=-1;$('question').focus({preventScroll:true});}
}
$('next-question').addEventListener('click',() => {
  stopReading();
  if(question<2){question++;renderQuestion(true);} else {
    $('quiz-active').hidden=true;$('quiz-finish').hidden=false;
    $('quiz-finish').tabIndex=-1;$('quiz-finish').focus({preventScroll:true});
  }
});
$('restart').addEventListener('click',() => {
  stopReading();question=0;$('quiz-active').hidden=false;$('quiz-finish').hidden=true;
  document.querySelectorAll('.quiz-stars span').forEach(star=>{star.textContent='☆';star.classList.remove('won');});
  document.querySelector('.quiz-stars').setAttribute('aria-label','0 de 3 preguntas resueltas');renderQuestion(true);
});
function stopReading(){
  currentSpeech=null;
  if('speechSynthesis' in window) window.speechSynthesis.cancel();
  if(speakingButton){speakingButton.classList.remove('is-speaking');speakingButton.innerHTML=speakingButton.dataset.original;speakingButton.setAttribute('aria-pressed','false');speakingButton=null;}
}
function readingText(kind){
  if(kind==='intro') return '¡Hola, Clemente! Vamos a conocer los caballos árabes. Un viaje entre arena, aventuras y amigos de cuatro patas. Toca comenzar la aventura para descubrir su historia.';
  if(kind==='chapter') return chapters[chapter].title+' '+chapters[chapter].text;
  if(kind==='feature') return $('feature-title').textContent+' '+$('feature-text').textContent;
  if(kind==='care') return 'Los buenos amigos se cuidan. Los caballos necesitan agua limpia, alimento, descanso y buen trato. Si conoces a un caballo, acércate con un adulto y habla suave.';
  const q=questions[question];return q.text+' '+q.options.map((o,i)=>`Opción ${i+1}: ${o[1]}.`).join(' ');
}
document.querySelectorAll('[data-read]').forEach(button => {
  if(!('speechSynthesis' in window)){button.hidden=true;return;}
  button.dataset.original=button.innerHTML;button.setAttribute('aria-pressed','false');
  button.addEventListener('click',() => {
    const same=speakingButton===button;stopReading();if(same) return;
    const utterance=new SpeechSynthesisUtterance(readingText(button.dataset.read));
    utterance.lang='es-CL';utterance.rate=.87;
    const voices=window.speechSynthesis.getVoices();
    const voice=voices.find(v=>/^es[-_]CL/i.test(v.lang))||voices.find(v=>/^es/i.test(v.lang));if(voice) utterance.voice=voice;
    speakingButton=button;currentSpeech=utterance;button.classList.add('is-speaking');button.innerHTML='<span aria-hidden="true">■</span> Detener';button.setAttribute('aria-pressed','true');
    utterance.onend=()=>{if(currentSpeech===utterance){stopReading();$('audio-status').textContent='Lectura terminada.';}};
    utterance.onerror=event=>{if(currentSpeech===utterance){stopReading();if(!['canceled','interrupted'].includes(event.error)) $('audio-status').textContent='La voz no está disponible en este navegador.';}};
    window.speechSynthesis.speak(utterance);
  });
});
window.addEventListener('pagehide',stopReading);
document.addEventListener('visibilitychange',()=>{if(document.hidden) stopReading();});
renderQuestion();
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js-ready');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
}
