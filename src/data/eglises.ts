// ════════════════════════════════════════════════════════════════
//  ÉGLISES MIEDA — généré depuis le REGISTRE DES SERVITEURS officiel
//  avec application de la liste des mutations et affectations 2026.
//  Pour modifier : éditez directement, la structure est simple.
// ════════════════════════════════════════════════════════════════

export type Continent = "Afrique" | "Europe" | "Amérique" | "Asie" | "Océanie";

export interface Pasteur {
  nom: string;
  titre?: string;
  photo?: string;
}

export interface Reseaux {
  facebook?: string;
  tiktok?: string;
  youtube?: string;
  instagram?: string;
}

export interface Media {
  youtubeChannel?: string;
  youtubeVideoId?: string;
}

export interface Eglise {
  id: string;
  nom: string;
  ville: string;
  pays: string;
  drapeau: string;
  continent: Continent;
  region?: string;          // région MIEDA (Côte d'Ivoire)
  adresse?: string;
  estSiege?: boolean;
  exemple?: boolean;
  pasteur: Pasteur;         // serviteur principal
  equipe?: Pasteur[];       // autres serviteurs de l'église
  reseaux?: Reseaux;
  media?: Media;
}

// Ordre d'affichage des régions de Côte d'Ivoire
export const ordreRegions: string[] = [
  "Yamoussoukro Centre",
  "Yamoussoukro Nord",
  "Yamoussoukro Sud",
  "Abengourou",
  "Abidjan Nord",
  "Abidjan Sud",
  "Abidjan Ouest",
  "Agnéby-Tiassa",
  "Bouaflé",
  "Bouaké",
  "Daloa",
  "Dimbokro",
  "Divo",
  "Gagnoa",
  "Korhogo",
  "Man",
  "Oumé",
  "San Pedro"
];

export const ordreContinents: Continent[] = [
  "Afrique", "Europe", "Amérique", "Asie", "Océanie",
];

