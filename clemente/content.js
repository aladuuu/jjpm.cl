'use strict';
const chapters = [
  {label:'Arabia',icon:'☀',time:'HACE MUCHÍSIMO TIEMPO',title:'Una historia entre arena y sol.',paragraphs:['Clemente, imagina una tierra con desiertos, caminos de piedra y cielos enormes. Allí, en Arabia y otras zonas de Oriente Medio, se desarrolló el caballo árabe. Su historia es muy antigua.','No apareció de un día para otro. Durante muchas generaciones, las personas criaron caballos capaces de acompañarlas en viajes largos. Con el tiempo, estos animales se hicieron conocidos por su resistencia.'],caption:'El comienzo · Arabia y Oriente Medio',wonder:'Imagina que vas de viaje. ¿Qué llevarías para protegerte del sol?'},
  {label:'Beduinos',icon:'♡',time:'FAMILIAS DEL DESIERTO',title:'Los beduinos y sus compañeros.',paragraphs:['Los beduinos son pueblos de tradición viajera. Muchas familias se trasladaban por el desierto buscando lugares donde vivir y alimentar a sus animales. Sus caballos eran compañeros muy valiosos.','Los cuidaban, les daban alimento y compartían con ellos el agua disponible. Un caballo sano podía ayudar en los viajes. Entre las familias y sus animales se formó una relación muy cercana.'],caption:'Una amistad · personas y caballos',wonder:'¿Cómo le demostrarías cariño a un caballo sin asustarlo?'},
  {label:'Agua',icon:'💧',time:'UN VIAJE CON PARADAS',title:'El agua era un tesoro.',paragraphs:['En el desierto no hay agua en todas partes. Por eso era importante conocer el camino y encontrar lugares donde descansar. Algunos oasis tienen agua y plantas entre zonas muy secas.','Aunque los caballos árabes son resistentes, necesitan beber, comer y descansar, como los demás caballos. ¡No son camellos! Las personas debían planear sus viajes pensando también en sus animales.'],caption:'Un oasis · una parada para recuperar fuerzas',wonder:'Busca algo verde en el paisaje. ¿Qué crees que necesita para crecer?'},
  {label:'Familias',icon:'🌱',time:'DE UNA GENERACIÓN A OTRA',title:'Cada caballo tenía una familia.',paragraphs:['Las familias beduinas recordaban de dónde venían sus caballos. Conocían a sus madres y a otros antepasados. Las yeguas tenían un lugar muy especial en estas historias familiares.','Esas historias se transmitían de una persona a otra. Más adelante, los criadores también escribieron registros. Así pudieron seguir aprendiendo sobre las familias de sus caballos a lo largo del tiempo.'],caption:'Madres y crías · una historia que continúa',wonder:'¿A quién le preguntarías por la historia de tu propia familia?'},
  {label:'Viajeros',icon:'◎',time:'LOS CAMINOS SE HICIERON MÁS LARGOS',title:'Del desierto a otros lugares.',paragraphs:['Con el paso del tiempo, los caballos árabes llegaron a otras regiones. Viajaron con personas que comerciaban, se trasladaban o los llevaban como regalos. Su historia también estuvo ligada a antiguos conflictos.','Los nuevos criadores apreciaron su aspecto y su resistencia. En distintos lugares comenzaron a criar sus propias familias de caballos árabes. ¡El viaje de esta raza se hizo cada vez más grande!'],caption:'Nuevos caminos · más allá de Arabia',wonder:'Si un caballo pudiera enviarte una postal, ¿desde dónde te gustaría recibirla?'},
  {label:'El mundo',icon:'🌍',time:'MUCHO DESPUÉS',title:'Una gran familia por el mundo.',paragraphs:['Con los años, estos caballos llegaron a Europa, América y otros continentes. Hoy hay criadores de caballos árabes en muchos países. Pueden vivir en lugares muy distintos de un desierto.','También se cruzaron caballos árabes con caballos de otras razas. Por eso ayudaron a formar otras familias equinas. Una raza es un grupo de caballos que comparte ciertas características y una historia de cría.'],caption:'Por el mundo · una raza con un gran viaje',wonder:'¿En qué continente vivimos nosotros? Pídele a un adulto que te lo muestre en un mapa.'},
  {label:'Su cuerpo',icon:'✳',time:'PISTAS PARA RECONOCERLOS',title:'Un aspecto muy especial.',paragraphs:['Muchos caballos árabes tienen ojos grandes, una cabeza fina y un cuello que forma una curva. Cuando se mueven, suelen levantar la cola. Son pistas que nos ayudan a reconocerlos.','Pero no todos son idénticos. Hay diferencias de tamaño, color y forma. Un potrillo tampoco se ve igual que un adulto. Mirar con atención es la mejor manera de empezar a conocerlos.'],caption:'Con ojos de explorador · mira las diferencias',wonder:'¿Qué parte del caballo miraste primero: sus orejas, sus ojos o su crin?'},
  {label:'Colores',icon:'🎨',time:'UN MUNDO DE PELAJES',title:'¡No todos son del mismo color!',paragraphs:['Hay caballos árabes negros, castaños, alazanes y tordos. Alazán es un pelaje de tonos rojizos. Castaño suele combinar un cuerpo marrón con crin y cola negras.','Un caballo tordo puede tener el pelo cada vez más claro a medida que crece. Por eso algunos parecen blancos. El color del pelo no nos dice si es cariñoso o valiente: cada caballo tiene su propia personalidad.'],caption:'La capa · así se llama el color de su pelaje',wonder:'Mira las fotos de abajo. ¿Cuántos colores diferentes puedes encontrar?'},
  {label:'Hoy',icon:'🏇',time:'LA AVENTURA SIGUE',title:'Paseos, deportes y resistencia.',paragraphs:['Hoy los caballos árabes participan en distintas actividades. Algunos hacen paseos con personas preparadas. Otros participan en exhibiciones o deportes ecuestres. Ecuestre significa relacionado con los caballos.','Son conocidos especialmente por la resistencia: recorrer distancias largas. En esas pruebas hay descansos y controles veterinarios. Lo más importante es que el caballo esté bien, antes, durante y después.'],caption:'Hoy · aprender, cuidar y disfrutar juntos',wonder:'¿Prefieres ver un caballo caminando tranquilo o trotando por el campo?'},
  {label:'Cuidarlos',icon:'🌿',time:'TÚ TAMBIÉN PUEDES SER UN BUEN AMIGO',title:'El capítulo más importante.',paragraphs:['Conocer su historia también nos enseña a respetarlos. Los caballos necesitan agua limpia, alimento adecuado, espacio para moverse, descanso y compañía de otros caballos. También necesitan personas que los cuiden.','Si visitas uno, ve con un adulto y sigue las indicaciones de quien lo cuida. Habla suave y no te pongas detrás. No le des comida sin permiso. ¡Un gran explorador aprende a observar y a cuidar!'],caption:'El futuro · una historia de buen trato',wonder:'Dile a un adulto tres cosas que harías para cuidar a un caballo.'}
];
const features = [
  {name:'Orejas',group:0,x:45,y:13,text:'Se mueven para escuchar sonidos de distintas direcciones. También nos dan pistas sobre cómo se siente. Hay que mirar todo su cuerpo para entenderlo.',task:'Mueve tus orejas con las manos. ¡Las del caballo sí pueden girar!'},
  {name:'Ojos',group:0,x:37,y:36,text:'Están a los lados de la cabeza y le permiten ver una gran parte de su alrededor. No ve igual de bien justo detrás de él.',task:'Encuentra sus dos ojos en la foto.'},
  {name:'Frente',group:0,x:49,y:29,text:'Es la zona de la cara situada entre las orejas y por encima de los ojos. En esta foto la vemos de frente.',task:'Señala tu frente y después la del caballo.'},
  {name:'Hocico',group:0,x:50,y:62,text:'Es la parte de delante de la cara. Allí están la boca, los labios y la nariz. Sus labios lo ayudan a tomar el alimento.',task:'¿Ves cómo el hocico es más oscuro que su cara?'},
  {name:'Ollares',group:0,x:55,y:56,text:'Son los dos agujeros de la nariz. Por ellos entra y sale el aire cuando respira. ¡El caballo respira por la nariz!',task:'Encuentra uno a cada lado del hocico.'},
  {name:'Crin',group:0,x:23,y:38,text:'Es el pelo largo que crece en la parte alta del cuello. Puede caer hacia un lado y moverse con el viento.',task:'Imagina que la peinas con muchísimo cuidado.'},
  {name:'Cuello',group:1,x:33,y:33,text:'Une la cabeza con el cuerpo. Lo mueve para mirar y lo baja para alcanzar la hierba. En el árabe suele verse curvado.',task:'Haz un arco con tu brazo: se parece a la curva de su cuello.'},
  {name:'Pecho',group:1,x:35,y:54,text:'Está en la parte delantera del cuerpo, entre la base del cuello y las patas delanteras. En esta zona hay músculos fuertes.',task:'Busca el pecho justo encima de las patas de delante.'},
  {name:'Cruz',group:1,x:41,y:38,text:'Es la zona alta donde termina el cuello y empieza el dorso. La altura de un caballo se mide desde el suelo hasta la cruz.',task:'¿Crees que mediríamos al caballo hasta la punta de sus orejas? ¡Hasta la cruz!'},
  {name:'Dorso',group:1,x:53,y:41,text:'Es la parte superior del tronco, detrás de la cruz. En los caballos árabes suele ser relativamente corto.',task:'Sigue con el dedo la línea de su espalda, sin tocar la pantalla con fuerza.'},
  {name:'Vientre',group:1,x:48,y:64,text:'Es la parte de abajo del tronco. Dentro del cuerpo hay órganos que ayudan a digerir el alimento.',task:'Busca la curva de abajo, entre las patas delanteras y traseras.'},
  {name:'Grupa',group:1,x:69,y:43,text:'Es la zona de arriba y de atrás del cuerpo, antes de la cola. Sus músculos ayudan a impulsar al caballo cuando se mueve.',task:'¿Qué está más cerca de la grupa: la cola o las orejas?'},
  {name:'Cola',group:1,x:77,y:58,text:'Tiene una parte con huesos y muchos pelos largos. Moverla ayuda a espantar insectos. El árabe suele llevarla alta al moverse.',task:'Mira dónde empieza la cola: está justo detrás de la grupa.'},
  {name:'Antebrazo',group:2,x:39,y:66,text:'Es la parte de la pata delantera que está por encima de la rodilla. Tiene músculos que ayudan al movimiento.',task:'Busca primero una pata de delante. Después sube hasta su antebrazo.'},
  {name:'Rodilla delantera',group:2,x:39.5,y:74,text:'Es el nombre habitual de la articulación de delante. Por sus huesos, se parece más a nuestra muñeca que a nuestra rodilla.',task:'Dobla tu muñeca. ¡Los nombres del cuerpo a veces nos sorprenden!'},
  {name:'Caña',group:2,x:40,y:79,text:'Es la zona larga de la parte baja de la pata, por debajo de la rodilla o del corvejón. En ella pasan tendones importantes.',task:'Encuentra la parte finita y alargada de una pata.'},
  {name:'Menudillo',group:2,x:40.5,y:85.5,text:'Es la articulación redondeada que está encima de la cuartilla. Se mueve cuando el caballo apoya y levanta la pata.',task:'Busca una pequeña curva por encima del casco.'},
  {name:'Cuartilla',group:2,x:40,y:88,text:'Es el tramo corto e inclinado entre el menudillo y el casco. Forma parte del sistema que ayuda a suavizar cada paso.',task:'Ahora busca el pequeño tramo que llega hasta el casco.'},
  {name:'Corvejón',group:2,x:70,y:73,text:'Es la articulación que forma un ángulo en la pata trasera. Se parece a nuestro tobillo. Ayuda a doblar y estirar la pata.',task:'Compara una pata delantera con una trasera. ¿Ves la diferencia?'},
  {name:'Casco',group:2,x:39.5,y:90,text:'Es la cubierta dura que protege el extremo de cada pata. Está hecha de queratina, como nuestras uñas. Necesita cuidados regulares.',task:'Cuenta: ¿cuántos cascos tiene un caballo?'}
];
const missions = [
  {name:'El desierto',icon:'🏜️'}, {name:'Su cuerpo',icon:'🐴'}, {name:'Patas y movimiento',icon:'🐾'},
  {name:'Sus cuidados',icon:'💧'}, {name:'La vida del caballo',icon:'🌱'}, {name:'Gran explorador',icon:'🌍'}
];
// Each question has three choices; the correct choice is an index, never inferred from position.
const questions = [
  ['¿En qué paisaje empieza nuestra historia?','🏜️|Desierto','🧊|Hielo','🌊|Mar',0,'La historia del caballo árabe está muy unida a los desiertos de Arabia.','Recuerda la arena y el sol.'],
  ['¿Qué familias cuidaban caballos en el desierto?','🚀|Astronautas','🏕️|Beduinos','🏴‍☠️|Piratas',1,'Las familias beduinas criaron y cuidaron a estos caballos.','Viajaban por el desierto.'],
  ['¿Qué es un oasis?','🌕|Una luna','🚂|Un tren','🌴|Un lugar con agua',2,'En un oasis puede haber agua y plantas en una zona seca.','Era un buen lugar para hacer una parada.'],
  ['¿Un caballo árabe necesita beber agua?','💧|Sí, necesita','🚫|Nunca','🍬|Solo dulces',0,'Todos los caballos necesitan agua, también los árabes.','Ser resistente no significa poder vivir sin beber.'],
  ['¿Su historia se formó en un solo día?','⏰|En una hora','🌱|En muchas generaciones','🪄|Con magia',1,'La raza se desarrolló a lo largo de muchas generaciones.','Fue una historia muy larga.'],
  ['¿Qué recordaban los criadores sobre sus caballos?','📺|Sus programas','👟|Sus zapatillas','🐴|Sus familias',2,'Conocían las familias de sus caballos y las transmitían a otros.','Pensaban en sus madres y antepasados.'],
  ['¿Qué usa un caballo para escuchar?','👂|Las orejas','🐾|Los cascos','〰️|La cola',0,'Sus orejas pueden girar para escuchar sonidos.','Están en lo alto de la cabeza.'],
  ['¿Cómo se llama el pelo largo del cuello?','🧤|Guante','〰️|Crin','👑|Corona',1,'La crin crece en la parte alta del cuello.','En las fotos se mueve con el viento.'],
  ['¿Por dónde respira el caballo?','🦶|Por las patas','👂|Por las orejas','👃|Por los ollares',2,'Los ollares son los agujeros de la nariz.','Busca la nariz en su hocico.'],
  ['¿Qué parte une la cabeza con el cuerpo?','🐴|El cuello','🐾|El casco','〰️|La cola',0,'El cuello sostiene y mueve la cabeza.','Lo baja para alcanzar la hierba.'],
  ['¿Dónde se mide la altura de un caballo?','👂|En las orejas','📏|En la cruz','〰️|En la cola',1,'Se mide desde el suelo hasta la cruz.','Es la zona donde el cuello se une con el dorso.'],
  ['¿Qué mueve para espantar insectos?','📚|Un libro','🎒|Una mochila','〰️|La cola',2,'La cola puede ayudarlo a espantar moscas.','Tiene muchos pelos largos.'],
  ['¿Cuántos cascos tiene un caballo?','🐾|Cuatro','👣|Dos','🕷️|Ocho',0,'Tiene un casco al final de cada una de sus cuatro patas.','Cuenta sus patas.'],
  ['¿Dónde está el corvejón?','👃|En la nariz','🐾|En la pata trasera','👂|En la oreja',1,'El corvejón es una articulación de la pata trasera.','Busca la articulación que forma un ángulo atrás.'],
  ['¿Qué protege la punta de cada pata?','🧢|Una gorra','🎈|Un globo','🐾|El casco',2,'El casco protege el extremo de la pata.','Es duro, como nuestras uñas.'],
  ['¿Qué movimiento es el más tranquilo?','🚶|El paso','🏇|El galope','🚀|Volar',0,'Al paso, el caballo camina.','Piensa en un paseo sin correr.'],
  ['¿Los caballos pueden volar de verdad?','🪽|Sí, con alas','🐴|No, no tienen alas','☁️|Solo con nubes',1,'Los caballos reales se mueven con sus patas.','Los caballos con alas aparecen en los cuentos.'],
  ['¿Qué zona está entre el menudillo y el casco?','👂|La oreja','〰️|La crin','🐾|La cuartilla',2,'La cuartilla es un pequeño tramo inclinado encima del casco.','Está muy cerca del suelo.'],
  ['¿Qué debería tener siempre disponible para beber?','💧|Agua limpia','🥤|Bebida gaseosa','☕|Café',0,'El agua limpia es esencial para el caballo.','Piensa en cómo calmar su sed.'],
  ['¿Qué alimento es parte importante de su dieta?','🍫|Chocolate','🌾|Hierba y heno','🍭|Caramelos',1,'Los caballos son herbívoros: comen plantas.','El heno es hierba cortada y secada.'],
  ['¿Cómo nos acercamos a un caballo?','📣|Gritando','🏃|Corriendo detrás','🧑‍🤝‍🧑|Con un adulto',2,'Vamos con un adulto y seguimos las indicaciones de quien lo cuida.','Un buen amigo se acerca con calma.'],
  ['¿Qué hacemos antes de darle comida?','🙋|Pedir permiso','🍬|Darle cualquier cosa','🤫|Hacerlo a escondidas',0,'Solo damos alimento si su cuidador lo permite y nos indica cómo.','Su cuidador sabe qué puede comer.'],
  ['¿Dónde evitamos ponernos?','👀|Donde nos ve','⚠️|Justo detrás','🧑|Junto al adulto',1,'Evitamos ponernos justo detrás del caballo.','Ahí puede no vernos bien.'],
  ['¿Quién revisa su salud?','🚀|Un astronauta','🎩|Un mago','🩺|Un veterinario',2,'El veterinario cuida la salud de los animales.','Es un profesional que conoce su cuerpo.'],
  ['¿Cómo se llama la cría de un caballo?','🐴|Potrillo','🐈|Gatito','🐣|Pollito',0,'A la cría se le dice potrillo o potrilla.','Es un caballo pequeño.'],
  ['¿Qué toma un potrillo muy pequeño de su mamá?','🥤|Gaseosa','🥛|Leche','☕|Café',1,'Los caballos son mamíferos: al comienzo toman leche de su madre.','Piensa en cómo se alimentan los mamíferos al nacer.'],
  ['¿Qué es una manada?','🏠|Una casa','🎨|Un color','🐴|Un grupo de animales',2,'Los caballos son animales sociales y viven en grupos.','Es una manera de estar acompañados.'],
  ['¿Un caballo necesita descansar?','💤|Sí, claro','⏰|Nunca','🏇|Solo correr',0,'Descansar es tan importante como comer y beber.','Después de moverse necesita recuperar fuerzas.'],
  ['¿Todos los caballos árabes son del mismo color?','⚪|Sí, todos blancos','🎨|No, hay varios colores','🔵|Sí, todos azules',1,'Los hay de distintos pelajes: negros, castaños, alazanes y tordos.','Mira las diferencias de la galería.'],
  ['¿Cómo se llama una hembra adulta?','🐓|Gallina','🐑|Oveja','🐴|Yegua',2,'La hembra adulta del caballo se llama yegua.','Puede ser la mamá de un potrillo.'],
  ['¿Por qué son conocidos los caballos árabes?','🏇|Su resistencia','🪽|Sus alas','🐠|Sus aletas',0,'Son famosos por recorrer distancias largas.','Recuerda sus grandes viajes.'],
  ['¿Qué pelaje tiene tonos rojizos?','🔵|Azul','🟠|Alazán','🟢|Verde',1,'Alazán es un pelaje con tonos rojizos.','Busca el caballo que parece color canela.'],
  ['¿Qué puede pasar con el pelo de un caballo tordo al crecer?','🪶|Se vuelve plumas','🌈|Se vuelve arcoíris','⚪|Se vuelve más claro',2,'El pelaje tordo puede aclararse con la edad.','Algunos adultos parecen blancos.'],
  ['¿Dónde hay hoy caballos árabes?','🌍|En muchos países','🏜️|Solo en un desierto','🌕|En la Luna',0,'Su historia los llevó a muchas partes del mundo.','Su viaje siguió por otros continentes.'],
  ['¿Qué necesita para estar acompañado?','📺|Una televisión','🐴|Otros caballos','📱|Un teléfono',1,'La compañía de otros caballos es una parte importante de su bienestar.','Los caballos son animales sociales.'],
  ['¿Qué hace un gran explorador?','📣|Asusta animales','🗑️|Ensucia el campo','♡|Observa y cuida',2,'Aprender también significa tratar bien a los animales.','Piensa en el cariño y el respeto.']
].map(([text,a,b,c,correct,yes,hint])=>({text,options:[a,b,c].map(s=>s.split('|')),correct,yes,hint}));
const careRounds = [
  ['💧','Tiene sed.','Agua limpia','Bebida gaseosa',0,'El agua limpia lo ayuda a mantenerse bien.'],
  ['🌾','Es hora de comer.','Caramelos','Hierba y heno',1,'Los caballos comen plantas; el heno es parte habitual de su alimentación.'],
  ['👋','Quieres conocerlo.','Ir con un adulto','Correr por detrás',0,'Un adulto y su cuidador te enseñarán cómo acercarte.'],
  ['🗣️','Vas a saludarlo.','Gritar muy fuerte','Hablar suave',1,'La calma ayuda a que no se asuste.'],
  ['🐴','Necesita compañía.','Otros caballos','Estar siempre solo',0,'Los caballos son animales sociales.'],
  ['💤','Terminó de moverse.','Seguir sin parar','Darle descanso',1,'También necesita recuperar fuerzas.'],
  ['🩺','No parece sentirse bien.','Avisar al adulto','Ocultarlo',0,'El adulto podrá pedir ayuda al veterinario.'],
  ['🍎','Quieres darle una manzana.','Dársela sin preguntar','Pedir permiso primero',1,'No damos comida sin la autorización de su cuidador.'],
  ['🐾','Sus cascos necesitan atención.','Un profesional','Pintarlos y olvidarlos',0,'El herrador o podólogo equino y el veterinario ayudan a cuidarlos.'],
  ['🌳','Hace mucho calor.','Dejarlo sin agua','Agua y sombra',1,'Necesita protegerse y beber.'],
  ['🧹','Ves basura en su espacio.','Avisar y retirarla con un adulto','Dejarla ahí',0,'Un entorno limpio ayuda a evitar problemas.'],
  ['🌿','Es un buen día para moverse.','No moverse nunca','Espacio seguro para caminar',1,'Moverse libremente en un lugar adecuado es importante para su bienestar.']
].map(([icon,text,a,b,correct,explanation])=>({icon,text,options:[a,b],correct,explanation}));
const videos = [
  {id:'ThxfeSD4tmw',title:'Vamos a conocer a los caballos',channel:'Kidibli en Español',description:'Una visita con caballos reales: su cuerpo, sus cuidados y cómo se mueven.'},
  {id:'0CwnDKKQBwQ',title:'Seis curiosidades de los caballos',channel:'Happy Learning Español',description:'Pequeños descubrimientos para seguir aprendiendo sobre estos animales.'},
  {id:'ZdPzDVNnHmk',title:'Más secretos del mundo del caballo',channel:'Happy Learning Español',description:'Un video de curiosidades para mirar y comentar juntos.'},
  {id:'MOQGZe4JQkA',title:'Conoce al caballo árabe',channel:'TvAgro',description:'Caballos árabes reales y una explicación de sus características. Para ver acompañado.'},
  {id:'_7QVDa3GdQ0',title:'Una visita al mundo del caballo árabe',channel:'TvAgro',description:'Mira cómo son estos caballos y escucha a las personas que los conocen. Para ver acompañado.'},
  {id:'wbB4UQOODJo',title:'De dónde viene el caballo árabe',channel:'TvAgro',description:'Su origen y sus rasgos en un reportaje con imágenes reales. Para ver acompañado.'}
];

