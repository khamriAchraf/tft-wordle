const units = [
  {
    "id": "elise",
    "name": "Elise",
    "cost": 1,
    "traits": [
      "ionicspark",
      "frontman"
    ]
  },
  {
    "id": "gnar",
    "name": "Gnar",
    "cost": 1,
    "traits": [
      "pentakill",
      "trickshot"
    ]
  },
  {
    "id": "katarina",
    "name": "Katarina",
    "cost": 1,
    "traits": [
      "classical",
      "slayer"
    ]
  },
  {
    "id": "kayn",
    "name": "Kayn",
    "cost": 1,
    "traits": [
      "heartsteel",
      "slayer"
    ]
  },
  {
    "id": "kennen",
    "name": "Kennen",
    "cost": 1,
    "traits": [
      "truedamage",
      "bodyguard"
    ]
  },
  {
    "id": "kobuko",
    "name": "Kobuko",
    "cost": 1,
    "traits": [
      "hyperpop",
      "frontman"
    ]
  },
  {
    "id": "lillia",
    "name": "Lillia",
    "cost": 1,
    "traits": [
      "kda",
      "bodyguard"
    ]
  },
  {
    "id": "neeko",
    "name": "Neeko",
    "cost": 1,
    "traits": [
      "kda",
      "encore",
      "prodigy"
    ]
  },
  {
    "id": "olaf",
    "name": "Olaf",
    "cost": 1,
    "traits": [
      "pentakill",
      "rock",
      "juggernaut"
    ]
  },
  {
    "id": "sett",
    "name": "Sett",
    "cost": 1,
    "traits": [
      "heartsteel",
      "frontman",
      "collab"
    ]
  },
  {
    "id": "taric",
    "name": "Taric",
    "cost": 1,
    "traits": [
      "beachpop",
      "juggernaut"
    ]
  },
  {
    "id": "varus",
    "name": "Varus",
    "cost": 1,
    "traits": [
      "rock",
      "encore"
    ]
  },
  {
    "id": "yunara",
    "name": "Yunara",
    "cost": 1,
    "traits": [
      "ionicspark",
      "swiftstriker"
    ]
  },
  {
    "id": "ziggs",
    "name": "Ziggs",
    "cost": 1,
    "traits": [
      "hyperpop",
      "arcanist",
      "swiftstriker"
    ]
  },
  {
    "id": "zoe",
    "name": "Zoe",
    "cost": 1,
    "traits": [
      "beachpop",
      "arcanist"
    ]
  },
  {
    "id": "annie",
    "name": "Annie",
    "cost": 2,
    "traits": [
      "ionicspark",
      "arcanist",
      "juggernaut"
    ]
  },
  {
    "id": "ashe",
    "name": "Ashe",
    "cost": 2,
    "traits": [
      "beachpop",
      "swiftstriker"
    ]
  },
  {
    "id": "camille",
    "name": "Camille",
    "cost": 2,
    "traits": [
      "rock",
      "slayer"
    ]
  },
  {
    "id": "ezreal",
    "name": "Ezreal",
    "cost": 2,
    "traits": [
      "heartsteel",
      "encore"
    ]
  },
  {
    "id": "gragas",
    "name": "Gragas",
    "cost": 2,
    "traits": [
      "kda",
      "juggernaut",
      "collab"
    ]
  },
  {
    "id": "illaoi",
    "name": "Illaoi",
    "cost": 2,
    "traits": [
      "illbeats",
      "frontman"
    ]
  },
  {
    "id": "jax",
    "name": "Jax",
    "cost": 2,
    "traits": [
      "edm",
      "bodyguard",
      "swiftstriker"
    ]
  },
  {
    "id": "karthus",
    "name": "Karthus",
    "cost": 2,
    "traits": [
      "pentakill",
      "arcanist",
      "collab"
    ]
  },
  {
    "id": "lucian",
    "name": "Lucian",
    "cost": 2,
    "traits": [
      "jazz",
      "hitmaker",
      "encore"
    ]
  },
  {
    "id": "lulu",
    "name": "Lulu",
    "cost": 2,
    "traits": [
      "hyperpop",
      "choreographer"
    ]
  },
  {
    "id": "lux",
    "name": "Lux",
    "cost": 2,
    "traits": [
      "ionicspark",
      "prodigy"
    ]
  },
  {
    "id": "nasus",
    "name": "Nasus",
    "cost": 2,
    "traits": [
      "classical",
      "bodyguard"
    ]
  },
  {
    "id": "qiyana",
    "name": "Qiyana",
    "cost": 2,
    "traits": [
      "truedamage",
      "renegade"
    ]
  },
  {
    "id": "renataglasc",
    "name": "Renata Glasc",
    "cost": 2,
    "traits": [
      "classical",
      "choreographer"
    ]
  },
  {
    "id": "renekton",
    "name": "Renekton",
    "cost": 2,
    "traits": [
      "beachpop",
      "frontman"
    ]
  },
  {
    "id": "samira",
    "name": "Samira",
    "cost": 2,
    "traits": [
      "classical",
      "renegade",
      "trickshot"
    ]
  },
  {
    "id": "seraphine",
    "name": "Seraphine",
    "cost": 2,
    "traits": [
      "indie"
    ]
  },
  {
    "id": "tristana",
    "name": "Tristana",
    "cost": 2,
    "traits": [
      "hyperpop",
      "hitmaker"
    ]
  },
  {
    "id": "amumu",
    "name": "Amumu",
    "cost": 3,
    "traits": [
      "emo"
    ]
  },
  {
    "id": "bard",
    "name": "Bard",
    "cost": 3,
    "traits": [
      "jazz",
      "swiftstriker"
    ]
  },
  {
    "id": "braum",
    "name": "Braum",
    "cost": 3,
    "traits": [
      "illbeats",
      "juggernaut"
    ]
  },
  {
    "id": "briar",
    "name": "Briar",
    "cost": 3,
    "traits": [
      "ionicspark",
      "slayer",
      "collab"
    ]
  },
  {
    "id": "draven",
    "name": "Draven",
    "cost": 3,
    "traits": [
      "illbeats",
      "trickshot"
    ]
  },
  {
    "id": "ekko",
    "name": "Ekko",
    "cost": 3,
    "traits": [
      "truedamage",
      "juggernaut",
      "prodigy"
    ]
  },
  {
    "id": "evelynn",
    "name": "Evelynn",
    "cost": 3,
    "traits": [
      "kda",
      "renegade"
    ]
  },
  {
    "id": "galio",
    "name": "Galio",
    "cost": 3,
    "traits": [
      "jazz",
      "frontman"
    ]
  },
  {
    "id": "ksante",
    "name": "K'Sante",
    "cost": 3,
    "traits": [
      "heartsteel",
      "bodyguard"
    ]
  },
  {
    "id": "kaisa",
    "name": "Kai'Sa",
    "cost": 3,
    "traits": [
      "kda",
      "trickshot"
    ]
  },
  {
    "id": "malzahar",
    "name": "Malzahar",
    "cost": 3,
    "traits": [
      "composer",
      "prodigy"
    ]
  },
  {
    "id": "senna",
    "name": "Senna",
    "cost": 3,
    "traits": [
      "truedamage",
      "hitmaker"
    ]
  },
  {
    "id": "swain",
    "name": "Swain",
    "cost": 3,
    "traits": [
      "rock",
      "arcanist",
      "frontman"
    ]
  },
  {
    "id": "syndra",
    "name": "Syndra",
    "cost": 3,
    "traits": [
      "beachpop",
      "choreographer"
    ]
  },
  {
    "id": "tibbers",
    "name": "Tibbers",
    "cost": 3,
    "traits": [
      "ionicspark",
      "bodyguard"
    ]
  },
  {
    "id": "viego",
    "name": "Viego",
    "cost": 3,
    "traits": [
      "pentakill",
      "choreographer",
      "slayer"
    ]
  },
  {
    "id": "ahri",
    "name": "Ahri",
    "cost": 4,
    "traits": [
      "kda",
      "choreographer"
    ]
  },
  {
    "id": "alistar",
    "name": "Alistar",
    "cost": 4,
    "traits": [
      "country"
    ]
  },
  {
    "id": "alune",
    "name": "Alune",
    "cost": 4,
    "traits": [
      "heartsteel",
      "manager",
      "prodigy"
    ]
  },
  {
    "id": "aurora",
    "name": "Aurora",
    "cost": 4,
    "traits": [
      "ionicspark",
      "renegade"
    ]
  },
  {
    "id": "garen",
    "name": "Garen",
    "cost": 4,
    "traits": [
      "synthwave",
      "choreographer"
    ]
  },
  {
    "id": "graves",
    "name": "Graves",
    "cost": 4,
    "traits": [
      "beachpop",
      "renegade"
    ]
  },
  {
    "id": "jhin",
    "name": "Jhin",
    "cost": 4,
    "traits": [
      "classical",
      "encore"
    ]
  },
  {
    "id": "jinx",
    "name": "Jinx",
    "cost": 4,
    "traits": [
      "ionicspark",
      "hitmaker"
    ]
  },
  {
    "id": "kayle",
    "name": "Kayle",
    "cost": 4,
    "traits": [
      "pentakill",
      "swiftstriker"
    ]
  },
  {
    "id": "leona",
    "name": "Leona",
    "cost": 4,
    "traits": [
      "kda",
      "bodyguard",
      "manager"
    ]
  },
  {
    "id": "locke",
    "name": "Locke",
    "cost": 4,
    "traits": [
      "rock",
      "swiftstriker"
    ]
  },
  {
    "id": "mel",
    "name": "Mel",
    "cost": 4,
    "traits": [
      "rb",
      "arcanist"
    ]
  },
  {
    "id": "shyvana",
    "name": "Shyvana",
    "cost": 4,
    "traits": [
      "ionicspark",
      "frontman"
    ]
  },
  {
    "id": "thresh",
    "name": "Thresh",
    "cost": 4,
    "traits": [
      "classical",
      "frontman"
    ]
  },
  {
    "id": "vayne",
    "name": "Vayne",
    "cost": 4,
    "traits": [
      "rock",
      "trickshot"
    ]
  },
  {
    "id": "wukong",
    "name": "Wukong",
    "cost": 4,
    "traits": [
      "gufeng"
    ]
  },
  {
    "id": "xayah",
    "name": "Xayah",
    "cost": 4,
    "traits": [
      "gufeng",
      "hitmaker"
    ]
  },
  {
    "id": "yasuo",
    "name": "Yasuo",
    "cost": 4,
    "traits": [
      "truedamage",
      "slayer"
    ]
  },
  {
    "id": "yone",
    "name": "Yone",
    "cost": 4,
    "traits": [
      "heartsteel",
      "slayer"
    ]
  },
  {
    "id": "yorick",
    "name": "Yorick",
    "cost": 4,
    "traits": [
      "pentakill",
      "juggernaut"
    ]
  },
  {
    "id": "yuumi",
    "name": "Yuumi",
    "cost": 4,
    "traits": [
      "illbeats",
      "encore",
      "collab"
    ]
  },
  {
    "id": "zac",
    "name": "Zac",
    "cost": 4,
    "traits": [
      "beachpop",
      "juggernaut"
    ]
  },
  {
    "id": "Akali_TrueDamage",
    "name": "Akali",
    "cost": 5,
    "traits": [
      "truedamage",
      "freestyle"
    ]
  },
    {
    "id": "AkaliKDA",
    "name": "Akali",
    "cost": 5,
    "traits": [
      "kda",
    ]
  },
  {
    "id": "aphelios",
    "name": "Aphelios",
    "cost": 5,
    "traits": [
      "heartsteel"
    ]
  },
  {
    "id": "drmundo",
    "name": "Dr. Mundo",
    "cost": 5,
    "traits": [
      "recordmogul",
      "manager"
    ]
  },
  {
    "id": "gwen",
    "name": "Gwen",
    "cost": 5,
    "traits": [
      "ionicspark",
      "melodicheart"
    ]
  },
  {
    "id": "janna",
    "name": "Janna",
    "cost": 5,
    "traits": [
      "gufeng",
      "windblessed",
      "prodigy"
    ]
  },
  {
    "id": "leesin",
    "name": "Lee Sin",
    "cost": 5,
    "traits": [
      "gufeng"
    ]
  },
  {
    "id": "missfortune",
    "name": "Miss Fortune",
    "cost": 5,
    "traits": [
      "8bit",
      "hitmaker"
    ]
  },
  {
    "id": "mordekaiser",
    "name": "Mordekaiser",
    "cost": 5,
    "traits": [
      "pentakill"
    ]
  },
  {
    "id": "nidalee",
    "name": "Nidalee",
    "cost": 5,
    "traits": [
      "mariachi",
      "choreographer"
    ]
  },
  {
    "id": "nunuwillump",
    "name": "Nunu & Willump",
    "cost": 5,
    "traits": [
      "disco",
      "frontman"
    ]
  },
  {
    "id": "pyke",
    "name": "Pyke",
    "cost": 5,
    "traits": [
      "rock",
      "renegade"
    ]
  },
  {
    "id": "rell",
    "name": "Rell",
    "cost": 5,
    "traits": [
      "rb",
      "beatmaster"
    ]
  },
  {
    "id": "taliyah",
    "name": "Taliyah",
    "cost": 5,
    "traits": [
      "beachpop",
      "encore"
    ]
  },
  {
    "id": "teemo",
    "name": "Teemo",
    "cost": 5,
    "traits": [
      "hyperpop",
      "hypeman"
    ]
  },
  {
    "id": "twistedfate",
    "name": "Twisted Fate",
    "cost": 5,
    "traits": [
      "tango",
      "trickshot"
    ]
  },
  {
    "id": "vi",
    "name": "Vi",
    "cost": 5,
    "traits": [
      "edm",
      "juggernaut"
    ]
  },
  {
    "id": "vladimir",
    "name": "Vladimir",
    "cost": 5,
    "traits": [
      "classical",
      "arcanist"
    ]
  },
  {
    "id": "zeri",
    "name": "Zeri",
    "cost": 5,
    "traits": [
      "goth",
      "swiftstriker"
    ]
  },
  {
    "id": "baronnashor",
    "name": "Baron Nashor",
    "cost": 7,
    "traits": [
      "onemonsterband"
    ]
  },
  {
    "id": "rakan",
    "name": "Rakan",
    "cost": 7,
    "traits": [
      "boyband",
      "choreographer"
    ]
  },
  {
    "id": "smeech",
    "name": "Smeech",
    "cost": 7,
    "traits": [
      "jazz",
      "slayer"
    ]
  },
  {
    "id": "sona",
    "name": "Sona",
    "cost": 7,
    "traits": [
      "producer",
      "collab"
    ]
  }
];

export default units;
