'use strict';
const narrationAudio = {
  "voice": "ef_dora",
  "engine": "Kokoro-82M",
  "entries": {
    "intro": {
      "src": "audio/intro-15f5d73935f6.mp3",
      "duration": 9.85
    },
    "inside": {
      "src": "audio/inside-686d6bf871e1.mp3",
      "duration": 27.205
    },
    "care": {
      "src": "audio/care-831fd782312d.mp3",
      "duration": 9.1
    },
    "care-game-finish": {
      "src": "audio/care-game-finish-443a7ea21553.mp3",
      "duration": 6.1
    },
    "help-inicio": {
      "src": "audio/help-inicio-48babb18c6eb.mp3",
      "duration": 12.35
    },
    "help-historia": {
      "src": "audio/help-historia-e716b5053c59.mp3",
      "duration": 19.805
    },
    "help-conocelos": {
      "src": "audio/help-conocelos-07fd92142000.mp3",
      "duration": 21.655
    },
    "help-fotos": {
      "src": "audio/help-fotos-f73189a6c24f.mp3",
      "duration": 18.005
    },
    "help-carino": {
      "src": "audio/help-carino-27d782162242.mp3",
      "duration": 14.426
    },
    "help-juego": {
      "src": "audio/help-juego-6432009bf792.mp3",
      "duration": 14.85
    },
    "help-preguntas": {
      "src": "audio/help-preguntas-cbe46403e5de.mp3",
      "duration": 24.83
    },
    "help-memoria": {
      "src": "audio/help-memoria-4387386d307c.mp3",
      "duration": 22.08
    },
    "help-cuidados": {
      "src": "audio/help-cuidados-cc7803c0da6b.mp3",
      "duration": 19.68
    },
    "help-videos": {
      "src": "audio/help-videos-02824d0c34e8.mp3",
      "duration": 19.655
    },
    "chapter-0": {
      "src": "audio/chapter-0-d5fa83183219.mp3",
      "duration": 31.055
    },
    "chapter-1": {
      "src": "audio/chapter-1-49f7ef4e235c.mp3",
      "duration": 30.355
    },
    "chapter-2": {
      "src": "audio/chapter-2-8d750219954e.mp3",
      "duration": 30.055
    },
    "chapter-3": {
      "src": "audio/chapter-3-4a7c7efd05ae.mp3",
      "duration": 30.03
    },
    "chapter-4": {
      "src": "audio/chapter-4-d1552378fd4a.mp3",
      "duration": 32.76
    },
    "chapter-5": {
      "src": "audio/chapter-5-d2f1e831cb90.mp3",
      "duration": 32.385
    },
    "chapter-6": {
      "src": "audio/chapter-6-311ba20fe173.mp3",
      "duration": 29.505
    },
    "chapter-7": {
      "src": "audio/chapter-7-c9244f0a5909.mp3",
      "duration": 29.955
    },
    "chapter-8": {
      "src": "audio/chapter-8-0160fc28f382.mp3",
      "duration": 34.61
    },
    "chapter-9": {
      "src": "audio/chapter-9-36e11e3a1a86.mp3",
      "duration": 31.455
    },
    "feature-0": {
      "src": "audio/feature-0-77d929c31310.mp3",
      "duration": 13.25
    },
    "feature-1": {
      "src": "audio/feature-1-167f1f5ffc5c.mp3",
      "duration": 9.425
    },
    "feature-2": {
      "src": "audio/feature-2-5964f32a32ef.mp3",
      "duration": 9.626
    },
    "feature-3": {
      "src": "audio/feature-3-95860a425864.mp3",
      "duration": 10.575
    },
    "feature-4": {
      "src": "audio/feature-4-051a16e8b749.mp3",
      "duration": 9.7
    },
    "feature-5": {
      "src": "audio/feature-5-9e24efa83f24.mp3",
      "duration": 9.4
    },
    "feature-6": {
      "src": "audio/feature-6-3189586f7f1a.mp3",
      "duration": 11.426
    },
    "feature-7": {
      "src": "audio/feature-7-7e9943b4935f.mp3",
      "duration": 10.75
    },
    "feature-8": {
      "src": "audio/feature-8-6ec77a11f0a9.mp3",
      "duration": 12.35
    },
    "feature-9": {
      "src": "audio/feature-9-d57ba444f517.mp3",
      "duration": 11.525
    },
    "feature-10": {
      "src": "audio/feature-10-553ee75119a3.mp3",
      "duration": 10.325
    },
    "feature-11": {
      "src": "audio/feature-11-27c02b21fb54.mp3",
      "duration": 10.975
    },
    "feature-12": {
      "src": "audio/feature-12-309f14a274b7.mp3",
      "duration": 11.975
    },
    "feature-13": {
      "src": "audio/feature-13-60738d730382.mp3",
      "duration": 11.25
    },
    "feature-14": {
      "src": "audio/feature-14-a3715eac88a8.mp3",
      "duration": 12.325
    },
    "feature-15": {
      "src": "audio/feature-15-79c8b1745791.mp3",
      "duration": 11.025
    },
    "feature-16": {
      "src": "audio/feature-16-bab49f52ce62.mp3",
      "duration": 10.5
    },
    "feature-17": {
      "src": "audio/feature-17-27bff54db74c.mp3",
      "duration": 10.826
    },
    "feature-18": {
      "src": "audio/feature-18-ca335e5a0c90.mp3",
      "duration": 11.9
    },
    "feature-19": {
      "src": "audio/feature-19-09908a762864.mp3",
      "duration": 11.05
    },
    "question-0": {
      "src": "audio/question-0-1216bc10bb79.mp3",
      "duration": 6.175
    },
    "correct-0": {
      "src": "audio/correct-0-0ebe82ed6165.mp3",
      "duration": 4.5
    },
    "hint-0": {
      "src": "audio/hint-0-d11d4dfd7a63.mp3",
      "duration": 3.15
    },
    "question-1": {
      "src": "audio/question-1-77a3919a2264.mp3",
      "duration": 7.5
    },
    "correct-1": {
      "src": "audio/correct-1-4d2042dcfa3c.mp3",
      "duration": 3.825
    },
    "hint-1": {
      "src": "audio/hint-1-ced36427b61e.mp3",
      "duration": 2.975
    },
    "question-2": {
      "src": "audio/question-2-311826692aa3.mp3",
      "duration": 5.75
    },
    "correct-2": {
      "src": "audio/correct-2-1a881fcf2dc4.mp3",
      "duration": 3.775
    },
    "hint-2": {
      "src": "audio/hint-2-39ac9a0fcdd6.mp3",
      "duration": 3.725
    },
    "question-3": {
      "src": "audio/question-3-3f539ad17853.mp3",
      "duration": 7.4
    },
    "correct-3": {
      "src": "audio/correct-3-c370d9c29b3b.mp3",
      "duration": 3.575
    },
    "hint-3": {
      "src": "audio/hint-3-c4a1d92645e4.mp3",
      "duration": 4.65
    },
    "question-4": {
      "src": "audio/question-4-2f7c0f6cb565.mp3",
      "duration": 7.675
    },
    "correct-4": {
      "src": "audio/correct-4-104e3ce6d390.mp3",
      "duration": 3.875
    },
    "hint-4": {
      "src": "audio/hint-4-ca8e063fa79a.mp3",
      "duration": 3.0
    },
    "question-5": {
      "src": "audio/question-5-b4187553ec21.mp3",
      "duration": 8.275
    },
    "correct-5": {
      "src": "audio/correct-5-53942925d8b5.mp3",
      "duration": 4.025
    },
    "hint-5": {
      "src": "audio/hint-5-9545e7d09eaf.mp3",
      "duration": 3.65
    },
    "question-6": {
      "src": "audio/question-6-a074c735c059.mp3",
      "duration": 6.5
    },
    "correct-6": {
      "src": "audio/correct-6-34afbd7882e0.mp3",
      "duration": 2.95
    },
    "hint-6": {
      "src": "audio/hint-6-9a2a2f08900b.mp3",
      "duration": 3.2
    },
    "question-7": {
      "src": "audio/question-7-62d1ca1623ff.mp3",
      "duration": 6.175
    },
    "correct-7": {
      "src": "audio/correct-7-995a7cf175df.mp3",
      "duration": 2.875
    },
    "hint-7": {
      "src": "audio/hint-7-3df12acd849f.mp3",
      "duration": 3.525
    },
    "question-8": {
      "src": "audio/question-8-889e67e2115e.mp3",
      "duration": 7.2
    },
    "correct-8": {
      "src": "audio/correct-8-ccc2b3793b38.mp3",
      "duration": 2.8
    },
    "hint-8": {
      "src": "audio/hint-8-9a6d3fa20452.mp3",
      "duration": 3.275
    },
    "question-9": {
      "src": "audio/question-9-35995503bde4.mp3",
      "duration": 6.925
    },
    "correct-9": {
      "src": "audio/correct-9-b9fd4a6fbe86.mp3",
      "duration": 2.7
    },
    "hint-9": {
      "src": "audio/hint-9-f8d6ec70d8cf.mp3",
      "duration": 3.4
    },
    "question-10": {
      "src": "audio/question-10-11f592155294.mp3",
      "duration": 7.175
    },
    "correct-10": {
      "src": "audio/correct-10-c9844b7eb2dd.mp3",
      "duration": 2.55
    },
    "hint-10": {
      "src": "audio/hint-10-843dae9ac30c.mp3",
      "duration": 4.075
    },
    "question-11": {
      "src": "audio/question-11-a230f47a9b28.mp3",
      "duration": 6.626
    },
    "correct-11": {
      "src": "audio/correct-11-ada7a691abb0.mp3",
      "duration": 2.875
    },
    "hint-11": {
      "src": "audio/hint-11-af04d1a8b3ca.mp3",
      "duration": 3.05
    },
    "question-12": {
      "src": "audio/question-12-6f027d04f145.mp3",
      "duration": 5.625
    },
    "correct-12": {
      "src": "audio/correct-12-6844a6cd28fa.mp3",
      "duration": 3.65
    },
    "hint-12": {
      "src": "audio/hint-12-77a69871a4cf.mp3",
      "duration": 2.575
    },
    "question-13": {
      "src": "audio/question-13-f090288bad9f.mp3",
      "duration": 6.5
    },
    "correct-13": {
      "src": "audio/correct-13-36db2d56901c.mp3",
      "duration": 3.475
    },
    "hint-13": {
      "src": "audio/hint-13-e9e422454d70.mp3",
      "duration": 4.3
    },
    "question-14": {
      "src": "audio/question-14-c47011844d61.mp3",
      "duration": 6.55
    },
    "correct-14": {
      "src": "audio/correct-14-a0ae7a23273a.mp3",
      "duration": 2.75
    },
    "hint-14": {
      "src": "audio/hint-14-1a99c07466e4.mp3",
      "duration": 3.175
    },
    "question-15": {
      "src": "audio/question-15-d96d4ecb0e07.mp3",
      "duration": 6.35
    },
    "correct-15": {
      "src": "audio/correct-15-31705a39f170.mp3",
      "duration": 2.1
    },
    "hint-15": {
      "src": "audio/hint-15-3c799db33f72.mp3",
      "duration": 3.25
    },
    "question-16": {
      "src": "audio/question-16-96d52c0891a5.mp3",
      "duration": 7.45
    },
    "correct-16": {
      "src": "audio/correct-16-40166741810e.mp3",
      "duration": 3.026
    },
    "hint-16": {
      "src": "audio/hint-16-b93b56e47686.mp3",
      "duration": 4.226
    },
    "question-17": {
      "src": "audio/question-17-eb094c953687.mp3",
      "duration": 7.025
    },
    "correct-17": {
      "src": "audio/correct-17-3717a916f74a.mp3",
      "duration": 3.925
    },
    "hint-17": {
      "src": "audio/hint-17-57292c0e23f5.mp3",
      "duration": 3.05
    },
    "question-18": {
      "src": "audio/question-18-872cea993922.mp3",
      "duration": 7.925
    },
    "correct-18": {
      "src": "audio/correct-18-2797cf9ff679.mp3",
      "duration": 3.075
    },
    "hint-18": {
      "src": "audio/hint-18-3e4267a6c495.mp3",
      "duration": 3.325
    },
    "question-19": {
      "src": "audio/question-19-63df60605faa.mp3",
      "duration": 7.65
    },
    "correct-19": {
      "src": "audio/correct-19-1681825e5a88.mp3",
      "duration": 2.825
    },
    "hint-19": {
      "src": "audio/hint-19-22e854d468ee.mp3",
      "duration": 3.5
    },
    "question-20": {
      "src": "audio/question-20-4b28f9f6eb25.mp3",
      "duration": 7.1
    },
    "correct-20": {
      "src": "audio/correct-20-fad31c4367e6.mp3",
      "duration": 4.1
    },
    "hint-20": {
      "src": "audio/hint-20-c4756187f82b.mp3",
      "duration": 3.65
    },
    "question-21": {
      "src": "audio/question-21-70345fffb9f0.mp3",
      "duration": 8.4
    },
    "correct-21": {
      "src": "audio/correct-21-015567d451e7.mp3",
      "duration": 4.35
    },
    "hint-21": {
      "src": "audio/hint-21-ee4d6b11b91e.mp3",
      "duration": 3.425
    },
    "question-22": {
      "src": "audio/question-22-3aa80a0c8dda.mp3",
      "duration": 6.775
    },
    "correct-22": {
      "src": "audio/correct-22-3997ccdd13a9.mp3",
      "duration": 2.95
    },
    "hint-22": {
      "src": "audio/hint-22-592fcd767031.mp3",
      "duration": 2.95
    },
    "question-23": {
      "src": "audio/question-23-8a2fc632fa89.mp3",
      "duration": 6.475
    },
    "correct-23": {
      "src": "audio/correct-23-4351485c7416.mp3",
      "duration": 3.026
    },
    "hint-23": {
      "src": "audio/hint-23-02e4d1a08d1e.mp3",
      "duration": 3.875
    },
    "question-24": {
      "src": "audio/question-24-0700128d0757.mp3",
      "duration": 6.425
    },
    "correct-24": {
      "src": "audio/correct-24-f59366a65109.mp3",
      "duration": 2.85
    },
    "hint-24": {
      "src": "audio/hint-24-9f1ce9ad7f61.mp3",
      "duration": 2.85
    },
    "question-25": {
      "src": "audio/question-25-ee86e365c82e.mp3",
      "duration": 6.5
    },
    "correct-25": {
      "src": "audio/correct-25-98a293a46d57.mp3",
      "duration": 4.15
    },
    "hint-25": {
      "src": "audio/hint-25-e294147b0b7f.mp3",
      "duration": 4.55
    },
    "question-26": {
      "src": "audio/question-26-3fe30e5f5716.mp3",
      "duration": 6.1
    },
    "correct-26": {
      "src": "audio/correct-26-dcf7203bad89.mp3",
      "duration": 3.5
    },
    "hint-26": {
      "src": "audio/hint-26-60b3764c38e8.mp3",
      "duration": 3.5
    },
    "question-27": {
      "src": "audio/question-27-0e9e0673927b.mp3",
      "duration": 6.4
    },
    "correct-27": {
      "src": "audio/correct-27-a69aaf8537dc.mp3",
      "duration": 3.175
    },
    "hint-27": {
      "src": "audio/hint-27-d9fbe608f28c.mp3",
      "duration": 4.425
    },
    "question-28": {
      "src": "audio/question-28-497e029756bc.mp3",
      "duration": 9.175
    },
    "correct-28": {
      "src": "audio/correct-28-f29f219f65f6.mp3",
      "duration": 4.45
    },
    "hint-28": {
      "src": "audio/hint-28-2a0353f12c90.mp3",
      "duration": 3.525
    },
    "question-29": {
      "src": "audio/question-29-220622af22fb.mp3",
      "duration": 6.05
    },
    "correct-29": {
      "src": "audio/correct-29-ae75e08dad2e.mp3",
      "duration": 2.95
    },
    "hint-29": {
      "src": "audio/hint-29-18dbeb055d8d.mp3",
      "duration": 3.25
    },
    "question-30": {
      "src": "audio/question-30-a5c30cc47c88.mp3",
      "duration": 7.7
    },
    "correct-30": {
      "src": "audio/correct-30-ab0925d2e678.mp3",
      "duration": 3.075
    },
    "hint-30": {
      "src": "audio/hint-30-cc6f7c1cad4c.mp3",
      "duration": 3.15
    },
    "question-31": {
      "src": "audio/question-31-6198d453b4cd.mp3",
      "duration": 5.85
    },
    "correct-31": {
      "src": "audio/correct-31-ca461960da98.mp3",
      "duration": 2.825
    },
    "hint-31": {
      "src": "audio/hint-31-b587ba67f27d.mp3",
      "duration": 3.875
    },
    "question-32": {
      "src": "audio/question-32-3b5aecd07d9c.mp3",
      "duration": 9.475
    },
    "correct-32": {
      "src": "audio/correct-32-f813e61a8d00.mp3",
      "duration": 3.026
    },
    "hint-32": {
      "src": "audio/hint-32-3e2f077348b6.mp3",
      "duration": 3.525
    },
    "question-33": {
      "src": "audio/question-33-b1c4f9624693.mp3",
      "duration": 7.325
    },
    "correct-33": {
      "src": "audio/correct-33-a65dc8a6fc00.mp3",
      "duration": 3.125
    },
    "hint-33": {
      "src": "audio/hint-33-1b4b556330c9.mp3",
      "duration": 3.775
    },
    "question-34": {
      "src": "audio/question-34-af6b7fb1e97f.mp3",
      "duration": 7.725
    },
    "correct-34": {
      "src": "audio/correct-34-5befb700bb5a.mp3",
      "duration": 4.5
    },
    "hint-34": {
      "src": "audio/hint-34-dd0b208584e6.mp3",
      "duration": 3.575
    },
    "question-35": {
      "src": "audio/question-35-4cdb67ad1eba.mp3",
      "duration": 7.525
    },
    "correct-35": {
      "src": "audio/correct-35-90e6dd8ef1c7.mp3",
      "duration": 3.575
    },
    "hint-35": {
      "src": "audio/hint-35-7821fad2ebae.mp3",
      "duration": 3.45
    },
    "memory-4": {
      "src": "audio/memory-4-d9fdae85e59b.mp3",
      "duration": 12.125
    },
    "memory-6": {
      "src": "audio/memory-6-e9bb3fd62166.mp3",
      "duration": 12.0
    },
    "memory-8": {
      "src": "audio/memory-8-069e9c56fcd4.mp3",
      "duration": 11.925
    },
    "care-game-0": {
      "src": "audio/care-game-0-bfc412c659ec.mp3",
      "duration": 4.4
    },
    "care-game-answer-0": {
      "src": "audio/care-game-answer-0-bfd5058bdefb.mp3",
      "duration": 4.075
    },
    "care-game-1": {
      "src": "audio/care-game-1-72ee2458fa56.mp3",
      "duration": 4.25
    },
    "care-game-answer-1": {
      "src": "audio/care-game-answer-1-239ff5967127.mp3",
      "duration": 5.85
    },
    "care-game-2": {
      "src": "audio/care-game-2-f5bed4ed6f8d.mp3",
      "duration": 5.3
    },
    "care-game-answer-2": {
      "src": "audio/care-game-answer-2-48ff00bcb60d.mp3",
      "duration": 5.275
    },
    "care-game-3": {
      "src": "audio/care-game-3-5c03381b0362.mp3",
      "duration": 5.0
    },
    "care-game-answer-3": {
      "src": "audio/care-game-answer-3-c1925d098a94.mp3",
      "duration": 4.1
    },
    "care-game-4": {
      "src": "audio/care-game-4-49a9f49af6bc.mp3",
      "duration": 5.4
    },
    "care-game-answer-4": {
      "src": "audio/care-game-answer-4-d97663ce510d.mp3",
      "duration": 4.275
    },
    "care-game-5": {
      "src": "audio/care-game-5-2dedc3b5c353.mp3",
      "duration": 4.95
    },
    "care-game-answer-5": {
      "src": "audio/care-game-answer-5-0e225e74c168.mp3",
      "duration": 4.275
    },
    "care-game-6": {
      "src": "audio/care-game-6-46cd5f990e62.mp3",
      "duration": 5.225
    },
    "care-game-answer-6": {
      "src": "audio/care-game-answer-6-b83a1062684d.mp3",
      "duration": 5.125
    },
    "care-game-7": {
      "src": "audio/care-game-7-3059b67e24e2.mp3",
      "duration": 6.225
    },
    "care-game-answer-7": {
      "src": "audio/care-game-answer-7-5f3aa6a69d27.mp3",
      "duration": 5.475
    },
    "care-game-8": {
      "src": "audio/care-game-8-bdbc2d89c458.mp3",
      "duration": 6.375
    },
    "care-game-answer-8": {
      "src": "audio/care-game-answer-8-9eb8e79b5cfb.mp3",
      "duration": 6.925
    },
    "care-game-9": {
      "src": "audio/care-game-9-135ba9018014.mp3",
      "duration": 4.826
    },
    "care-game-answer-9": {
      "src": "audio/care-game-answer-9-b37857721ba3.mp3",
      "duration": 3.8
    },
    "care-game-10": {
      "src": "audio/care-game-10-2ecbc59232da.mp3",
      "duration": 6.475
    },
    "care-game-answer-10": {
      "src": "audio/care-game-answer-10-f87318acd30e.mp3",
      "duration": 5.25
    },
    "care-game-11": {
      "src": "audio/care-game-11-0ab2613cac64.mp3",
      "duration": 6.325
    },
    "care-game-answer-11": {
      "src": "audio/care-game-answer-11-eb67415e0bbd.mp3",
      "duration": 7.1
    }
  }
};