// An illustration for each chapter, in story order.
const chapterImages = [
  {
    "file": "assets/story/chapter-01.webp",
    "caption": "Clemente descubre un caballo árabe entre las dunas.",
    "alt": "Clemente, como caricatura, observa con un adulto a un caballo árabe castaño en el desierto.",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/story/chapter-02.webp",
    "caption": "Un saludo tranquilo, acompañado por su cuidador.",
    "alt": "Clemente acaricia el hocico de un caballo mientras su cuidador sostiene el ramal en un campamento.",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/story/chapter-03.webp",
    "caption": "Una parada en el oasis para beber y descansar.",
    "alt": "Un caballo bebe en un oasis con palmeras mientras Clemente y un adulto lo observan.",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/story/chapter-04.webp",
    "caption": "Una yegua y su potrillo: la historia continúa.",
    "alt": "Clemente y un adulto observan desde una cerca a una yegua con su potrillo.",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/story/chapter-05.webp",
    "caption": "Clemente observa una caravana por nuevos caminos.",
    "alt": "Clemente y un adulto miran una caravana de caballos que viaja hacia una ciudad entre montañas.",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/story/chapter-06.webp",
    "caption": "Un viaje por el mundo, entre amigos y caballos.",
    "alt": "Clemente mira un globo terráqueo acompañado por cuidadores y varios caballos.",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/story/chapter-07.webp",
    "caption": "Cuello, crin y patas: observa sus formas.",
    "alt": "Un caballo árabe castaño de cuerpo entero junto a Clemente y su cuidador en el desierto.",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/story/chapter-08.webp",
    "alt": "Clemente y una cuidadora observan cuatro caballos de pelajes negro, castaño, alazán y tordo desde una cerca.",
    "caption": "Negro, castaño, alazán y tordo: ¡cuántos pelajes!",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/story/chapter-09.webp",
    "alt": "Clemente observa a una veterinaria revisando con un estetoscopio a un caballo ensillado durante una parada de descanso.",
    "caption": "En las pruebas de resistencia también se descansa y se revisa la salud.",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/story/chapter-10.webp",
    "alt": "Clemente cepilla un caballo con ayuda de una cuidadora. Se ven agua limpia, heno, sombra y otros caballos en el campo.",
    "caption": "Cuidar es dar agua, alimento, compañía y buen trato.",
    "width": 1440,
    "height": 1080
  }
];
