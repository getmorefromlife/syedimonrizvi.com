export type BookCategory =
  | "Religious"
  | "Ethical"
  | "Poetry"
  | "Social"
  | "Management & Agile";

export type BookAvailability = "free" | "gumroad" | "both";

export interface BookVariant {
  code: string;
  label: string;
  pdfUrl: string;
}

export interface BookEntry {
  id: string;
  title: string;
  category: BookCategory;
  description: string;
  author: string;
  availability: BookAvailability;
  gumroadUrl: string;
  coverUrl: string | null;
  variants: BookVariant[];
}

export const GUMROAD_STORE_URL = "https://syedimon.gumroad.com/";

export const BOOKS_CATALOG: BookEntry[] = [
  {
    "id": "3-purposes-imams",
    "title": "Three Purposes of the Imams (as)",
    "category": "Religious",
    "description": "Understanding the three fundamental purposes and roles of the divinely appointed Imams",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/3-purposes-imams.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Three_Purposes_Imams.pdf"
      }
    ]
  },
  {
    "id": "aya-birr",
    "title": "Āyat ul-Birr — Analysis of Verse 177 of Surah Al-Baqarah",
    "category": "Religious",
    "description": "An in-depth analysis of the comprehensive verse on righteousness (Birr) from Surah Al-Baqarah",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/aya-birr.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Aya_Birr_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Aaya_Birr_Urdu.pdf"
      }
    ]
  },
  {
    "id": "adhan-reforms",
    "title": "Adhan Reforms",
    "category": "Religious",
    "description": "Examining the call to prayer (Adhan) and proposed reforms from an Islamic perspective",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/adhan-reforms.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Adhan_Reforms_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Adhan_Reforms_Urdu.pdf"
      }
    ]
  },
  {
    "id": "finding-our-way-back",
    "title": "Finding Our Way Back — Arafah",
    "category": "Religious",
    "description": "A reflective exploration on the meaning of Arafah and finding our spiritual way back",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/finding-our-way-back.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Finding_Our_Way_Back.pdf"
      }
    ]
  },
  {
    "id": "azadi",
    "title": "Azadi (Freedom)",
    "category": "Social",
    "description": "A discussion on the concept of freedom (Azadi) from an Islamic perspective",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/azadi.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Azadi_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Azadi_Urdu.pdf"
      }
    ]
  },
  {
    "id": "food-ethics",
    "title": "Food Ethics in Islam",
    "category": "Ethical",
    "description": "Islamic principles and guidelines regarding food consumption, ethics, and mindfulness",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/food-ethics.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Food_Ethics_Islam.pdf"
      }
    ]
  },
  {
    "id": "truth-of-islam",
    "title": "Truth of Islam & Qalb-e-Islam",
    "category": "Religious",
    "description": "Exploring the heart of Islam and the truth of faith through the teachings of Imam Ali (as)",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/truth-of-islam.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Truth_of_Islam_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Qalb_e_Islam_Urdu.pdf"
      }
    ]
  },
  {
    "id": "izzah",
    "title": "Izzah (Honour & Dignity)",
    "category": "Ethical",
    "description": "The Islamic concept of Izzah — true honour, dignity, and self-respect in light of Imam Ali's teachings",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/izzah.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Izzah_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Izzat_Urdu.pdf"
      }
    ]
  },
  {
    "id": "khadijah",
    "title": "Hazrat Khadija (sa)",
    "category": "Religious",
    "description": "The life, virtues, and legacy of Hazrat Khadija (sa), mother of believers",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/khadijah.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Khadijah_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Khadijah_Urdu.pdf"
      }
    ]
  },
  {
    "id": "smile-and-laugh",
    "title": "The Smile and the Laugh — With Imam Ali (as)",
    "category": "Ethical",
    "description": "Reflections on humour, laughter, and the etiquette of joy from the teachings of Imam Ali (as)",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/smile-and-laugh.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Smile_Laugh_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Laughing_Imam_Ali_Urdu.pdf"
      }
    ]
  },
  {
    "id": "mantiq-story-book",
    "title": "Mantiq Story Book",
    "category": "Ethical",
    "description": "A story-based approach to learning logic (Mantiq) for young readers",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/mantiq-story-book.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Mantiq_Story_Book.pdf"
      }
    ]
  },
  {
    "id": "waajibaat-mustahabaat",
    "title": "Waajibaat & Mustahabaat — Obligations & Recommendations",
    "category": "Religious",
    "description": "A practical guide to Islamic obligations (Waajibaat) and recommended acts (Mustahabaat)",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/waajibaat-mustahabaat.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Waajibaat_First_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Waajibaat_Pahlay_Urdu.pdf"
      }
    ]
  },
  {
    "id": "aql-kasauti",
    "title": "Aql kee Kasauti — The Test of Intellect",
    "category": "Ethical",
    "description": "Understanding how intellect (Aql) serves as a criterion for moral and spiritual decisions",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/aql-kasauti.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Aql_Kasauti_Permits.pdf"
      }
    ]
  },
  {
    "id": "rethink-question",
    "title": "Rethink and Question",
    "category": "Social",
    "description": "Encouraging critical thinking and the courage to question assumptions in faith and daily life",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/rethink-question.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Rethink_Question_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Rethink_Question_Urdu.pdf"
      }
    ]
  },
  {
    "id": "salawaat-shabaniya",
    "title": "Salawaat-e-Sha'baniya",
    "category": "Religious",
    "description": "The special salutations (Salawaat) recommended for the month of Sha'ban, with reflections",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/salawaat-shabaniya.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Salawaat_Shabaniya_Urdu.pdf"
      }
    ]
  },
  {
    "id": "sigma-book",
    "title": "The Secret of Education (Raaz-e-Taleem)",
    "category": "Ethical",
    "description": "Unlocking the secrets of effective education and learning from an Islamic perspective",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/sigma-book.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Sigma_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Sigma_Urdu.pdf"
      }
    ]
  },
  {
    "id": "domestic-violence",
    "title": "Domestic Violence (Tashaddud)",
    "category": "Social",
    "description": "An Islamic perspective on domestic violence, addressing misconceptions and offering guidance",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/domestic-violence.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Domestic_Violence_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Domestic_Violence_Urdu.pdf"
      }
    ]
  },
  {
    "id": "when-logic-speaks",
    "title": "When Logic Speaks",
    "category": "Ethical",
    "description": "Exploring the role of reason and logic in faith, parenting, and everyday decisions",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/when-logic-speaks.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/When_Logic_Speaks_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/When_Logic_Speaks_Urdu.pdf"
      }
    ]
  },
  {
    "id": "wisdom-of-imam-hasan",
    "title": "The Wisdom of Imam Hasan (as)",
    "category": "Religious",
    "description": "The wisdom, teachings, and legacy of Imam Hasan al-Mujtaba (as)",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/wisdom-of-imam-hasan.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Wisdom_Imam_Hasan_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Wisdom_Imam_Hasan_Urdu.pdf"
      }
    ]
  },
  {
    "id": "zarar-rasaani",
    "title": "Zarar Rasaani — On Causing Harm",
    "category": "Ethical",
    "description": "Islamic teachings on avoiding harm (Zarar) to others, based on the message of Mohsin Qiraati",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/zarar-rasaani.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Zarar_Rasaani.pdf"
      }
    ]
  },
  {
    "id": "ramadhan",
    "title": "Ramadhan — Month of Reflection",
    "category": "Religious",
    "description": "Reflections on the spiritual significance of Ramadhan and how to make the most of this blessed month",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/ramadhan.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Ramadhan_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Ramadhan_Urdu.pdf"
      }
    ]
  },
  {
    "id": "azadari",
    "title": "Azadari — Mourning for Imam Hussain (as)",
    "category": "Religious",
    "description": "Understanding the significance of Azadari (mourning) for Imam Hussain (as) and its spiritual impact",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/azadari.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Azadari.pdf"
      }
    ]
  },
  {
    "id": "balancing-faith",
    "title": "Balancing Faith and Worldly Life",
    "category": "Ethical",
    "description": "Navigating the balance between spiritual devotion and worldly responsibilities in modern life",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/balancing-faith.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Balancing_Faith_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Balancing_Faith_Urdu.pdf"
      },
      {
        "code": "de",
        "label": "German",
        "pdfUrl": "/booklets/pdfs/Balancing_Faith_German.pdf"
      }
    ]
  },
  {
    "id": "aligile",
    "title": "Aligile — Reflections on Imam Ali (as)",
    "category": "Religious",
    "description": "Reflections and lessons inspired by the life and teachings of Imam Ali ibn Abi Talib (as)",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/aligile.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Aligile.pdf"
      },
      {
        "code": "ar",
        "label": "Arabic",
        "pdfUrl": "/booklets/pdfs/Aligile_Arabic.pdf"
      }
    ]
  },
  {
    "id": "aatishbaazi",
    "title": "Aatishbaazi — The Harms of Fireworks",
    "category": "Social",
    "description": "Examining the social, ethical, and physical harms of fireworks (Aatishbaazi) in light of Islamic values",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/aatishbaazi.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Fireworks_Harms_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Aatish_Baazi_Urdu.pdf"
      }
    ]
  },
  {
    "id": "art-cinema-ethics",
    "title": "Art, Cinema and Ethics",
    "category": "Ethical",
    "description": "An Islamic examination of art, cinema, entertainment, and their ethical dimensions",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/art-cinema-ethics.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Art_Cinema_Ethics_English.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Art_Cinema_Ethics_Urdu.pdf"
      }
    ]
  },
  {
    "id": "aatishbaazi-2025",
    "title": "Aatish Baazi Urdu 2025",
    "category": "Social",
    "description": "A renewed examination of the fireworks issue, its harms, and Islamic rulings — updated 2025",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/aatishbaazi-2025.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Aatish_Baazi_2025_Urdu.pdf"
      }
    ]
  },
  {
    "id": "haqq-baatil",
    "title": "Haqq aur Baatil — Truth and Falsehood",
    "category": "Religious",
    "description": "Distinguishing between truth (Haqq) and falsehood (Baatil) in belief and daily life",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/haqq-baatil.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Haqq_Baatil_Urdu.pdf"
      }
    ]
  },
  {
    "id": "outspoken",
    "title": "Outspoken — English Poetry",
    "category": "Poetry",
    "description": "A collection of bold, reflective English poetry on life, faith, and identity",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/outspoken.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Outspoken_Poetry.pdf"
      }
    ]
  },
  {
    "id": "a-bold-stroke",
    "title": "A Bold Stroke — English Poetry",
    "category": "Poetry",
    "description": "Striking verses that explore courage, conviction, and the human spirit",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/a-bold-stroke.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/A_Bold_Stroke_Poetry.pdf"
      }
    ]
  },
  {
    "id": "assalam-o-alaikum-universe",
    "title": "Assalam-o-Alaikum O Universe — English Poetry",
    "category": "Poetry",
    "description": "A poetic greeting to the universe, weaving wonder and spiritual reflection",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/assalam-o-alaikum-universe.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Assalam_o_Alaikum_Universe_Poetry.pdf"
      }
    ]
  },
  {
    "id": "take-your-freedom",
    "title": "Take Your Freedom — English Poetry",
    "category": "Poetry",
    "description": "Poems on liberation, self-discovery, and the courage to chart your own path",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/take-your-freedom.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Take_Your_Freedom_Poetry.pdf"
      }
    ]
  },
  {
    "id": "find-your-soul",
    "title": "Find Your Soul — English Poetry",
    "category": "Poetry",
    "description": "An introspective poetic journey into the depths of the soul and meaning",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/find-your-soul.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Find_Your_Soul_Poetry.pdf"
      }
    ]
  },
  {
    "id": "titliyaan",
    "title": "Titliyaan — Urdu Poetry Collection",
    "category": "Poetry",
    "description": "A collection of Urdu poetry reflecting on love, loss, and the beauty of fleeting moments",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/titliyaan.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Titliyaan_Urdu.pdf"
      }
    ]
  },
  {
    "id": "risalat-ul-huqooq",
    "title": "Risalat ul Huqooq — Treatise on Rights",
    "category": "Religious",
    "description": "Imam Zain-ul-Abidin's (as) treatise on rights, presented in four languages with an English index",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/risalat-ul-huqooq.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Risalat_ul_Huqooq_4Lang.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Risalat_ul_Huqooq_4Lang.pdf"
      },
      {
        "code": "ar",
        "label": "Arabic",
        "pdfUrl": "/booklets/pdfs/Risalat_ul_Huqooq_4Lang.pdf"
      },
      {
        "code": "fa",
        "label": "Persian",
        "pdfUrl": "/booklets/pdfs/Risalat_ul_Huqooq_4Lang.pdf"
      }
    ]
  },
  {
    "id": "hadith-e-kisaa",
    "title": "Hadith-e-Kisaa — The Tradition of the Cloak",
    "category": "Religious",
    "description": "The blessed tradition of Hadith-e-Kisaa, narrating the event of the cloak and the Ahlul Bayt",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/hadith-e-kisaa.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Hadith_e_Kisaa_Urdu.pdf"
      }
    ]
  },
  {
    "id": "two-words-hadith",
    "title": "Two Words Hadith",
    "category": "Religious",
    "description": "A concise exploration of the profound meaning behind a two-word prophetic tradition",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/two-words-hadith.jpg",
    "variants": [
      {
        "code": "en",
        "label": "English",
        "pdfUrl": "/booklets/pdfs/Two_Words_Hadith.pdf"
      },
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Two_Words_Hadith.pdf"
      },
      {
        "code": "ar",
        "label": "Arabic",
        "pdfUrl": "/booklets/pdfs/Two_Words_Hadith.pdf"
      },
      {
        "code": "fa",
        "label": "Persian",
        "pdfUrl": "/booklets/pdfs/Two_Words_Hadith.pdf"
      }
    ]
  },
  {
    "id": "misqaal-e-zarra",
    "title": "Misqaal-e-Zarra aur Hikmat-e-Makaan",
    "category": "Religious",
    "description": "A reflective Urdu work exploring the speck of dust (Misqaal-e-Zarra) as a lens for understanding the divine wisdom in creation and the perfection of Allah's design.",
    "author": "Maulana Syed Imon Rizvi",
    "availability": "both",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": "/booklets/covers/misqaal-e-zarra.jpg",
    "variants": [
      {
        "code": "ur",
        "label": "Urdu",
        "pdfUrl": "/booklets/pdfs/Misqaal_e_Zarra_Hikmat_e_Makaan_Urdu.pdf"
      }
    ]
  },
  {
    "id": "the-illuminated-path",
    "title": "The Illuminated Path",
    "category": "Religious",
    "description": "Unveiling the Essence of Shi'ism — A lucid scholarly exploration of spiritual foundations, history, and ethics.",
    "author": "Syed Imon Rizvi",
    "availability": "gumroad",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": null,
    "variants": []
  },
  {
    "id": "the-digital-factory",
    "title": "The Digital Factory",
    "category": "Management & Agile",
    "description": "An Agile Leader's Playbook for Modern Technology Delivery.",
    "author": "Syed Imon Rizvi",
    "availability": "gumroad",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": null,
    "variants": []
  },
  {
    "id": "mastering-s4hana",
    "title": "Mastering the S/4HANA Core Transformation",
    "category": "Management & Agile",
    "description": "Greenfield, Brownfield & Hybrid Projects — Executive guidance for enterprise SAP delivery.",
    "author": "Syed Imon Rizvi",
    "availability": "gumroad",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": null,
    "variants": []
  },
  {
    "id": "scrum-guide-2020-mindmaps",
    "title": "Scrum Guide 2020 Mindmaps",
    "category": "Management & Agile",
    "description": "Visual study and leadership reference for PSM I, PSM II, and PAL I practitioners.",
    "author": "Syed Imon Rizvi",
    "availability": "gumroad",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": null,
    "variants": []
  },
  {
    "id": "mastering-14-qualities",
    "title": "Mastering the 14 Qualities Series",
    "category": "Management & Agile",
    "description": "Project Manager · Scrum Master · Agile Coach · Change Manager · Sales Manager · Risk Manager.",
    "author": "Syed Imon Rizvi",
    "availability": "gumroad",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": null,
    "variants": []
  },
  {
    "id": "100-questions-pm",
    "title": "100 Questions, 100 Answers for Project Managers",
    "category": "Management & Agile",
    "description": "Infinite Opportunities — Practical answers for PMP® candidates and practicing leaders.",
    "author": "Syed Imon Rizvi",
    "availability": "gumroad",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": null,
    "variants": []
  },
  {
    "id": "a-growth-mindset",
    "title": "A Growth Mindset",
    "category": "Management & Agile",
    "description": "Integrated Operating Series — Cultivating resilient thinking for modern teams.",
    "author": "Syed Imon Rizvi",
    "availability": "gumroad",
    "gumroadUrl": "https://syedimon.gumroad.com/",
    "coverUrl": null,
    "variants": []
  }
];
