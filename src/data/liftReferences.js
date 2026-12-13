/* Références officielles pour le rang des mouvements principaux (PR ÷ référence).
   Données relevées le 13 décembre 2026, à mettre à jour de temps en temps.

   Pour chaque sexe, catégorie de poids et mouvement : 5 seuils en kg, du plus fort au
   plus faible, qui correspondent aux rangs S, A, B, C et D :
   - S : 10e meilleure performance mondiale de la catégorie (ou top 5 % si la catégorie
     compte moins de 200 athlètes classés) ;
   - A : top 10 % des athlètes classés ;
   - B : top 25 % ;
   - C : la médiane (la moitié des athlètes classés fait mieux) ;
   - D : top 80 % (un athlète qui débute en compétition).
   En dessous de D : rang E.

   Streetlifting : https://rankings.officialstreetlifting.com/ (classements « All 4 » et
   « Classic »). Les valeurs des mouvements lestés sont la charge AJOUTÉE (+40 = +40 kg).
   Catégories de poids recalculées depuis le poids de corps quand il est connu.

   Powerlifting : https://www.openipf.org/ (fédérations IPF, contrôlées antidopage,
   épreuve « Classic » = sans équipement). Catégories officielles de l'IPF. */

export const REFERENCE_SOURCES = {
  streetlifting: "https://rankings.officialstreetlifting.com/",
  powerlifting: "https://www.openipf.org/",
};

// Score (en %) donné à chaque seuil : il colle aux rangs de getRank (S ≥ 90, A ≥ 75…)
export const REFERENCE_SCORES = [90, 75, 60, 40, 20];

