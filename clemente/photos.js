'use strict';
const photos = [
  {
    "file": "assets/gallery/horse-01.webp",
    "source": "https://commons.wikimedia.org/wiki/File:011-GreyHorseKuwaitFarm2.jpg",
    "author": "Bruno Befreetv",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "originalTitle": "File:011-GreyHorseKuwaitFarm2.jpg",
    "description": "White stallion Kuwait",
    "title": "Un caballo tordo al sol",
    "alt": "Un caballo de pelo claro camina por un corral.",
    "tags": [
      "movimiento",
      "pelajes"
    ]
  },
  {
    "file": "assets/gallery/horse-02.webp",
    "source": "https://commons.wikimedia.org/wiki/File:031-M.Marzuk%27s_Stallion2.jpg",
    "author": "Bruno Befreetv",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "originalTitle": "File:031-M.Marzuk's Stallion2.jpg",
    "description": "A Kuwaitian grey en:Arabian Horse stallion playing in his corral.",
    "title": "¡Qué energía!",
    "alt": "Un caballo árabe tordo juega en un corral.",
    "tags": [
      "movimiento"
    ]
  },
  {
    "file": "assets/gallery/horse-03.webp",
    "source": "https://commons.wikimedia.org/wiki/File:26_Expo_Cavalo_Arabe_2_(5857531576).jpg",
    "author": "Carlos Lopes from Uberaba-MG, Brasil",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "originalTitle": "File:26 Expo Cavalo Arabe 2 (5857531576).jpg",
    "description": "26 Expo Cavalo Arabe 2",
    "title": "Caballos de paseo",
    "alt": "Jinetes sobre caballos en una exposición de caballos árabes.",
    "tags": [
      "amigos",
      "movimiento"
    ]
  },
  {
    "file": "assets/gallery/horse-05.webp",
    "source": "https://commons.wikimedia.org/wiki/File:402-TellingSecretsKuwait.jpg",
    "author": "Bruno Befreetv",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "originalTitle": "File:402-TellingSecretsKuwait.jpg",
    "description": "Rider with grey mare",
    "title": "Un saludo tranquilo",
    "alt": "Una persona junto a la cabeza de una yegua de pelaje claro.",
    "tags": [
      "retratos",
      "amigos"
    ]
  },
  {
    "file": "assets/gallery/horse-08.webp",
    "source": "https://commons.wikimedia.org/wiki/File:AL_Sham_International_Arabian_Horse_Festival_2019_in_Damascus.jpg",
    "author": "Tmnadili",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "originalTitle": "File:AL Sham International Arabian Horse Festival 2019 in Damascus.jpg",
    "description": "Syrians ride their horses during the Al-Sham International Arabian Horse Festival in Damascus, as the country celebrates the evacuation day, commemorating the independence from the French mandate in 1946.\n\n\nAdib Hussein (President of the Bassel Al-Assad Association for Purebred Arabian Horses) riding his horse Al-Ubayan in Damascus",
    "title": "Un encuentro de caballos",
    "alt": "Caballos y jinetes en un festival en Damasco.",
    "tags": [
      "amigos"
    ]
  },
  {
    "file": "assets/gallery/horse-10.webp",
    "source": "https://commons.wikimedia.org/wiki/File:Altamiro%26Mistral.JPG",
    "author": "Selona",
    "license": "Public domain",
    "licenseUrl": "",
    "originalTitle": "File:Altamiro&Mistral.JPG",
    "description": "Sorraia stallion, Altamiro with Arabian gelding, Mistral",
    "title": "Dos amigos en el campo",
    "alt": "Un caballo sorraia y un caballo árabe se acercan en el campo.",
    "tags": [
      "amigos"
    ]
  },
  {
    "file": "assets/gallery/horse-11.webp",
    "source": "https://commons.wikimedia.org/wiki/File:Araber_-_panoramio.jpg",
    "author": "Baden de",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "originalTitle": "File:Araber - panoramio.jpg",
    "description": "Araber",
    "title": "Entre la hierba",
    "alt": "Un caballo de pelaje rojizo en un prado verde.",
    "tags": [
      "pelajes"
    ]
  },
  {
    "file": "assets/gallery/horse-17.webp",
    "source": "https://commons.wikimedia.org/wiki/File:Arabian_horse_(6249842676).jpg",
    "author": "Nick Savchenko from Kiev, Ukraine",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "originalTitle": "File:Arabian horse (6249842676).jpg",
    "description": "Arabian horse",
    "title": "De paseo con su jinete",
    "alt": "Un caballo árabe tordo con una manta roja y su jinete.",
    "tags": [
      "movimiento",
      "amigos"
    ]
  },
  {
    "file": "assets/gallery/horse-18.webp",
    "source": "https://commons.wikimedia.org/wiki/File:Arabian_horses_with_rider.jpg",
    "author": "Yacoup almahdi",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "originalTitle": "File:Arabian horses with rider.jpg",
    "description": "Arabian horse during  Dubai Arabian Horse Stud",
    "title": "Un trote elegante",
    "alt": "Un caballo árabe de pelo claro trota junto a una persona.",
    "tags": [
      "movimiento",
      "pelajes"
    ]
  },
  {
    "file": "assets/gallery/horse-19.webp",
    "source": "https://commons.wikimedia.org/wiki/File:Halterstandingshotarabianone.jpg",
    "author": "Ealdgyth",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "originalTitle": "File:Halterstandingshotarabianone.jpg",
    "description": "Arabian mare standing in a show halter pose",
    "title": "Un cuello como un arco",
    "alt": "Una yegua árabe castaña vista de lado en un campo verde.",
    "tags": [
      "pelajes"
    ]
  },
  {
    "file": "assets/gallery/horse-21.webp",
    "source": "https://commons.wikimedia.org/wiki/File:Trottingarabiancolttwo.jpg",
    "author": "Ealdgyth",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "originalTitle": "File:Trottingarabiancolttwo.jpg",
    "description": "Trotting Arabian colt",
    "title": "Un pequeño explorador",
    "alt": "Un potrillo árabe de pelaje oscuro trotando en un corral.",
    "tags": [
      "pequenos",
      "movimiento"
    ]
  },
  {
    "file": "assets/portada.webp",
    "title": "¡Hola, Clemente!",
    "alt": "Un caballo árabe castaño mirando de frente.",
    "tags": [
      "retratos",
      "pelajes"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Arabian_horse_1.jpg",
    "author": "Yacoup almahdi",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    "file": "assets/caballo.webp",
    "title": "De la cabeza a los cascos",
    "alt": "Un caballo árabe negro de cuerpo entero en un prado.",
    "tags": [
      "pelajes"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:WM_Nafis_-_Arabian_horse.jpg",
    "author": "OliverSeitz",
    "license": "Dominio público",
    "licenseUrl": ""
  }
];

photos.filter(p=>['assets/gallery/horse-01.webp','assets/gallery/horse-02.webp'].includes(p.file)).forEach(p=>p.position='right center');