export const eglises: Eglise[] = [
  {
    "id": "assanou",
    "nom": "MIEDA Assanou",
    "ville": "Assanou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Centre",
    "pasteur": {
      "nom": "KOUASSI KOUASSI ELISE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "djahakro-n-zere",
    "nom": "MIEDA Djahakro",
    "ville": "Djahakro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Centre",
    "pasteur": {
      "nom": "KOUAMETCHI AMON ALEXANDRE",
      "titre": "Evangéliste titulaire"
    },
    "equipe": [
      {
        "nom": "KOUAKOU ASSIE ARSENE",
        "titre": "Pasteur titulaire"
      }
    ]
  },
  {
    "id": "kpangbassou",
    "nom": "MIEDA Kpangbassou",
    "ville": "Kpangbassou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Centre",
    "pasteur": {
      "nom": "ALLA KONAN GUILLAUME",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "millionnaire",
    "nom": "MIEDA — Yamoussoukro (Millionnaire)",
    "ville": "Millionnaire",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Centre",
    "adresse": "Yamoussoukro au Millionaire, Côte d'Ivoire",
    "estSiege": true,
    "pasteur": {
      "nom": "Révérend Docteur DJEHA KOUADIO",
      "titre": "Prophète · Président Fondateur"
    },
    "reseaux": {
      "facebook": "https://www.facebook.com/mieda225",
      "youtube": "https://www.youtube.com/@VsdCommunicationMIEDA",
      "tiktok": "https://www.tiktok.com/@mieda97"
    },
    "media": {
      "youtubeChannel": "https://www.youtube.com/@VsdCommunicationMIEDA"
    },
    "equipe": [
      {
        "nom": "N'GUESSAN KOFFI CASIMIR",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "OFFI KOFFI",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "ARIOLE ERIC",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "LATH MEL ELVIS",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "KOUAKOU AHOU ODETTE NICOLE",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "KOFFI BROU MARIUS",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "BRITO AMBROISE",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "Mme YAO JOSEPHINE BLASSONNI",
        "titre": "Pasteur assistante"
      },
      {
        "nom": "IRIGO BOMISSO CHARLES",
        "titre": "Pasteur assistant"
      },
      {
        "nom": "GUEHI LILIANE PATRICIA",
        "titre": "Evangéliste assistante ord."
      }
    ]
  },
  {
    "id": "n-zere",
    "nom": "MIEDA N'zéré",
    "ville": "N'zéré",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Centre",
    "pasteur": {
      "nom": "KOUASSI KOUASSI ELISE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "akoua-n-denou",
    "nom": "MIEDA Akoua-n 'dénou",
    "ville": "Akoua-n 'dénou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Nord",
    "pasteur": {
      "nom": "ABOYA KOUADIO",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "kami-seman",
    "nom": "MIEDA Kami / Séman",
    "ville": "Kami / Séman",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Nord",
    "pasteur": {
      "nom": "ZAORO HABA H. RODRIGUE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "morofe-2",
    "nom": "MIEDA Morofé 2",
    "ville": "Morofé 2",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Nord",
    "pasteur": {
      "nom": "KOUADIO N'GUESSAN EDOUARD",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "morofe1",
    "nom": "MIEDA Morofé1",
    "ville": "Morofé1",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Nord",
    "pasteur": {
      "nom": "KONAN AMANI MARCELIN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "sahabo",
    "nom": "MIEDA Sahabo",
    "ville": "Sahabo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Nord",
    "pasteur": {
      "nom": "ANDOH LUCETTE Epse KOUAME",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "tiebissou",
    "nom": "MIEDA Tiébissou",
    "ville": "Tiébissou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Nord",
    "pasteur": {
      "nom": "KOUAKOU KOUASSI CLEMENT",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "MICHEL AXCEL OHOREME",
        "titre": "Evangéliste assistant"
      }
    ]
  },
  {
    "id": "toumbokro",
    "nom": "MIEDA Toumbokro",
    "ville": "Toumbokro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Nord",
    "pasteur": {
      "nom": "KONAN KOUAME EZEQUIEL",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "zatta-yobouekro",
    "nom": "MIEDA Zatta / Yobouékro",
    "ville": "Zatta / Yobouékro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Nord",
    "pasteur": {
      "nom": "KONAN KOUAME EZEQUIEL",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "abli",
    "nom": "MIEDA Abli",
    "ville": "Abli",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "YA THOMAS",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "attiegouakro",
    "nom": "MIEDA Attiégouakro",
    "ville": "Attiégouakro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "KONGOZA LOUKOU CYRILLE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "belle-ville",
    "nom": "MIEDA Belle-ville",
    "ville": "Belle-ville",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "COULIBALY KASSINIBIN SAMUEL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "bedressou",
    "nom": "MIEDA Bédressou",
    "ville": "Bédressou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "N'GUESSAN YAO CHRISTOPHE",
      "titre": "Evangéliste stagiaire"
    }
  },
  {
    "id": "didievi",
    "nom": "MIEDA Didiévi",
    "ville": "Didiévi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "YAO BAH LAMBERT",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "djekanou",
    "nom": "MIEDA Djékanou",
    "ville": "Djékanou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "ACHIE SALL TANGUY",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "gourominankro",
    "nom": "MIEDA Gourominankro",
    "ville": "Gourominankro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "DJAGBO FRANCK OLIVIER",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "kokrenou-abakro-aboukro-akpessekro",
    "nom": "MIEDA Kokrénou Abakro/ Aboukro Akpessékro",
    "ville": "Kokrénou Abakro/ Aboukro Akpessékro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "N'GUESSAN FERDINAND",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "kononfla-kaikro-awlikro-metanoukro-petit-bouake-kouameyaokro-ahossiakro",
    "nom": "MIEDA Kononfla Kaïkro/ Awlikro Métanoukro Petit -bouaké Kouaméyaokro Ahossiakro",
    "ville": "Kononfla Kaïkro/ Awlikro Métanoukro Petit -bouaké Kouaméyaokro Ahossiakro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "AGBASSA AFFOUNDJI ALAIN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "logbakro-n-doukahakro",
    "nom": "MIEDA Logbakro",
    "ville": "Logbakro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "KOUAME KOUADIO AMIRAL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "lolobokan-bazre-gohi",
    "nom": "MIEDA Lolobokan/Bazré / Gohi",
    "ville": "Lolobokan/Bazré / Gohi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "EHOUMAN A. AGNES EPSE AGBASSA",
      "titre": "Evangéliste titulaire"
    }
  },
  {
    "id": "n-dakonankro",
    "nom": "MIEDA N'dakonankro",
    "ville": "N'dakonankro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "KOUAME KOUADIO AMIRAL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "ravia",
    "nom": "MIEDA Ravia",
    "ville": "Ravia",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "BROU KONAN ROGER",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "toumodi",
    "nom": "MIEDA Toumodi",
    "ville": "Toumodi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Yamoussoukro Sud",
    "pasteur": {
      "nom": "YAO KOUAME MARIUS",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "BROU KOUAKOU",
        "titre": "Prophète stagiaire"
      }
    ]
  },
  {
    "id": "abengourou-centre",
    "nom": "MIEDA Abengourou Centre",
    "ville": "Abengourou Centre",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abengourou",
    "pasteur": {
      "nom": "Serviteur à confirmer",
      "titre": "Affectation à confirmer"
    }
  },
  {
    "id": "abengourou-lycee",
    "nom": "MIEDA Abengourou Lycée",
    "ville": "Abengourou Lycée",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abengourou",
    "pasteur": {
      "nom": "Serviteur à confirmer",
      "titre": "Affectation à confirmer"
    }
  },
  {
    "id": "abengouroucentre-affalikro",
    "nom": "MIEDA Abengouroucentre / Affalikro",
    "ville": "Abengouroucentre / Affalikro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abengourou",
    "pasteur": {
      "nom": "AKUI DABAH AIME CONSTANT",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "adzope",
    "nom": "MIEDA Adzopé",
    "ville": "Adzopé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abengourou",
    "pasteur": {
      "nom": "KOUALY GNAKOUA HERVE",
      "titre": "Apôtre titulaire"
    }
  },
  {
    "id": "agnibilekro",
    "nom": "MIEDA Agnibilékro",
    "ville": "Agnibilékro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abengourou",
    "pasteur": {
      "nom": "BATIONO SERGE",
      "titre": "Evangéliste titulaire"
    }
  },
  {
    "id": "niable",
    "nom": "MIEDA Niablé",
    "ville": "Niablé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abengourou",
    "pasteur": {
      "nom": "YAO KONAN BRICE ARNAUD",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "abobo-banco",
    "nom": "MIEDA Abobo- banco",
    "ville": "Abobo- banco",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "KOUAKOU KOUAME (BOUA MICHEL)",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "abobo-akeikoi",
    "nom": "MIEDA Abobo-akéikoi",
    "ville": "Abobo-akéikoi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "HEDIHON YAO EPHREM",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "N'GORAN AHOU BRIGITTE EPSE KOUASSI",
        "titre": "Pasteure stagiaire"
      }
    ]
  },
  {
    "id": "abobo-centre",
    "nom": "MIEDA Abobo-centre",
    "ville": "Abobo-centre",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "KOFFI YAO NARCISSE",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "abobobanco",
    "nom": "MIEDA Abobobanco",
    "ville": "Abobobanco",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "KRAH N'GUESSAN HYACINTHE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "abobocentre",
    "nom": "MIEDA Abobocentre",
    "ville": "Abobocentre",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "KOKORA JONAS",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "KOUAKOU AHOU ELIANE",
        "titre": "Pasteure assistante"
      },
      {
        "nom": "KOUAME KOFFI ANGE",
        "titre": "Evangéliste assistant"
      }
    ]
  },
  {
    "id": "agboville-1",
    "nom": "MIEDA Agboville 1",
    "ville": "Agboville 1",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "KONGO KOUAME",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "KOUAME KOUAME ETIENNE",
        "titre": "Pasteur assistant"
      }
    ]
  },
  {
    "id": "agboville-2",
    "nom": "MIEDA Agboville 2",
    "ville": "Agboville 2",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "YAO AHOUTOU NARCISSE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "angre",
    "nom": "MIEDA Angré",
    "ville": "Angré",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "Serviteur à confirmer",
      "titre": "Affectation à confirmer"
    }
  },
  {
    "id": "angre-chateau",
    "nom": "MIEDA Angré-château",
    "ville": "Angré-château",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "DJEHA KOUADJALAIN JOSUE",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "N'DRI BI N'DRIN ARMEL",
        "titre": "Pasteur assistant"
      }
    ]
  },
  {
    "id": "bingerville",
    "nom": "MIEDA Bingerville",
    "ville": "Bingerville",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Nord",
    "pasteur": {
      "nom": "AKA YAO",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "YAO AMANI CHRISTIANE",
        "titre": "Evangéliste assistante"
      }
    ]
  },
  {
    "id": "aboisso",
    "nom": "MIEDA Aboisso",
    "ville": "Aboisso",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "KOUADIO KONAN CYRIL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "adiake",
    "nom": "MIEDA Adiaké",
    "ville": "Adiaké",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "YAO KOUAKOU OLIVIER",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "adjame",
    "nom": "MIEDA Adjamé",
    "ville": "Adjamé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "YAO N'GUESSAN PIERRETTE",
      "titre": "Evangéliste titulaire"
    },
    "equipe": [
      {
        "nom": "KOUADIO KONAN MILLOS A.",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "KOUAME KOUAKOU GILBERT",
        "titre": "Pasteur assistant"
      }
    ]
  },
  {
    "id": "adjouffou",
    "nom": "MIEDA Adjouffou",
    "ville": "Adjouffou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "GBE KESSE BASILE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "ayame",
    "nom": "MIEDA Ayamé",
    "ville": "Ayamé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "ZEBLY TREZERE SERGE PACOME",
      "titre": "Pasteur stagiaire"
    },
    "equipe": [
      {
        "nom": "DIATTO YAO KOUMAN",
        "titre": "Pasteur titulaire"
      }
    ]
  },
  {
    "id": "bonoua",
    "nom": "MIEDA Bonoua",
    "ville": "Bonoua",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "KONGO KOUASSI",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "dokui",
    "nom": "MIEDA Dokui",
    "ville": "Dokui",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "KOUAKOU KOUADIO FRANCOIS",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "gonzagueville",
    "nom": "MIEDA Gonzagueville",
    "ville": "Gonzagueville",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "GAHOUDE GUY CASIMIR",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "koumassi",
    "nom": "MIEDA Koumassi",
    "ville": "Koumassi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "KOUADIO N'ZAN ORLANDO",
      "titre": "Evangéliste titulaire"
    },
    "equipe": [
      {
        "nom": "OUEYAN BI SUI JEAN-JAURES",
        "titre": "Pasteur assistant"
      },
      {
        "nom": "DATTE KOUAME GUILLAUME",
        "titre": "Pasteur stagiaire"
      }
    ]
  },
  {
    "id": "mafere",
    "nom": "MIEDA Maféré",
    "ville": "Maféré",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Sud",
    "pasteur": {
      "nom": "TRA BI DURAVIN JEAN CLAUDE",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "andokoi",
    "nom": "MIEDA Andokoi",
    "ville": "Andokoi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "KOUASSI N'GUESSAN COLETTE",
      "titre": "Evangéliste titulaire"
    },
    "equipe": [
      {
        "nom": "KELATE HELENE",
        "titre": "Evangéliste titulaire"
      },
      {
        "nom": "NIAMIEN BROU",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "Mme ANVO PATRICIA",
        "titre": "Evangéliste titulaire"
      },
      {
        "nom": "DALLY GNAHOUA JEAN LOUIS",
        "titre": "Evangéliste titulaire"
      },
      {
        "nom": "KONAN JEAN MATEI",
        "titre": "Pasteur assistant"
      },
      {
        "nom": "KOUASSI KOUADIO THIERRY",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "KOUAKOU AHOU SOLANGE",
        "titre": "Evangéliste titulaire"
      },
      {
        "nom": "KOUMAN KOUAME ABRAHAM",
        "titre": "Pasteur assistant"
      },
      {
        "nom": "SORO MINGAME",
        "titre": "Pasteur assistant"
      }
    ]
  },
  {
    "id": "dabou",
    "nom": "MIEDA Dabou",
    "ville": "Dabou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "KOMMON MICHAËL ROMARIC",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "N'GOTTA N'GUESSAN",
        "titre": "Pasteur titulaire"
      }
    ]
  },
  {
    "id": "elibou",
    "nom": "MIEDA Elibou",
    "ville": "Elibou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "N'GUESSAN KOUADIO HERVE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "gesco",
    "nom": "MIEDA Gesco",
    "ville": "Gesco",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "KOMMON MICHAËL ROMARIC",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "grand-lahou",
    "nom": "MIEDA Grand Lahou",
    "ville": "Grand Lahou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "DIBO YAOLEY SIMPLICE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "macao",
    "nom": "MIEDA MICAO",
    "ville": "MICAO",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "BOUAFFI N'GUESSAN BERNADETTE",
      "titre": "Evangéliste titulaire"
    },
    "equipe": [
      {
        "nom": "SODOUA DAVE CLAUDE",
        "titre": "Evangéliste titulaire"
      },
      {
        "nom": "IBO AKE EMMANUEL",
        "titre": "Pasteur assistant"
      }
    ]
  },
  {
    "id": "micao",
    "nom": "MIEDA Micao",
    "ville": "Micao",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "Serviteur à confirmer",
      "titre": "Affectation à confirmer"
    }
  },
  {
    "id": "niangon",
    "nom": "MIEDA Niangon",
    "ville": "Niangon",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "N'DRI YAO KAN AIME",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "GNAGNE DJOME PAUL",
        "titre": "Pasteur Enseignant titulaire"
      },
      {
        "nom": "KOUAME KOFFI NOEL (JOSUE)",
        "titre": "Pasteur titulaire"
      }
    ]
  },
  {
    "id": "niangon-lokoi",
    "nom": "MIEDA Niangon- Lokoi",
    "ville": "Niangon- Lokoi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "YAO KONAN GEOFFROID",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "pk-17",
    "nom": "MIEDA PK 17",
    "ville": "PK 17",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "N'GUESSAN KONAN HERMANN",
      "titre": "Evangéliste titulaire"
    }
  },
  {
    "id": "pk-22-allokoi",
    "nom": "MIEDA PK 22 -Allokoi",
    "ville": "PK 22 -Allokoi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "LOROU BI GORE XAVIER DIMITRI",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "sikensi",
    "nom": "MIEDA Sikensi",
    "ville": "Sikensi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Abidjan Ouest",
    "pasteur": {
      "nom": "GUEU OUESSEU ALPHONSE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "bodo",
    "nom": "MIEDA Bôdô",
    "ville": "Bôdô",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "KONAN KOUAKOU FULGENCE",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "didable",
    "nom": "MIEDA Didablé",
    "ville": "Didablé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "N'DRI AMANI GEORGES",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "kouamekro",
    "nom": "MIEDA Kouamékro",
    "ville": "Kouamékro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "DIAH N'GUESSAN CHANTAL EPSE BOHOUSSOU",
      "titre": "Pasteure assistante"
    }
  },
  {
    "id": "kpouebo",
    "nom": "MIEDA Kpouèbo",
    "ville": "Kpouèbo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "N'DRI AMANI GEORGES",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "moronou",
    "nom": "MIEDA Moronou",
    "ville": "Moronou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "YAO N'DA YAO MARTIAL",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "n-douci-tiassale",
    "nom": "MIEDA N 'douci / Tiassalé",
    "ville": "N 'douci / Tiassalé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "KOUADIO N'GUESSAN ELYSEE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "n-zianouan",
    "nom": "MIEDA N'zianouan",
    "ville": "N'zianouan",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "AGNISSAN KOUASSI ACHILLE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "pacobo",
    "nom": "MIEDA Pacobo",
    "ville": "Pacobo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "KOUASSI KOUADIO ALFRED",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "taabocite-ahondo",
    "nom": "MIEDA Taabocité/ Ahondo",
    "ville": "Taabocité/ Ahondo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "BOHOUSSOU KOFFI SERGE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "zougoussi",
    "nom": "MIEDA Zougoussi",
    "ville": "Zougoussi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Agnéby-Tiassa",
    "pasteur": {
      "nom": "BROU KONAN AUGUSTIN",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "bouafle",
    "nom": "MIEDA Bouaflé",
    "ville": "Bouaflé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaflé",
    "pasteur": {
      "nom": "N'GUESSAN BROU PHILIPPE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "bouafle-faitaikro",
    "nom": "MIEDA Bouaflé /Faitaikro",
    "ville": "Bouaflé /Faitaikro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaflé",
    "pasteur": {
      "nom": "N'GUESSAN BROU PHILIPPE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "gabazra-lotenzia",
    "nom": "MIEDA Gabazra",
    "ville": "Gabazra",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaflé",
    "pasteur": {
      "nom": "KONAN N'GORAN BERTIN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "yowle-bozi",
    "nom": "MIEDA Yowlè-bozi",
    "ville": "Yowlè-bozi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaflé",
    "pasteur": {
      "nom": "KOUASSI KOFFI JOSEPH",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "zougoussou-plate-forme-allanikro-outretiakpa-kanhankro",
    "nom": "MIEDA Plate-forme / Allanikro / Outrétiakpa / Kanhankro",
    "ville": "Plate-forme / Allanikro / Outrétiakpa / Kanhankro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaflé",
    "pasteur": {
      "nom": "KOFFI KOUASSI SYLVAIN",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "ahale-kpli-assouakro-suibonou",
    "nom": "MIEDA Ahalè-Kpli / Suibonou / Dibri-Assrikro",
    "ville": "Ahalè-Kpli / Suibonou / Dibri-Assrikro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "AMENAN VIRGINIE YOBOUET",
      "titre": "Pasteure titulaire"
    }
  },
  {
    "id": "botro",
    "nom": "MIEDA Botro",
    "ville": "Botro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "KONAN KOUASSI JEAN STEPHANE",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "bouakeair-france",
    "nom": "MIEDA Bouakéair France",
    "ville": "Bouakéair France",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "KRA AHOU VIRGINIE",
      "titre": "Pasteure titulaire"
    }
  },
  {
    "id": "bouakebelleville",
    "nom": "MIEDA Bouakébelleville",
    "ville": "Bouakébelleville",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "KOUADIO N'GUESSAN ANTOINE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "bouakekoko",
    "nom": "MIEDA Bouakékoko",
    "ville": "Bouakékoko",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "YAO YAO SEBASTIEN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "bouakezone",
    "nom": "MIEDA Bouakézone",
    "ville": "Bouakézone",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "KOUAME BROU EUGENE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "brobo",
    "nom": "MIEDA Brobo",
    "ville": "Brobo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "KONAN KOUAKOU JACQUES",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "beoumi",
    "nom": "MIEDA Béoumi",
    "ville": "Béoumi",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "ASSAMOI YAPI BERANGER",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "katiola",
    "nom": "MIEDA Katiola",
    "ville": "Katiola",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "KONE PEDJARA",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "m-bahiakro-kouassikro",
    "nom": "MIEDA M'bahiakro Kouassikro",
    "ville": "M'bahiakro Kouassikro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "N'GUESSAN KOUAKOU MARCELIN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "sakassou-soukpebo-n-gbandobonou-toumodi-sakassou",
    "nom": "MIEDA Sakassou Soukpèbo N'gbandobonou Toumodi-sakassou",
    "ville": "Sakassou Soukpèbo N'gbandobonou Toumodi-sakassou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "KOUADIO KOUASSI JEAN PAUL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "totokro",
    "nom": "MIEDA Totokro",
    "ville": "Totokro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Bouaké",
    "pasteur": {
      "nom": "BROU YAO",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "KOUAME AHOU CATHERINE Epse BROU",
        "titre": "Pasteure titulaire"
      }
    ]
  },
  {
    "id": "bonon",
    "nom": "MIEDA Bonon",
    "ville": "Bonon",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "KOUAKOU KOUADIO JEAN LOUIS",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "bounafla",
    "nom": "MIEDA Bounafla",
    "ville": "Bounafla",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "MAH STEPHANE",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "daloa",
    "nom": "MIEDA Daloa",
    "ville": "Daloa",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "KRAMO KOFFI LEONCE",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "KOUADIO N'DRI BEATRICE",
        "titre": "Pasteur assistante"
      },
      {
        "nom": "ORE MARCEL",
        "titre": "Pasteur stagiaire"
      },
      {
        "nom": "KANGA N'GORAN MARCEL",
        "titre": "Pasteur assistant"
      },
      {
        "nom": "N'GUESSAN K. CESAR",
        "titre": "Pasteur stagiaire"
      }
    ]
  },
  {
    "id": "daloa-orly-plt",
    "nom": "MIEDA Daloa (Orly-plt)",
    "ville": "Daloa (Orly-plt)",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "KOUAME YAO BERNARD",
      "titre": "Pasteur assistant"
    },
    "equipe": [
      {
        "nom": "ORE GAUZE OLIVIER",
        "titre": "Pasteur assistant"
      }
    ]
  },
  {
    "id": "gonate",
    "nom": "MIEDA Gonaté",
    "ville": "Gonaté",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "N'GUESSAN K. NORBERT",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "issia-mabogue",
    "nom": "MIEDA Issia/Mabogué",
    "ville": "Issia/Mabogué",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "KOUAME SAINT JAURES",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "saioua-adamaikro-kouamekro-badekro",
    "nom": "MIEDA Saïoua Adamaïkro Kouamékro Badèkro",
    "ville": "Saïoua Adamaïkro Kouamékro Badèkro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "YAO KOFFI",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "tapeguia",
    "nom": "MIEDA Tapéguia",
    "ville": "Tapéguia",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "KONAN KOUAME NARCISSE",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "vavoua",
    "nom": "MIEDA Vavoua",
    "ville": "Vavoua",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "YAO KOUADIO PAUL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "zoukougbeu",
    "nom": "MIEDA Zoukougbeu",
    "ville": "Zoukougbeu",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Daloa",
    "pasteur": {
      "nom": "KOFFI YAO DANIEL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "agbossou",
    "nom": "MIEDA Agbossou",
    "ville": "Agbossou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "ALLOU KOUAKOU ANDERSON",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "agoua",
    "nom": "MIEDA Agoua",
    "ville": "Agoua",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "BROU EHOUMAN ROBERT",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "ananda",
    "nom": "MIEDA Ananda",
    "ville": "Ananda",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "KOUAO KOFFI FERDINAND YAME",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "ande",
    "nom": "MIEDA Andé",
    "ville": "Andé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "ETTIEN JACQUES ANOH",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "bocanda",
    "nom": "MIEDA Bocanda",
    "ville": "Bocanda",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "KONAN KOUAKOU VINCENT",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "bongouanou",
    "nom": "MIEDA Bongouanou",
    "ville": "Bongouanou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "KOUA KOFFI GERMAIN",
      "titre": "Pasteur assistant"
    },
    "equipe": [
      {
        "nom": "ASSUE KOUASSI JEAN ELISEE",
        "titre": "Evangéliste stagiaire"
      }
    ]
  },
  {
    "id": "daoukro",
    "nom": "MIEDA Daoukro",
    "ville": "Daoukro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "FREDY KOUADIO AMOS BOHOUE",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "dimbokro",
    "nom": "MIEDA Dimbokro",
    "ville": "Dimbokro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "KOUAME KOUADIO ANDERSON",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "kouassikouassikro",
    "nom": "MIEDA Kouassikouassikro",
    "ville": "Kouassikouassikro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "KOUADIO N'DRI JOSEPH",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "yobouessou",
    "nom": "MIEDA Yobouessou",
    "ville": "Yobouessou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Dimbokro",
    "pasteur": {
      "nom": "KONAN GNAMIEN RICHARD",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "dairo",
    "nom": "MIEDA Dairo",
    "ville": "Dairo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Divo",
    "pasteur": {
      "nom": "KOFFI KOUAME JEAN MARC LIONEL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "divo-millionnaire",
    "nom": "MIEDA Divo -- millionnaire",
    "ville": "Divo -- millionnaire",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Divo",
    "pasteur": {
      "nom": "ASSOMAN N'GBESSO NARCISSE",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "divo-vatican",
    "nom": "MIEDA Divo-vatican",
    "ville": "Divo-vatican",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Divo",
    "pasteur": {
      "nom": "COULIBALY MOUSTAPHA",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "grobiassoume",
    "nom": "MIEDA Grobiassoumé",
    "ville": "Grobiassoumé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Divo",
    "pasteur": {
      "nom": "KOFFI KOUAME PHILIPPE JACQUES",
      "titre": "Evangéliste stagiaire"
    }
  },
  {
    "id": "kouamekro-2",
    "nom": "MIEDA Kouamékro",
    "ville": "Kouamékro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Divo",
    "pasteur": {
      "nom": "BROU YAO BENOIT",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "AMADJA AUGUSTIN",
        "titre": "Pasteur stagiaire"
      }
    ]
  },
  {
    "id": "lakota",
    "nom": "MIEDA Lakota",
    "ville": "Lakota",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Divo",
    "pasteur": {
      "nom": "KOFFI KOUAME AUGUSTIN",
      "titre": "Evangéliste titulaire"
    }
  },
  {
    "id": "ogoudou",
    "nom": "MIEDA Ogoudou",
    "ville": "Ogoudou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Divo",
    "pasteur": {
      "nom": "ZEGO GENEVIEVE EPSE DAGO",
      "titre": "Pasteur assistante"
    }
  },
  {
    "id": "bayota",
    "nom": "MIEDA Bayota",
    "ville": "Bayota",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "COCOU YAO OLIVIER",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "dignago",
    "nom": "MIEDA Dignago",
    "ville": "Dignago",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "KOUAME KOUASSI ALEXIS",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "gagnoa",
    "nom": "MIEDA Gagnoa",
    "ville": "Gagnoa",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "SARAKA MEDARD",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "KOUAKOU KOUASSI",
        "titre": "Pasteur titulaire"
      }
    ]
  },
  {
    "id": "galebre",
    "nom": "MIEDA Galébré",
    "ville": "Galébré",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "TANOH KOUAME NOEL",
      "titre": "Evangéliste titulaire"
    }
  },
  {
    "id": "gopa",
    "nom": "MIEDA Gopa",
    "ville": "Gopa",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "AMANI KOUASSI CHRISTIAN",
      "titre": "Pasteur s tagiaire"
    }
  },
  {
    "id": "guiberoua",
    "nom": "MIEDA Guibéroua",
    "ville": "Guibéroua",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "KOUADIO YAO MARIUS",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "nagadoukou",
    "nom": "MIEDA Nagadoukou",
    "ville": "Nagadoukou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "BALIE YVES DAZLAURE",
      "titre": "Pasteur assistant"
    },
    "equipe": [
      {
        "nom": "KOUASSI KOUADIO MARCEL",
        "titre": "Evangéliste titulaire"
      }
    ]
  },
  {
    "id": "ouragahio",
    "nom": "MIEDA Ouragahio",
    "ville": "Ouragahio",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "BROU KOUADIO CONSTANTIN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "sanepa",
    "nom": "MIEDA Sanépa",
    "ville": "Sanépa",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "GNEZE THOMAS",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "sinfra",
    "nom": "MIEDA Sinfra",
    "ville": "Sinfra",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "N'DRI KOUADIO JEAN NOËL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "yopohue",
    "nom": "MIEDA Yopohué",
    "ville": "Yopohué",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "KOUASSI KOFFI DESIRE",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "ziplignan",
    "nom": "MIEDA Ziplignan",
    "ville": "Ziplignan",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Gagnoa",
    "pasteur": {
      "nom": "KOFFI KOUAKOU VICTOR",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "ferkessedougou",
    "nom": "MIEDA Ferkéssédougou",
    "ville": "Ferkéssédougou",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Korhogo",
    "pasteur": {
      "nom": "AMANI KOUASSI MARIUS",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "korhogo",
    "nom": "MIEDA Korhogo",
    "ville": "Korhogo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Korhogo",
    "pasteur": {
      "nom": "KOUAME KOUAME ELISE",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "KOUAKOU PECARRERE ARNAUD",
        "titre": "Pasteur titulaire"
      },
      {
        "nom": "TCHAFFA OBAFENI ISAAC",
        "titre": "Pasteur assistant"
      }
    ]
  },
  {
    "id": "napie",
    "nom": "MIEDA Napié",
    "ville": "Napié",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Korhogo",
    "pasteur": {
      "nom": "AMANI KOFFI LUCIEN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "bangolo",
    "nom": "MIEDA Bangolo",
    "ville": "Bangolo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Man",
    "pasteur": {
      "nom": "KLA PASCAL",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "biankouma",
    "nom": "MIEDA Biankouma",
    "ville": "Biankouma",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Man",
    "pasteur": {
      "nom": "KOFFI EHOUSSOU FREDY",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "danane",
    "nom": "MIEDA Danané",
    "ville": "Danané",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Man",
    "pasteur": {
      "nom": "KOFFI KOUAKOU JACQUES",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "duekoue",
    "nom": "MIEDA Duékoué",
    "ville": "Duékoué",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Man",
    "pasteur": {
      "nom": "KOUADIO KOUAKOU OLIVIER",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "guezon",
    "nom": "MIEDA Guezon",
    "ville": "Guezon",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Man",
    "pasteur": {
      "nom": "GBONGUE FRANCIS",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "guiglo",
    "nom": "MIEDA Guiglo",
    "ville": "Guiglo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Man",
    "pasteur": {
      "nom": "KOUASSI KOUAME NORBERT",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "man",
    "nom": "MIEDA Man",
    "ville": "Man",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Man",
    "pasteur": {
      "nom": "KONAN KONAN MARCEL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "mangoui",
    "nom": "MIEDA Mangoui",
    "ville": "Mangoui",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Man",
    "pasteur": {
      "nom": "DION DELI MICHEL",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "mantongouine",
    "nom": "MIEDA Mantongouiné",
    "ville": "Mantongouiné",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Man",
    "pasteur": {
      "nom": "DION INNOCENT",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "diegonefla",
    "nom": "MIEDA Diégonéfla",
    "ville": "Diégonéfla",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Oumé",
    "pasteur": {
      "nom": "KOFFI KOUASSI JULES",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "doukouya",
    "nom": "MIEDA Doukouya",
    "ville": "Doukouya",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Oumé",
    "pasteur": {
      "nom": "KOUASSI KOUASSI SYLVAIN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "guepahouo",
    "nom": "MIEDA Guépahouo",
    "ville": "Guépahouo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Oumé",
    "pasteur": {
      "nom": "LOGNON OUERE STEPHANE",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "hire",
    "nom": "MIEDA Hiré",
    "ville": "Hiré",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Oumé",
    "pasteur": {
      "nom": "KONAN N'GORAN SIDOINE",
      "titre": "Pasteur assistant"
    },
    "equipe": [
      {
        "nom": "KOUADIO KONAN JEREMIE",
        "titre": "Pasteur assistant"
      },
      {
        "nom": "OUA JOSSELIN",
        "titre": "Pasteur assistant"
      },
      {
        "nom": "HOUPHOUET AMOIN ODILE",
        "titre": "Pasteur assistante"
      }
    ]
  },
  {
    "id": "hire-beh-n-guesskro",
    "nom": "MIEDA Hiré Bèh-n'guesskro",
    "ville": "Hiré Bèh-n'guesskro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Oumé",
    "pasteur": {
      "nom": "KOUASSI N'GORAN THEODORE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "kocumbo-simonkro-kouamefla",
    "nom": "MIEDA Kocumbo/ Simonkro / Kouaméfla",
    "ville": "Kocumbo/ Simonkro / Kouaméfla",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Oumé",
    "pasteur": {
      "nom": "OUATTARA N'CLO PIERRE",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "oume",
    "nom": "MIEDA Oumé",
    "ville": "Oumé",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Oumé",
    "pasteur": {
      "nom": "KOUAME KONAN HUBERT",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "scierie-jacob",
    "nom": "MIEDA Scierie Jacob",
    "ville": "Scierie Jacob",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "Oumé",
    "pasteur": {
      "nom": "KOUADIO YAO MARCELIN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "adjamenee",
    "nom": "MIEDA Adjamenée",
    "ville": "Adjamenée",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "OUSSOU KOUASSI PRIVAT",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "buyo",
    "nom": "MIEDA Buyo",
    "ville": "Buyo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "YOBOUET KOUAKOU MESMAIRE",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "KONAN KOUAME LOUIS",
        "titre": "Pasteur stagiaire"
      }
    ]
  },
  {
    "id": "gabiadji-houssoukro",
    "nom": "MIEDA Gabiadji Houssoukro",
    "ville": "Gabiadji Houssoukro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "KOUAME HOUMIEN PHILIPPE DENOS",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "gnyti-caillou-eaunoire",
    "nom": "MIEDA Gnyti-caillou Eaunoire",
    "ville": "Gnyti-caillou Eaunoire",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "N'DRI YAO SAINT-PAUL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "meagui",
    "nom": "MIEDA Méagui",
    "ville": "Méagui",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "KOUAME KOUAME ELIE GAUTHIER",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "robert-porte",
    "nom": "MIEDA Robert -porte",
    "ville": "Robert -porte",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "KOUASSI KONAN JULIEN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "san-pedro",
    "nom": "MIEDA San Pedro",
    "ville": "San Pedro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "KOUAKOU BROU OSWALD",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "sanpedro",
    "nom": "MIEDA Sanpédro",
    "ville": "Sanpédro",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "KOUAKOU MAYALLY ARGAN DE H.",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "soubre",
    "nom": "MIEDA Soubré",
    "ville": "Soubré",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "KOUAME KOUAME ELIE GAUTHIER",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "touadji",
    "nom": "MIEDA Touadji",
    "ville": "Touadji",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "KOFFI KONAN JULIEN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "touih",
    "nom": "MIEDA Touih",
    "ville": "Touih",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "DAGNINI DOUKOURE AXEL-DOMORAUD",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "yabayo",
    "nom": "MIEDA Yabayo",
    "ville": "Yabayo",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "KOFFI KOUAKOU GHISLAIN",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "zergbeu",
    "nom": "MIEDA Zergbeu",
    "ville": "Zergbeu",
    "pays": "Côte d'Ivoire",
    "drapeau": "🇨🇮",
    "continent": "Afrique",
    "region": "San Pedro",
    "pasteur": {
      "nom": "EHOUNOU OI EHOUNOU LUCIEN",
      "titre": "Pasteur titulaire"
    },
    "equipe": [
      {
        "nom": "GUEDE MARTIAL",
        "titre": "Pasteur stagiaire"
      }
    ]
  },
  {
    "id": "liberia-monrovia",
    "nom": "MIEDA Liberia — Monrovia",
    "ville": "Monrovia",
    "pays": "Liberia",
    "drapeau": "🇱🇷",
    "continent": "Afrique",
    "pasteur": {
      "nom": "AMONKON AGUIE FRANCK B.",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "rdc-goma",
    "nom": "MIEDA RD Congo — Goma",
    "ville": "Goma",
    "pays": "RD Congo",
    "drapeau": "🇨🇩",
    "continent": "Afrique",
    "pasteur": {
      "nom": "KOUAKOU KOUAME MARCELIN",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "guinee-kindia",
    "nom": "MIEDA Guinée — Kindia",
    "ville": "Kindia",
    "pays": "Guinée",
    "drapeau": "🇬🇳",
    "continent": "Afrique",
    "pasteur": {
      "nom": "N'GOTTA KOUAKOU SERELL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "Diaspora",
    "nom": "MIEDA Diaspora",
    "ville": "États-Unis",
    "pays": "États-Unis",
    "drapeau": "🇺🇸",
    "continent": "Amérique",
    "pasteur": {
      "nom": "DJEHA N'DRI ASER",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "france",
    "nom": "MIEDA France — Fontenay-sous-Bois",
    "ville": "Fontenay-sous-Bois",
    "pays": "France",
    "drapeau": "🇫🇷",
    "continent": "Europe",
    "adresse": "136 Rue Descartes, 94120 Fontenay-sous-Bois, France",
    "pasteur": {
      "nom": "YOBOUET KOUADIO PATRICK",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "allangoua-n-gbessou",
    "nom": "MIEDA Allangoua N’gbessou",
    "ville": "Allangoua N’gbessou",
    "region": "Yamoussoukro Centre",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "Mme DIALLO Née ALINGRA N'DRI ANGELE",
      "titre": "Evangéliste assistante"
    }
  },
  {
    "id": "ouphoue-djekro",
    "nom": "MIEDA Ouphoué-Djékro",
    "ville": "Ouphoué-Djékro",
    "region": "Yamoussoukro Centre",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "KONAN AYA JEANNE",
      "titre": "Evangéliste assistante"
    }
  },
  {
    "id": "ndoukahakro",
    "nom": "MIEDA N’doukahakro",
    "ville": "N’doukahakro",
    "region": "Yamoussoukro Sud",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "DJAGBO FRANCK OLIVIER",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "gagnoa-2",
    "nom": "MIEDA Gagnoa 2",
    "ville": "Gagnoa 2",
    "region": "Gagnoa",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "KOFFI KOUAME MARCELIN",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "guessiho",
    "nom": "MIEDA Guessiho",
    "ville": "Guessiho",
    "region": "Gagnoa",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "KANE GNAN BRUNO",
      "titre": "Evangéliste assistant"
    }
  },
  {
    "id": "ahondo",
    "nom": "MIEDA Ahondo",
    "ville": "Ahondo",
    "region": "Agnéby-Tiassa",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "KONAN N'GUESSAN HORTENSE",
      "titre": "Pasteure stagiaire"
    }
  },
  {
    "id": "assouakro",
    "nom": "MIEDA Assouakro",
    "ville": "Assouakro",
    "region": "Bouaké",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "YAO ELVIS MOÏ",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "sassandra",
    "nom": "MIEDA Sassandra",
    "ville": "Sassandra",
    "region": "San Pedro",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "KOFFI KOUAKOU IVES",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "abengourou-residentiel",
    "nom": "MIEDA Abengourou résidentiel",
    "ville": "Abengourou résidentiel",
    "region": "Abengourou",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "LOUKOU TANOH EZECHIEL",
      "titre": "Pasteur titulaire"
    }
  },
  {
    "id": "lotenzia-2",
    "nom": "MIEDA Lotenzia 2",
    "ville": "Lotenzia 2",
    "region": "Bouaflé",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "KOUADIO KOUAKOU JEAN CLAUDE",
      "titre": "Pasteur stagiaire"
    }
  },
  {
    "id": "bingerville-nouvelle-gare",
    "nom": "MIEDA Bingerville nouvelle gare",
    "ville": "Bingerville nouvelle gare",
    "region": "Abidjan Nord",
    "pays": "Côte d'Ivoire",
    "continent": "Afrique",
    "drapeau": "🇨🇮",
    "pasteur": {
      "nom": "DIGBE KRAGBE JACQUEMIN",
      "titre": "Pasteur assistant"
    }
  },
  {
    "id": "togo-lome",
    "nom": "MIEDA Togo — Lomé",
    "ville": "Lomé",
    "pays": "Togo",
    "continent": "Afrique",
    "drapeau": "🇹🇬",
    "pasteur": {
      "nom": "DJE KONAN BERTIN",
      "titre": "Pasteur titulaire"
    }
  }
];
