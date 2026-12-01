// TFT Set 19 comps from https://tftacademy.com/tierlist/comps/set19
// Patch label on site: 18.7. Retrieved 2026-12-01.
const compositions = [
  // S tier
  {
    "id": "1",
    "name": "CLASSICAL JAZZ JHIN",
    "units": [
      "lucian",
      "nasus",
      "galio",
      "ksante",
      "mel",
      "jhin",
      "thresh",
      "vladimir"
    ]
  },
  {
    "id": "2",
    "name": "EDM ZERI VI JAZZ",
    "units": [
      "jax",
      "bard",
      "galio",
      "leona",
      "vi",
      "drmundo",
      "nunuwillump",
      "zeri",
      "smeech"
    ]
  },
  {
    "id": "3",
    "name": "JAZZ JINX YUUMI MEL",
    "units": [
      "annie",
      "mel",
      "braum",
      "galio",
      "yuumi",
      "jinx",
      "lucian",
      "shyvana",
      "smeech"
    ]
  },
  // A tier
  {
    "id": "4",
    "name": "LOCKE AURORA",
    "units": [
      "bard",
      "galio",
      "swain",
      "mel",
      "alistar",
      "aurora",
      "locke",
      "pyke"
    ]
  },
  {
    "id": "5",
    "name": "HYPERPOP ZIGGS REROLL",
    "units": [
      "kobuko",
      "ziggs",
      "tristana",
      "seraphine",
      "teemo",
      "lulu",
      "swain"
    ]
  },
  {
    "id": "6",
    "name": "K/DA REROLL",
    "units": [
      "lillia",
      "neeko",
      "seraphine",
      "gragas",
      "ekko",
      "evelynn",
      "kaisa",
      "leona"
    ]
  },
  {
    "id": "7",
    "name": "CHOREOGRAPHER JAZZ AHRI",
    "units": [
      "galio",
      "ksante",
      "swain",
      "viego",
      "garen",
      "ahri",
      "leona",
      "mel",
      "smeech"
    ]
  },
  {
    "id": "8",
    "name": "AMUMU BARD REROLL",
    "units": [
      "jax",
      "galio",
      "ksante",
      "swain",
      "amumu",
      "bard",
      "mel",
      "zeri",
      "rell"
    ]
  },
  {
    "id": "9",
    "name": "SLAYER VIEGO BRIAR REROLL",
    "units": [
      "kayn",
      "camille",
      "amumu",
      "briar",
      "viego",
      "yasuo",
      "yone",
      "garen",
      "rakan",
      "nidalee"
    ]
  },
  {
    "id": "10",
    "name": "BEACH POP ILLBEATS ENCORE GRAVES",
    "units": [
      "taric",
      "zoe",
      "illaoi",
      "renekton",
      "graves",
      "yuumi",
      "zac",
      "pyke",
      "taliyah"
    ]
  },
  {
    "id": "11",
    "name": "TRICKSHOT JUGGERNAUT VAYNE",
    "units": [
      "gnar",
      "olaf",
      "braum",
      "draven",
      "yorick",
      "vayne",
      "zac",
      "pyke",
      "twistedfate"
    ]
  },
  // B tier
  {
    "id": "12",
    "name": "BODYGUARD RENATA GLASC REROLL",
    "units": [
      "lillia",
      "jax",
      "nasus",
      "renataglasc",
      "ksante",
      "tibbers",
      "garen",
      "leona"
    ]
  },
  {
    "id": "13",
    "name": "TRICKSHOT DRAVEN VIEGO REROLL",
    "units": [
      "gnar",
      "kaisa",
      "braum",
      "draven",
      "viego",
      "yone",
      "yorick",
      "twistedfate"
    ]
  },
  {
    "id": "14",
    "name": "PRODIGY MALZAHAR REROLL",
    "units": [
      "neeko",
      "lux",
      "braum",
      "ekko",
      "amumu",
      "malzahar",
      "alune",
      "drmundo",
      "yuumi"
    ]
  },
  {
    "id": "15",
    "name": "PENTAKILL KAYLE YORICK MORDEKAISER",
    "units": [
      "olaf",
      "karthus",
      "swain",
      "viego",
      "locke",
      "kayle",
      "yorick",
      "mordekaiser"
    ]
  },
  {
    "id": "16",
    "name": "IONIC SPARK JINX GWEN",
    "units": [
      "elise",
      "annie",
      "tibbers",
      "aurora",
      "leona",
      "jinx",
      "shyvana",
      "missfortune",
      "gwen"
    ]
  },
  {
    "id": "17",
    "name": "JUGGERNAUT YUUMI",
    "units": [
      "taric",
      "annie",
      "braum",
      "ekko",
      "yorick",
      "yuumi",
      "zac",
      "taliyah"
    ]
  },
  {
    "id": "18",
    "name": "K/DA KAI'SA REROLL",
    "units": [
      "lillia",
      "neeko",
      "samira",
      "evelynn",
      "kaisa",
      "leona",
      "AkaliKDA",
      "gragas",
      "ekko"
    ]
  },
  {
    "id": "19",
    "name": "ENCORE EZREAL REROLL",
    "units": [
      "sett",
      "ezreal",
      "lucian",
      "nasus",
      "galio",
      "ksante",
      "jhin",
      "yuumi",
      "rell",
      "missfortune"
    ]
  },
  // C tier
  {
    "id": "20",
    "name": "JUGGERNAUT KARTHUS REROLL",
    "units": [
      "seraphine",
      "karthus",
      "annie",
      "taric",
      "braum",
      "zac",
      "yorick",
      "olaf"
    ]
  },
  {
    "id": "21",
    "name": "TRUE DAMAGE QIYANA SAMIRA REROLL",
    "units": [
      "braum",
      "ekko",
      "qiyana",
      "nasus",
      "samira",
      "draven",
      "kennen"
    ]
  },
  {
    "id": "22",
    "name": "SLAYER KAYN KATARINA REROLL",
    "units": [
      "elise",
      "katarina",
      "kayn",
      "sett",
      "camille",
      "nasus",
      "briar",
      "ksante"
    ]
  },
  {
    "id": "23",
    "name": "TRUE DAMAGE AKALI YASUO",
    "units": [
      "kennen",
      "qiyana",
      "ekko",
      "yone",
      "yasuo",
      "yorick",
      "Akali_TrueDamage",
      "pyke"
    ]
  },
  {
    "id": "24",
    "name": "HEARTSTEEL TRUE DAMAGE SENNA REROLL",
    "units": [
      "kennen",
      "sett",
      "ezreal",
      "lucian",
      "galio",
      "ksante",
      "senna",
      "Akali_TrueDamage"
    ]
  },
  {
    "id": "25",
    "name": "HEARTSTEEL APHELIOS ALUNE",
    "units": [
      "kayn",
      "sett",
      "ezreal",
      "ksante",
      "leona",
      "yone",
      "alune",
      "aphelios"
    ]
  },
  {
    "id": "26",
    "name": "SWIFTSTRIKER ASHE REROLL",
    "units": [
      "jax",
      "ashe",
      "renekton",
      "bard",
      "galio",
      "ksante",
      "zac",
      "vi"
    ]
  },
  // X tier (situational)
  {
    "id": "27",
    "name": "LIFEGUARD ON DUTY RENEKTON REROLL",
    "units": [
      "ashe",
      "renekton",
      "zac",
      "ksante",
      "bard",
      "jax",
      "vi",
      "galio"
    ]
  },
  {
    "id": "28",
    "name": "HE'S ELECTRIC KENNEN REROLL",
    "units": [
      "lillia",
      "kennen",
      "jax",
      "nasus",
      "ksante",
      "leona",
      "Akali_TrueDamage",
      "ekko"
    ]
  },
  {
    "id": "29",
    "name": "GU FENG XAYAH WUKONG LEE SIN JANNA",
    "units": [
      "ksante",
      "alune",
      "leona",
      "wukong",
      "xayah",
      "drmundo",
      "missfortune",
      "janna",
      "leesin"
    ]
  },
  {
    "id": "30",
    "name": "AXE CRESCENDO OLAF REROLL",
    "units": [
      "olaf",
      "taric",
      "annie",
      "braum",
      "karthus",
      "yorick",
      "zac"
    ]
  },
  {
    "id": "31",
    "name": "BITE MARKS ELISE REROLL",
    "units": [
      "elise",
      "annie",
      "swain",
      "tibbers",
      "aurora",
      "jinx",
      "shyvana",
      "gwen"
    ]
  },
  {
    "id": "32",
    "name": "PUNCH LINE SETT REROLL",
    "units": [
      "kayn",
      "sett",
      "ezreal",
      "ksante",
      "alune",
      "yone",
      "leona",
      "aphelios"
    ]
  },
  {
    "id": "33",
    "name": "DANCIN' N' PRANCIN' LILLIA REROLL",
    "units": [
      "lillia",
      "neeko",
      "gragas",
      "ekko",
      "evelynn",
      "seraphine",
      "leona",
      "ahri"
    ]
  },
  {
    "id": "34",
    "name": "TIBBERS, I CAN'T SEE THE STAGE ANNIE",
    "units": [
      "tibbers",
      "gwen",
      "ksante",
      "elise",
      "shyvana",
      "lux",
      "annie",
      "aurora",
      "swain"
    ]
  },{
    "id": "35",
    "name": "TIBBERS, I CAN'T SEE THE STAGE ANNIE",
    "units": [
      "nasus",
      "bard",
      "galio",
      "ksante",
      "swain",
      "zeri",
      "rell",
      "vladimir",
      "smeech"
    ]
  },
  {
    "id": "36",
    "name": "TIBBERS, I CAN'T SEE THE STAGE ANNIE",
    "units": [
      "lillia",
      "neeko",
      "gragas",
      "evelynn",
      "kaisa",
      "ahri",
      "leona",
      "AkaliKDA",
      "nidalee"
    ]
  },

];

export default compositions