export const LIFT_REFERENCES = {
  streetlifting: {
    male: {
      "-66": {
        muscleUp: [35, 30, 25, 17.5, 10],
        pullUp: [86.25, 77.5, 67.5, 60, 47.5],
        dip: [127.5, 115, 102.5, 85, 67.5],
        squat: [210, 187.5, 167.5, 145, 115],
      },
      "-73": {
        muscleUp: [37.5, 31.25, 25, 17.5, 10],
        pullUp: [92.5, 82.5, 73.5, 63.75, 51.25],
        dip: [147.5, 127.5, 111.25, 100, 77.5],
        squat: [230, 210, 190, 167.5, 135],
      },
      "-80": {
        muscleUp: [40, 32.5, 25, 18.75, 10],
        pullUp: [96.25, 83.75, 75, 65, 55],
        dip: [155, 132.5, 117.5, 100, 80],
        squat: [242.5, 220.5, 205, 180, 155],
      },
      "-87": {
        muscleUp: [37.5, 31.25, 25, 18, 10],
        pullUp: [97.5, 85, 77.5, 70, 55],
        dip: [155, 140, 125, 110, 90],
        squat: [255, 237.5, 217.5, 195, 165],
      },
      "-94": {
        muscleUp: [35.5, 31.25, 25, 17.5, 10],
        pullUp: [100, 90, 80, 70, 55],
        dip: [160, 145, 130, 113.75, 90],
        squat: [260, 250, 227.5, 205, 170],
      },
      "-101": {
        muscleUp: [35, 30, 25, 20, 7.5],
        pullUp: [106.25, 95, 82.5, 71.25, 60],
        dip: [162.5, 155, 140, 120, 100],
        squat: [287.5, 271, 245, 220, 195],
      },
      "+101": {
        muscleUp: [26.25, 25, 17.5, 10, 2.5],
        pullUp: [101.25, 95, 85, 70, 50],
        dip: [185, 160, 140, 120, 90],
        squat: [302.5, 285, 270, 230, 190],
      },
    },
    female: {
      "-52": {
        muscleUp: [20, 17.5, 15, 10, 3.75],
        pullUp: [41.25, 37.5, 33.75, 30, 25],
        dip: [62.5, 60, 51.25, 42.5, 35],
        squat: [135, 125, 115, 102.5, 90],
      },
      "-57": {
        muscleUp: [17.5, 16.25, 12.5, 10, 5],
        pullUp: [45, 41.25, 36.25, 30, 22.5],
        dip: [65, 60, 52.5, 42.5, 32.5],
        squat: [142.5, 135, 117.5, 102.5, 90],
      },
      "-63": {
        muscleUp: [18.75, 16.75, 12.5, 7.5, 5],
        pullUp: [45, 42, 36.25, 30, 22.5],
        dip: [67.5, 63.75, 55, 45, 35],
        squat: [150, 147.5, 132.5, 117.5, 95],
      },
      "-70": {
        muscleUp: [21.25, 20, 13, 10, 5],
        pullUp: [48.75, 43.5, 40, 32.5, 25],
        dip: [74, 70, 60, 50, 35],
        squat: [160, 155, 142.5, 130, 110],
      },
      "+70": {
        muscleUp: [18.75, 16.25, 11.25, 7.5, 2.5],
        pullUp: [46.25, 45, 38.75, 31.25, 21.25],
        dip: [75, 71.25, 60, 53.75, 40],
        squat: [170, 162.5, 155, 142.5, 117.5],
      },
    },
  },
  powerlifting: {
    male: {
      "-59": {
        squat: [230.5, 172.5, 152.5, 127.5, 97.5],
        bench: [155, 115, 100, 82.5, 65],
        deadlift: [276, 207, 185, 160, 125],
      },
      "-66": {
        squat: [258.5, 195, 172.5, 150, 120],
        bench: [178, 127.5, 112.5, 97.5, 80],
        deadlift: [302.5, 227.5, 205, 182.5, 150],
      },
      "-74": {
        squat: [288.5, 210, 190, 167.5, 137.5],
        bench: [200, 140, 125, 110, 90],
        deadlift: [325.5, 245, 222.5, 200, 170],
      },
      "-83": {
        squat: [312.5, 230, 205, 182.5, 152.5],
        bench: [213, 150, 135, 120, 100],
        deadlift: [360, 260, 240, 215, 185],
      },
      "-93": {
        squat: [337.5, 245, 220, 197.5, 165],
        bench: [225, 162.5, 147.4, 130, 110],
        deadlift: [374.2, 275, 250, 227.5, 197.5],
      },
      "-105": {
        squat: [345.5, 262.5, 237.5, 210, 175],
        bench: [237.5, 175, 157.5, 140, 115],
        deadlift: [380.5, 287.5, 265, 240, 205],
      },
      "-120": {
        squat: [375, 280, 250, 220, 182.5],
        bench: [250, 187.5, 170, 147.5, 120],
        deadlift: [387.5, 300, 275, 245, 210],
      },
      "+120": {
        squat: [422.5, 302.5, 270, 232.5, 190],
        bench: [272.5, 202.5, 180, 155, 125],
        deadlift: [385, 307.5, 280, 250, 210],
      },
    },
    female: {
      "-47": {
        squat: [150, 112.5, 97.5, 80, 62.5],
        bench: [93, 65, 55, 45, 35],
        deadlift: [175.5, 137.5, 120.5, 103, 82.5],
      },
      "-52": {
        squat: [168, 122.5, 107.5, 90, 72.5],
        bench: [105, 70, 60, 50, 40],
        deadlift: [190, 147.5, 130, 115, 92.5],
      },
      "-57": {
        squat: [185, 130, 115, 100, 80],
        bench: [115, 75, 65, 55, 45],
        deadlift: [212.5, 155, 140, 122.5, 100],
      },
      "-63": {
        squat: [201, 140, 122.5, 105, 85],
        bench: [123, 80, 70, 57.5, 47.5],
        deadlift: [227.5, 162.5, 147.5, 130, 107.5],
      },
      "-69": {
        squat: [207.5, 147.5, 130, 112.5, 90],
        bench: [131, 85, 72.5, 62.5, 50],
        deadlift: [235, 170, 152.5, 135, 112.5],
      },
      "-76": {
        squat: [212.5, 155, 135, 117.5, 95],
        bench: [132.5, 87.5, 75, 62.5, 52.2],
        deadlift: [250, 175, 157.5, 140, 117.5],
      },
      "-84": {
        squat: [225, 160, 142.5, 120, 97.5],
        bench: [137.5, 90, 77.5, 65, 52.5],
        deadlift: [246, 180.5, 162.5, 142.5, 120],
      },
      "+84": {
        squat: [275, 175, 150, 125, 100],
        bench: [155, 95, 80, 67.5, 55],
        deadlift: [262.5, 185.5, 165, 145, 120],
      },
    },
  },
};
