import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const context = vm.createContext({});
vm.runInContext(await readFile(path.join(root, 'clemente/content.js'), 'utf8') + '\nglobalThis.data = { chapters, features, questions, careRounds };', context);
const { chapters, features, questions, careRounds } = context.data;
vm.runInContext(await readFile(path.join(root, 'clemente/section-help.js'), 'utf8') + '\nglobalThis.helpData = sectionHelp;', context);
const texts = {
  intro: '¡Hola, Clemente! Esta aventura tiene diez capítulos, veinte partes del caballo, un álbum de fotos, tres juegos y seis videos. Elige lo que quieras explorar.',
  inside: 'Huesos y músculos. Los huesos sostienen su cuerpo. Los músculos y los tendones ayudan a moverlo. Las articulaciones son uniones donde puede doblarse.\nCorazón y pulmones. El corazón bombea la sangre. Los pulmones toman oxígeno del aire. ¡Trabajan también cuando el caballo descansa!\nSu digestión. Los dientes trituran el alimento. Después, el estómago y los intestinos siguen el trabajo. Su cuerpo está preparado para comer plantas.',
  care: 'Los caballos necesitan agua limpia, alimento, descanso, compañía y buen trato. Si conoces a uno, acércate con un adulto y habla suave.',
  'care-game-finish': '¡Un gran amigo de los caballos! Hoy ayudaste a cuidar, acompañar y respetar. ¡Muy bien, Clemente!',
};
context.helpData.forEach(item => { texts['help-' + item.id] = item.title + '. ' + item.steps.join(' '); });
chapters.forEach((c, i) => { texts[`chapter-${i}`] = [c.title, ...c.paragraphs, 'Ahora imagina: ' + c.wonder].join('\n'); });
features.forEach((f, i) => { texts[`feature-${i}`] = f.name + '. ' + f.text + ' ' + f.task; });
questions.forEach((q, i) => {
  texts[`question-${i}`] = q.text + ' ' + q.options.map((o, n) => `Opción ${n + 1}: ${o[1]}.`).join(' ');
  texts[`correct-${i}`] = q.yes;
  texts[`hint-${i}`] = '¡Probemos otra vez! ' + q.hint;
});
[4, 6, 8].forEach(pairs => { texts[`memory-${pairs}`] = `Encuentra ${pairs} parejas de caballos. Toca una foto y después otra. Si son iguales, se quedan descubiertas. Si son distintas, recuerda dónde están y prueba otra vez. No hay reloj. ¡Tómate tu tiempo!`; });
careRounds.forEach((c, i) => {
  texts[`care-game-${i}`] = c.text + ' ' + c.options.map((s, n) => `Opción ${n + 1}: ${s}.`).join(' ');
  texts[`care-game-answer-${i}`] = c.text + ' ¡Muy bien! ' + c.explanation;
});
await writeFile(path.join(root, 'clemente/audio/catalog.json'), JSON.stringify({ voice: 'ef_dora', language: 'es', speed: 0.92, texts }, null, 2) + '\n');
console.log(`Catalog: ${Object.keys(texts).length} narrations, ${Object.values(texts).join('').length} characters.`);
