import { Topic } from '../types';

export const TOPICS: Topic[] = [
  {
    id: 1,
    slug: 'geografik-orni',
    title: 'Afrikaning geografik o‘rni',
    subtitle: 'Qit’aning Yer sharidagi o‘rni, chekka nuqtalari va qirg‘oq chizig‘i',
    readTimeMinutes: 7,
    image: '/src/assets/images/hero_africa_savanna_1796361483400.jpg',
    imageCaption: 'Afrika — ekvator deyarli o‘rtasidan kesib o‘tadigan yagona materik',
    diagramType: 'extreme-points',
    sections: [
      {
        heading: 'Maydoni va Yer sharidagi o‘rni',
        paragraphs: [
          'Afrika maydoni jihatidan Yevrosiyodan keyin Yer sharidagi ikkinchi eng katta materik hisoblanadi. Materikning o‘z maydoni 29,2 mln km², atrofidagi orollar bilan birga esa 30,3 mln km² ni tashkil etadi. Bu Yer yuzidagi jami quruqlikning qariyb beshdan bir qismiga teng.',
          'Afrikaning eng muhim geografik xususiyati — Ekvator chizig‘i uni deyarli teng ikki qismga (Shimoliy va Janubiy yarimsharlarga) bo‘lib o‘tishidir. Shuningdek, materik Shimoliy va Janubiy tropik chiziqlari orasida joylashgani sababli uning katta qismi issiq iqlim mintaqasiga kiradi. Bosh meridian (Grinvich) Afrikaning g‘arbiy qismidan o‘tgani uchun materik bir vaqtning o‘zida to‘rtala yarimsharda joylashgan yagona qit’adir.'
        ],
        keyPoints: [
          'Materik maydoni: 29,2 mln km² (orollar bilan 30,3 mln km²)',
          'Shimoldan janubga uzunligi: ~8 000 km',
          'G‘arbdan sharqqa eng keng joyi: ~7 500 km'
        ]
      },
      {
        heading: 'Chekka nuqtalari va chegaralari',
        paragraphs: [
          'Afrikaning shimoliy chekka nuqtasi Tunis hududidagi Ras-Ben-Sekka (Al-Abyad) burni (37°21′ sh.k.), janubiy chekka nuqtasi esa Janubiy Afrika Respublikasidagi Igna (Agulhas) burni (34°51′ j.k.) dir. G‘arbiy chekka nuqtasi Senegaldagi Almadi burni (17°33′ g‘.u.), sharqiy chekka nuqtasi Somalidagi Ras-Xafun burni (51°24′ sh.u.) hisoblanadi.',
          'Materik shimoldan O‘rta yer dengizi va Gibraltar bo‘g‘ozi orqali Yevropadan, shimoli-sharqdan esa Qizil dengiz va Bob-al-Mandab bo‘g‘ozi orqali Osiyodan ajralib turadi. Osiyo bilan quruqlik chegarasi bo‘lgan Suvaysh bo‘ynidan 1869-yilda Suvaysh kanali qazilgan.'
        ]
      },
      {
        heading: 'Okeanlar, qo‘ltiqlar va orollar',
        paragraphs: [
          'Afrikaning g‘arbiy qirg‘oqlarini Atlantika okeani, sharqiy va janubi-sharqiy qirg‘oqlarini esa Hind okeani suvlari yuvib turadi. Materik qirg‘oq chizig‘i boshqa qit’alarga nisbatan kam parchalangan. Eng yirik qo‘ltig‘i — Gvineya qo‘ltig‘i, eng yirik yarimoroli esa Afrika shoxi deb ataladigan Somali yarimorolidir.',
          'Afrikaning eng katta oroli Madagaskar bo‘lib, u materikdan Mozambik bo‘g‘ozi orqali ajralib turadi. Bundan tashqari, Atlantika okeanida Kanar, Madeyra, Yashil Burun orollari, Hind okeanida esa Sokotra, Zanzibar, Komor va Seyshel orollari joylashgan.'
        ]
      }
    ],
    terms: [
      { term: 'Ekvator', definition: 'Yer sharini Shimoliy va Janubiy yarimsharlarga bo‘luvchi 0° geografik kenglik chizig‘i.' },
      { term: 'Suvaysh kanali', definition: 'O‘rta yer dengizini Qizil dengiz bilan bog‘lovchi, Afrika va Osiyoni ajratib turuvchi sun’iy suv yo‘li.' },
      { term: 'Gibraltar bo‘g‘ozi', definition: 'Afrikani Yevropadan ajratuvchi, Atlantika okeani va O‘rta yer dengizini bog‘lovchi bo‘g‘oz.' },
      { term: 'Somali yarimoroli', definition: 'Afrikaning sharqiy qismidagi eng yirik yarimorol ("Afrika shoxi").' }
    ],
    facts: [
      'Afrika to‘rtala yarimsharda — Shimoliy, Janubiy, G‘arbiy va Sharqiy yarimsharlarda joylashgan dunyodagi yagona materikdir.',
      'Gibraltar bo‘g‘ozining eng tor joyi atigi 14 km ni tashkil qiladi — ochiq havoda Marokashdan Ispaniya qirg‘og‘ini ko‘rish mumkin.',
      'Madagaskar oroli o‘zining noyob hayvonot dunyosi tufayli olimlar tomonidan "kichik qit’a" deb ham ataladi.'
    ],
    summary: 'Afrika — 30,3 mln km² maydonga ega ikkinchi eng katta materik. Ekvator uni deyarli o‘rtasidan kesib o‘tadi. G‘arbdan Atlantika, sharqdan Hind okeani, shimoldan O‘rta yer dengizi va Qizil dengiz yuvib turadi.',
    miniTest: [
      {
        id: 't1-q1',
        question: 'Afrikaning eng janubiy chekka nuqtasi qaysi burun?',
        options: ['Yaxshi Umid burni', 'Igna (Agulhas) burni', 'Almadi burni', 'Ras-Xafun burni'],
        correctIndex: 1,
        explanation: 'Afrikaning eng janubiy chekka nuqtasi 34°51′ j.k. da joylashgan Igna (Agulhas) burnidir. Ko‘pchilik adashib Yaxshi Umid burnini aytadi, ammo u biroz shimolroqda joylashgan.'
      },
      {
        id: 't1-q2',
        question: 'Afrikani Osiyodan ajratib turuvchi sun’iy suv yo‘li nima?',
        options: ['Gibraltar bo‘g‘ozi', 'Mozambik bo‘g‘ozi', 'Suvaysh kanali', 'Bob-al-Mandab bo‘g‘ozi'],
        correctIndex: 2,
        explanation: '1869-yilda ochilgan Suvaysh kanali O‘rta yer va Qizil dengizlarni bog‘lab, Afrikani Osiyodan ajratadi.'
      },
      {
        id: 't1-q3',
        question: 'Afrikaning orollar bilan birgalikdagi umumiy maydoni qancha?',
        options: ['17,8 mln km²', '24,2 mln km²', '30,3 mln km²', '44,6 mln km²'],
        correctIndex: 2,
        explanation: 'Afrikaning materik qismi 29,2 mln km², orollar bilan birga esa 30,3 mln km² ni tashkil etadi.'
      },
      {
        id: 't1-q4',
        question: 'Afrikaning eng katta qo‘ltig‘i qaysi?',
        options: ['Aden qo‘ltig‘i', 'Gvineya qo‘ltig‘i', 'Sidra qo‘ltig‘i', 'Bengal qo‘ltig‘i'],
        correctIndex: 1,
        explanation: 'G‘arbiy sohilda joylashgan Gvineya qo‘ltig‘i Afrikaning eng yirik qo‘ltig‘idir.'
      }
    ]
  },
  {
    id: 2,
    slug: 'kashf-etilishi',
    title: 'Afrika qit’asining kashf etilishi va o‘rganilishi',
    subtitle: 'Qadimgi dengizchilar, arab sayyohlari va XIX asr ilmiy ekspeditsiyalari',
    readTimeMinutes: 6,
    image: '/src/assets/images/africa_nile_river_1796361484930.jpg',
    imageCaption: 'Nil vodiysi — insoniyatning eng qadimgi sivilizatsiya va geografik bilimlar beshigi',
    diagramType: 'explorers-timeline',
    sections: [
      {
        heading: 'Qadimgi davr va arab sayyohlari',
        paragraphs: [
          'Afrikaning shimoliy sohillari va Nil vodiysi qadim zamonlardan beri ma’lum bo‘lgan. Miloddan avvalgi VI asrda finikiyalik dengizchilar Misr fir’avni Nexo II topshirig‘i bilan qit’ani sharqdan g‘arbga qarab aylanib chiqqanlar.',
          'O‘rta asrlarda mashhur arab olimlari va sayyohlari — Al-Mas’udiy, Al-Idrisiy va ayniqsa Ibn Battuta (XIV asr) Afrikaning ichki qismlari, Sahroi Kabir karvon yo‘llari, Mali va Sharqiy Afrika shaharlari haqida qimmatli yozma ma’lumotlar qoldirganlar.'
        ]
      },
      {
        heading: 'Buyuk geografik kashfiyotlar davri',
        paragraphs: [
          'XV asr oxirida portugaliyalik dengizchilar Hindistonga dengiz yo‘li izlab Afrika qirg‘oqlarini xaritaga tushira boshladilar. 1488-yilda Bartolomeu Diash qit’aning janubi-g‘arbidagi Yaxshi Umid burniga yetib keldi.',
          '1497–1498-yillarda Vasko da Gama Afrikaning janubiy qismini aylanib o‘tib, Sharqiy Afrika sohillari orqali Hindistonga yetib bordi. Shu tariqa Afrikaning tashqi qirg‘oq chizig‘i to‘liq o‘rganildi, ammo ichki hududlari uzoq vaqt "oq dog‘lar" bo‘lib qoldi.'
        ]
      },
      {
        heading: 'XIX–XX asrlarda ichki hududlarni o‘rganish',
        paragraphs: [
          'Shotlandiyalik sayyoh va shifokor Devid Livingston (1849–1873) Afrikaning ichki hududlarini o‘rganishda beqiyos hissa qo‘shdi. U Zambezi daryosini tadqiq etdi, 1855-yilda dunyoga mashhur Viktoriya sharsharasini kashf qildi va Kalahari hamda Tanganika, Nyasa ko‘llari haqida aniq xaritalar tuzdi.',
          'Amerikalik jurnalist va tadqiqotchi Genri Morton Stenli Livingstonni izlab topib, keyinchalik Kongo daryosining boshidan quyilishigacha bo‘lgan oqimini xaritaga tushirdi. Shuningdek, rus olimlari V.V. Yunker Markaziy Afrikada, N.I. Vavilov esa Efiopiyada qishloq xo‘jaligi o‘simliklarining (qattiq bug‘doy va kofe) kelib chiqish markazlarini aniqlagan.'
        ],
        keyPoints: [
          '1488-yil — Bartolomeu Diash Yaxshi Umid burnini kashf etdi',
          '1498-yil — Vasko da Gama Afrikani aylanib Hindistonga o‘tdi',
          '1855-yil — Devid Livingston Viktoriya sharsharasini kashf qildi'
        ]
      }
    ],
    terms: [
      { term: 'Vasko da Gama', definition: '1497–1498-yillarda Afrikani janubdan aylanib o‘tib Hindistonga dengiz yo‘lini ochgan portugaliyalik dengizchi.' },
      { term: 'Devid Livingston', definition: 'XIX asrda Zambezi daryosi, Viktoriya sharsharasi va Buyuk ko‘llarni o‘rgangan mashhur tadqiqotchi.' },
      { term: 'Ibn Battuta', definition: 'XIV asrda Sahroi Kabir va Sharqiy Afrikani kezib batafsil geografik asar yozgan arab sayyohi.' },
      { term: 'Vavilov ekspeditsiyasi', definition: 'Efiopiya tog‘ligida madaniy o‘simliklar (qattiq bug‘doy, kofe) vatani ekanini isbotlagan ilmiy safar.' }
    ],
    facts: [
      'Devid Livingston Afrika bo‘ylab qariyb 50 000 km masofani piyoda va qayiqda bosib o‘tgan.',
      'Vasko da Gama ekspeditsiyasi tufayli Yevropa xaritalarida Afrikaning aniq konturi paydo bo‘lgan.',
      'Efiopiyaning Kaffa viloyati dunyodagi "kofe" so‘zining vatani hisoblanadi.'
    ],
    summary: 'Afrikaning qirg‘oqlarini XV asrda portugallar (Diash, Vasko da Gama) o‘rgangan bo‘lsa, ichki hududlarini XIX asrda Devid Livingston, Genri Stenli va keyinchalik N.I. Vavilov kabi olimlar ilmiy jihatdan tadqiq etganlar.',
    miniTest: [
      {
        id: 't2-q1',
        question: 'Viktoriya sharsharasini 1855-yilda qaysi tadqiqotchi kashf etgan?',
        options: ['Vasko da Gama', 'Devid Livingston', 'Ibn Battuta', 'Bartolomeu Diash'],
        correctIndex: 1,
        explanation: 'Devid Livingston 1855-yilda Zambezi daryosida ulkan sharsharani ko‘rib, unga Britaniya qirolichasi Viktoriya nomini bergan.'
      },
      {
        id: 't2-q2',
        question: 'Afrikani janubdan aylanib o‘tib Hindistonga dengiz yo‘lini kim ochgan?',
        options: ['Genri Stenli', 'Vasko da Gama', 'N.I. Vavilov', 'Xristofor Kolumb'],
        correctIndex: 1,
        explanation: 'Portugaliyalik Vasko da Gama 1497–1498-yillarda Afrika janubini aylanib Hindistonga yetib borgan.'
      },
      {
        id: 't2-q3',
        question: 'Kongo daryosining oqimini birinchi bo‘lib to‘liq xaritaga tushirgan tadqiqotchi kim?',
        options: ['Genri Stenli', 'Devid Livingston', 'Al-Idrisiy', 'Bartolomeu Diash'],
        correctIndex: 0,
        explanation: 'Genri Morton Stenli 1874–1877-yillardagi ekspeditsiyasi davomida Kongo daryosini boshidan oxirigacha o‘rganib chiqqan.'
      },
      {
        id: 't2-q4',
        question: 'Efiopiyada qattiq bug‘doy va kofe vatanini aniqlagan olim kim?',
        options: ['V.V. Yunker', 'N.I. Vavilov', 'Ibn Battuta', 'Devid Livingston'],
        correctIndex: 1,
        explanation: 'Akademik N.I. Vavilov 1926–1927-yillarda Efiopiyada bo‘lib, qattiq bug‘doy va boshqa madaniy o‘simliklarning kelib chiqish markazini aniqlagan.'
      }
    ]
  },
  {
    id: 3,
    slug: 'geologiya-qazilmalar',
    title: 'Geologik tuzilishi va foydali qazilmalari',
    subtitle: 'Qadimgi Afrika-Arabiston platformasi, Sharqiy Afrika yoriqlar mintaqasi va yer osti boyliklari',
    readTimeMinutes: 7,
    image: '/src/assets/images/africa_kilimanjaro_peak_1796361483492.jpg',
    imageCaption: 'Sharqiy Afrika yoriqlar mintaqasi vulqon faolligi natijasida vujudga kelgan',
    diagramType: 'geology-minerals',
    sections: [
      {
        heading: 'Qadimgi platforma va Gondvana merosi',
        paragraphs: [
          'Afrika hududining asosiy qismini qadimgi tokembriy davrida shakllangan yagona Afrika-Arabiston platformasi egallaydi. Qadimda Afrika Janubiy Amerika, Avstraliya, Antarktida va Hindiston bilan birgalikda ulkan Gondvana qit’asining markaziy qismi bo‘lgan.',
          'Platformaning kristall zamin jinslari ko‘p joylarda yer yuzasiga chiqib yotadi, boshqa joylarda esa qalin cho‘kindi jinslar (qumtosh, ohaktosh) bilan qoplangan. Burmali tog‘lar faqat qit’aning shimoli-g‘arbida (Atlas tog‘lari) va chekka janubida (Kap tog‘lari) shakllangan.'
        ]
      },
      {
        heading: 'Sharqiy Afrika rift (yoriqlar) mintaqasi',
        paragraphs: [
          'Afrikaning eng noyob geologik hodisasi — Sharqiy Afrika yoriqlar mintaqasidir (Buyuk Afrika rifti). Bu yoriq Qizil dengizdan boshlanib, Efiopiya tog‘ligi va Sharqiy Afrika ko‘llari orqali Zambezi daryosigacha 6 000 km dan ortiq masofaga cho‘zilgan.',
          'Yer po‘stining taranglashib yorilishi natijasida chuqur grabenlar (botiqlar) va baland gorstlar hosil bo‘lgan, kuchli vulqon jarayonlari natijasida esa Kilimanjaro va Keniya kabi ulkan vulqon tog‘lari qad ko‘targan.'
        ]
      },
      {
        heading: 'Foydali qazilmalarning joylashuvi',
        paragraphs: [
          'Afrika foydali qazilmalarga nihoyatda boy. Qadimgi magmatik va metamorfik jinslar ko‘p bo‘lgan Janubiy va Sharqiy Afrikada ("Baland Afrika") oltin, olmos, platina, xrom, mis va uran konlari joylashgan. Ayniqsa Zambia va Kongo Demokratik Respublikasidagi "Mis mintaqasi" hamda JARdagi oltin-olmos konlari dunyoda yetakchi o‘rinda turadi.',
          'Shimoliy va G‘arbiy Afrikaning cho‘kindi jinslar qatlamlarida ("Past Afrika") yirik neft va tabiiy gaz konlari (Liviya, Jazoir, Nigeriya, Misr), shuningdek Marokashda dunyodagi eng katta fosforit zahiralari, Gvineyada esa boksit (alyuminiy xomashyosi) konlari mavjud.'
        ],
        keyPoints: [
          'Oltin, olmos, platina: Janubiy Afrika Respublikasi, Botsvana, Kongo DR',
          'Mis mintaqasi: Kongo DR (Katanga) va Zambiya',
          'Neft va tabiiy gaz: Nigeriya, Jazoir, Liviya, Angola',
          'Fosforit va boksit: Marokash (fosforit), Gvineya (boksit)'
        ]
      }
    ],
    terms: [
      { term: 'Platforma', definition: 'Yer po‘stining qadimgi, nisbatan barqaror va tekis qismi.' },
      { term: 'Rift (yoriq)', definition: 'Yer po‘stining cho‘zilishi natijasida hosil bo‘lgan ulkan chuqur yoriq va botiqlar tizimi.' },
      { term: 'Gondvana', definition: 'Qadimgi geologik davrlarda Janubiy yarimshar materiklarini birlashtirgan ulkan quruqlik.' },
      { term: 'Mis mintaqasi', definition: 'Markaziy Afrikada (Kongo DR va Zambiya) joylashgan dunyodagi eng boy mis konlari hududi.' }
    ],
    facts: [
      'Dunyodagi eng mashhur va yirik olmoslarning aksariyati Janubiy Afrika va Botsvana konlaridan topilgan.',
      'Sharqiy Afrika yorig‘i sekin-asta kengayib bormoqda — millionlab yillar o‘tib Afrikaning sharqiy qismi materikdan ajralib alohida orolga aylanishi mumkin.',
      'Marokash dunyo fosforit zahiralarining qariyb 70 foiziga ega.'
    ],
    summary: 'Afrika qadimgi Afrika-Arabiston platformasi ustida joylashgan. Sharqiy qismida dunyodagi eng uzun quruqlik yorig‘i — Sharqiy Afrika rifti o‘tadi. Materik oltin, olmos, mis, neft, fosforit va boksitga juda boy.',
    miniTest: [
      {
        id: 't3-q1',
        question: 'Afrikaning asosiy qismi qaysi geologik tuzilma ustida joylashgan?',
        options: ['Yevrosiyo burmali mintaqasi', 'Afrika-Arabiston platformasi', 'Tinch okean olovli halqasi', 'Sibir platformasi'],
        correctIndex: 1,
        explanation: 'Afrikaning deyarli barcha hududi qadimgi tokembriy Afrika-Arabiston platformasi ustida joylashgan.'
      },
      {
        id: 't3-q2',
        question: 'Mashhur "Mis mintaqasi" qaysi davlatlar hududida joylashgan?',
        options: ['Misr va Liviya', 'Kongo DR va Zambiya', 'Marokash va Jazoir', 'Somali va Efiopiya'],
        correctIndex: 1,
        explanation: 'Kongo Demokratik Respublikasining janubi va Zambiya shimolida dunyodagi eng yirik mis konlari — "Mis mintaqasi" joylashgan.'
      },
      {
        id: 't3-q3',
        question: 'Qit’aning qaysi qismida yirik neft va gaz konlari ko‘proq uchraydi?',
        options: ['Faqat Drakon tog‘larida', 'Shimoliy Afrika va Gvineya qo‘ltig‘i sohillarida', 'Madagaskar markazida', 'Kap tog‘larida'],
        correctIndex: 1,
        explanation: 'Cho‘kindi jinslar qalin bo‘lgan Shimoliy Afrika (Jazoir, Liviya) hamda Nigeriya va Angola sohillari neft-gazga boy.'
      },
      {
        id: 't3-q4',
        question: 'Sharqiy Afrika yoriqlar mintaqasi qanday hodisalar bilan ajralib turadi?',
        options: ['Kuchli muzliklar bilan', 'Zilzilalar, chuqur ko‘llar va vulqonlar bilan', 'Faqat pasttekisliklar bilan', 'Neft dengizlari bilan'],
        correctIndex: 1,
        explanation: 'Rift zonasida yer po‘sti yorilgani uchun chuqur tektonik ko‘llar (Tanganika, Nyasa) hamda Kilimanjaro kabi vulqonlar hosil bo‘lgan.'
      }
    ]
  },
  {
    id: 4,
    slug: 'relyefi',
    title: 'Relyefi va eng baland nuqtalari',
    subtitle: 'Baland tekisliklar qit’asi, tog‘ tizmalari va eng chuqur botiqlar',
    readTimeMinutes: 6,
    image: '/src/assets/images/africa_kilimanjaro_peak_1796361483492.jpg',
    imageCaption: 'Kilimanjaro (5895 m) — Afrikaning eng baland cho‘qqisi',
    diagramType: 'relief-profile',
    sections: [
      {
        heading: 'Baland tekisliklar va ikki qismga bo‘linish',
        paragraphs: [
          'Afrika relyefida tekisliklar, plato va yassitog‘liklar ustunlik qiladi. Materikning o‘rtacha balandligi 750 metrni tashkil etadi, shu bois uni "baland tekisliklar qit’asi" deb atashadi. Dengiz sathidan 200 metrgacha bo‘lgan pasttekisliklar juda kam va asosan okean qirg‘oqlari bo‘ylab tor tasma shaklida cho‘zilgan.',
          'Relyefining balandligiga ko‘ra Afrika ikki katta qismga ajratiladi: Shimoliy va G‘arbiy qism ("Past Afrika", balandligi 200–1000 m, Sahroi Kabir, Chad, Kongo botiqlari) hamda Sharqiy va Janubiy qism ("Baland Afrika", balandligi 1000 m dan yuqori, Efiopiya va Sharqiy Afrika yassitog‘liklari).'
        ]
      },
      {
        heading: 'Asosiy tog‘ tizmalari va yassitog‘liklar',
        paragraphs: [
          'Qit’aning shimoli-g‘arbida yosh Alp burmalanishida ko‘tarilgan Atlas tog‘lari joylashgan (eng baland nuqtasi Tubkal cho‘qqisi — 4167 m). Janubiy chekkada esa qadimgi Kap tog‘lari hamda sharqiy chekkada zinapoyasimon ko‘tarilgan Drakon tog‘lari (Tabana-Ntlenyana — 3482 m) qad rostlagan.',
          'Markaziy Sahroi Kabirda Tibesti va Axaggar tog‘liklari, sharqda esa Efiopiya tog‘ligi (Ras-Dashen — 4550 m) hamda Sharqiy Afrika yassitog‘ligi joylashgan.'
        ]
      },
      {
        heading: 'Eng baland va eng past nuqtalar',
        paragraphs: [
          'Afrikaning eng baland cho‘qqisi Tanzaniya hududidagi so‘ngan vulqon — Kilimanjaro tog‘idir. Uning balandligi 5895 metr bo‘lib, ekvator yaqinida joylashganiga qaramay cho‘qqisi doimiy qor va muzliklar bilan qoplangan. Ikkinchi baland nuqta Keniya tog‘i (5199 m), uchinchi o‘rinda esa Ruvenzori tog‘ tizmasi (Marguerita cho‘qqisi — 5109 m) turadi.',
          'Afrikaning eng past nuqtasi Jibuti davlatidagi Assal sho‘r ko‘li botig‘i bo‘lib, u okean sathidan 155 metr pastda joylashgan. Misrdagi Kattara botig‘i ham okean sathidan 133 metr pastdir.'
        ],
        keyPoints: [
          'Eng baland cho‘qqi: Kilimanjaro — 5895 m (Tanzaniya)',
          'Eng past nuqta: Assal ko‘li botig‘i — −155 m (Jibuti)',
          'O‘rtacha balandlik: ~750 m',
          'Eng yirik botiqlar: Kongo, Chad, Kalahari'
        ]
      }
    ],
    terms: [
      { term: 'Yassitog‘lik', definition: 'Yuzasi tekis yoki to‘lqinsimon, atrofi tik yonbag‘irlar bilan o‘ralgan baland ko‘tarilgan hudud.' },
      { term: 'Kilimanjaro', definition: 'Tanzaniyadagi 5895 m balandlikka ega Afrikaning eng baland vulqon cho‘qqisi.' },
      { term: 'Assal botig‘i', definition: 'Jibuti hududida joylashgan −155 m chuqurlikdagi Afrikaning eng past nuqtasi.' },
      { term: 'Atlas tog‘lari', definition: 'Afrikaning shimoli-g‘arbida joylashgan eng yirik burmali tog‘ tizimi.' }
    ],
    facts: [
      'Kilimanjaro cho‘qqisi ekvatordan atigi 3° janubda joylashgan bo‘lsa-da, tepasida abadiy muzliklar yotadi.',
      'Drakon tog‘lari Afrika janubi-sharqidan dengiz tomonga qaraganda xuddi bahaybat qal’a devoriga o‘xshab ko‘rinadi.',
      'Sahroi Kabir hududida 3400 metrdan baland Emmi-Kussi vulqon cho‘qqisi ham bor.'
    ],
    summary: 'Afrika — o‘rtacha balandligi 750 m bo‘lgan "baland tekisliklar qit’asi". Shimol va g‘arb pastroq, sharq va janub esa balandroq. Eng baland nuqtasi Kilimanjaro (5895 m), eng past nuqtasi Assal botig‘i (−155 m).',
    miniTest: [
      {
        id: 't4-q1',
        question: 'Afrikaning eng baland nuqtasi va uning balandligi to‘g‘ri ko‘rsatilgan javobni toping.',
        options: ['Keniya — 5199 m', 'Kilimanjaro — 5895 m', 'Tubkal — 4167 m', 'Ras-Dashen — 4550 m'],
        correctIndex: 1,
        explanation: 'Tanzaniyadagi Kilimanjaro (Uhuru cho‘qqisi) 5895 metr balandlik bilan Afrikaning eng baland nuqtasidir.'
      },
      {
        id: 't4-q2',
        question: 'Afrikaning eng past nuqtasi qayerda joylashgan?',
        options: ['Chad ko‘lida', 'Kongo botig‘ida', 'Assal ko‘li botig‘ida (−155 m)', 'Viktoriya ko‘lida'],
        correctIndex: 2,
        explanation: 'Jibuti davlatidagi Assal sho‘r ko‘li botig‘i dengiz sathidan 155 metr pastda joylashgan.'
      },
      {
        id: 't4-q3',
        question: 'Atlas tog‘lari Afrikaning qaysi qismida joylashgan?',
        options: ['Janubi-sharqida', 'Shimoli-g‘arbida', 'Markazida', 'Sharqida'],
        correctIndex: 1,
        explanation: 'Atlas tog‘lari Marokash, Jazoir va Tunis hududlarida, ya’ni Afrikaning shimoli-g‘arbida joylashgan.'
      },
      {
        id: 't4-q4',
        question: 'Nima uchun Afrika "baland tekisliklar qit’asi" deb ataladi?',
        options: ['Pasttekisliklar ko‘pligi uchun', 'O‘rtacha balandligi 750 m va plato-yassitog‘liklar ko‘pligi uchun', 'Faqat tog‘lardan iborat bo‘lgani uchun', 'Muzliklar qoplagani uchun'],
        correctIndex: 1,
        explanation: 'Afrikada pasttekisliklar kam, hududining asosiy qismini 500–1500 metrli plato va yassitog‘liklar egallaydi.'
      }
    ]
  },
  {
    id: 5,
    slug: 'iqlimi',
    title: 'Iqlimi va iqlim mintaqalari',
    subtitle: 'Yer yuzidagi eng issiq materik, passat shamollari va simmetrik iqlim mintaqalari',
    readTimeMinutes: 8,
    image: '/src/assets/images/africa_sahara_dunes_1796361483512.jpg',
    imageCaption: 'Sahroi Kabir — tropik iqlim mintaqasidagi dunyoning eng yirik issiq cho‘li',
    diagramType: 'climate-symmetry',
    sections: [
      {
        heading: 'Nima uchun Afrika eng issiq materik?',
        paragraphs: [
          'Afrika — Yer yuzidagi eng issiq materikdir. Buning asosiy sababi uning deyarli barcha qismi Shimoliy va Janubiy tropik chiziqlari orasida joylashganligidir. Bu hududlarda Quyosh yil davomida zenitda (tik holatda) yoki unga yaqin burchak ostida nur sochadi.',
          'Materikda yozda o‘rtacha harorat ko‘pchilik hududlarda +25°C dan +35°C gacha, Sahroi Kabirda esa +45°C...+50°C gacha ko‘tariladi. Qish ham issiq bo‘lib, faqat baland tog‘ cho‘qqilarida va chekka shimol hamda janubda harorat pasayadi.'
        ]
      },
      {
        heading: 'Yog‘inlar taqsimoti, shamollar va okean oqimlari',
        paragraphs: [
          'Afrikada yog‘inlar juda notekis taqsimlangan. Ekvator atrofida (Kongo botig‘i va Gvineya qo‘ltig‘i sohillari) yiliga 2000–3000 mm, Kamerun tog‘i etagidagi Debundja hududida esa 10 000 mm gacha yomg‘ir yog‘adi. Aksincha, Sahroi Kabir va Namib cho‘llarida yiliga 50 mm dan kam yog‘in tushadi.',
          'Qit’a iqlimiga passat shamollari kuchli ta’sir ko‘rsatadi: shimoli-sharqiy passat Yevrosiyodan quruq havo olib kelib Sahroi Kabirni yanada qurg‘oqchil qiladi, janubi-sharqiy passat esa Hind okeanidan namlik olib keladi. Okean oqimlari ham muhim: sovuq Bengela va Kanar oqimlari qirg‘oq cho‘llarini (Namib, G‘arbiy Sahara) hosil qilsa, iliq Mozambik va Gvineya oqimlari qirg‘oqlarda yog‘inni ko‘paytiradi.'
        ]
      },
      {
        heading: 'Simmetrik iqlim mintaqalari',
        paragraphs: [
          'Ekvator Afrikani o‘rtasidan kesib o‘tgani sababli iqlim mintaqalari shimol va janubga qarab simmetrik (bir xil tartibda) takrorlanadi:',
          '1) Ekvatorial mintaqa (Kongo botig‘i, Gvineya sohillari) — yil bo‘yi issiq (+24°...+28°C) va seryomg‘ir. 2) Subekvatorial mintaqalar (shimol va janubda) — yil ikki faslga bo‘linadi: nam yoz va quruq qish. 3) Tropik mintaqalar — shimolda Sahroi Kabir (juda quruq), janubda Kalahari va Namib hamda sharqda namroq tropik. 4) Subtropik mintaqalar — chekka shimolda (O‘rta yer dengizi tipida qishi nam, yozi quruq) va chekka janubda.'
        ],
        keyPoints: [
          'Ekvatorial: 1 ta mintaqa (doimiy issiq va nam)',
          'Subekvatorial, Tropik va Subtropik mintaqalar: 2 tadan (shimol va janubda)',
          'Sovuq oqimlar (Kanar, Bengela) qirg‘oqda cho‘l hosil qiladi'
        ]
      }
    ],
    terms: [
      { term: 'Passat shamollari', definition: 'Tropik kengliklardan ekvatorga qarab doimiy esadigan barqaror shamollar.' },
      { term: 'Iqlim simmetriyasi', definition: 'Ekvatordan shimolga va janubga qarab bir xil iqlim mintaqalarining takrorlanishi.' },
      { term: 'Bengela oqimi', definition: 'Afrikaning janubi-g‘arbiy qirg‘og‘idan oqib o‘tuvchi sovuq oqim (Namib cho‘lini hosil qilgan).' },
      { term: 'Zenit', definition: 'Quyosh nurlarining yer yuzasiga tik (90° burchak ostida) tushish holati.' }
    ],
    facts: [
      'Kamerun tog‘i etagidagi Debundja Afrikaning eng seryog‘in joyi (yiliga ~10 000 mm yomg‘ir).',
      'Namib cho‘li okean bo‘yida joylashganiga qaramay sovuq Bengela oqimi tufayli yomg‘ir yog‘maydigan quruq cho‘lga aylangan.',
      'Subekvatorial mintaqada yozda yomg‘irlar mavsumi, qishda esa qurg‘oqchilik kuzatiladi.'
    ],
    summary: 'Afrika — eng issiq qit’a. Ekvator o‘rtadan o‘tgani uchun iqlim mintaqalari (ekvatorial, 2 subekvatorial, 2 tropik, 2 subtropik) shimol va janubga simmetrik joylashgan. Iqlimga passat shamollari va okean oqimlari katta ta’sir ko‘rsatadi.',
    miniTest: [
      {
        id: 't5-q1',
        question: 'Namib cho‘lining shakllanishiga qaysi sovuq okean oqimi asosiy sababchi bo‘lgan?',
        options: ['Mozambik oqimi', 'Gvineya oqimi', 'Bengela oqimi', 'Golfstrim oqimi'],
        correctIndex: 2,
        explanation: 'Afrikaning janubi-g‘arbiy qirg‘og‘i bo‘ylab oqadigan sovuq Bengela oqimi havoni sovutib, yog‘in yog‘ishiga to‘sqinlik qiladi va Namib cho‘lini vujudga keltiradi.'
      },
      {
        id: 't5-q2',
        question: 'Afrikada nechta subekvatorial iqlim mintaqasi mavjud?',
        options: ['1 ta', '2 ta (shimoliy va janubiy)', '3 ta', '4 ta'],
        correctIndex: 1,
        explanation: 'Ekvatorial mintaqa bitta, undan shimolda va janubda esa ikkita subekvatorial mintaqa simmetrik joylashgan.'
      },
      {
        id: 't5-q3',
        question: 'Afrikaning eng seryog‘in joyi (Debundja) qayerda joylashgan?',
        options: ['Madagaskarda', 'Gvineya qo‘ltig‘i sohilida (Kamerun tog‘i etagida)', 'Sahroi Kabirda', 'Nil deltasida'],
        correctIndex: 1,
        explanation: 'Kamerun vulqoni janubi-g‘arbiy yonbag‘ridagi Debundjada yiliga 10 000 mm gacha yog‘in yog‘adi.'
      },
      {
        id: 't5-q4',
        question: 'Subekvatorial iqlim mintaqasiga qaysi xususiyat xos?',
        options: ['Yil bo‘yi qor yog‘adi', 'Yoz nam, qish quruq bo‘ladi', 'Yil bo‘yi yomg‘ir yog‘maydi', 'Harorat 0°C dan past'],
        correctIndex: 1,
        explanation: 'Subekvatorial mintaqada yozda ekvatorial nam havo massalari, qishda esa tropik quruq passatlar hukmronlik qiladi.'
      }
    ]
  },
  {
    id: 6,
    slug: 'ichki-suvlari',
    title: 'Ichki suvlari: daryolar va ko‘llar',
    subtitle: 'Nil, Kongo, Niger, Zambezi daryolari va Buyuk Afrika ko‘llari',
    readTimeMinutes: 8,
    image: '/src/assets/images/africa_victoria_falls_1796361484388.jpg',
    imageCaption: 'Zambezi daryosidagi ulug‘vor Viktoriya sharsharasi (balandligi ~108 m)',
    diagramType: 'rivers-comparison',
    sections: [
      {
        heading: 'Daryo havzalari va o‘ziga xos xususiyatlar',
        paragraphs: [
          'Afrika daryolari Atlantika okeani, Hind okeani va ichki (berk) havzalarga quyiladi. Qit’a hududining qariyb uchdan bir qismi berk havzaga tegishli bo‘lib, u yerdan daryolar okeanga chiqmaydi (masalan, Chad ko‘li havzasi).',
          'Ko‘pchilik Afrika daryolari yassitog‘liklardan pasttekisliklarga tushayotganda ko‘plab ostona va sharsharalar hosil qiladi. Bu kemalar qatnovini qiyinlashtirsa-da, ulkan gidroenergetika (elektr energiyasi) zaxirasini yaratadi.'
        ]
      },
      {
        heading: 'Eng yirik daryolar',
        paragraphs: [
          'Nil — Afrikaning va uzoq vaqt dunyoning eng uzun daryosi sanalgan daryo (Kagera irmog‘i bilan uzunligi 6 671 km). U Sharqiy Afrika yassitog‘ligidan boshlanib, Oq Nil va Ko‘k Nil irmog‘lari qo‘shilgach Sahroi Kabirni kesib o‘tadi va O‘rta yer dengiziga ulkan delta hosil qilib quyiladi.',
          'Kongo (Zair) — uzunligi 4 374 km, sersuvligi jihatidan Sharqiy yarimsharda 1-o‘rinda, dunyoda esa faqat Amazondan keyin 2-o‘rinda turadi. Kongo ekvatorni ikki marta kesib o‘tadi va yil bo‘yi to‘lib oqadi. G‘arbiy Afrikada Niger daryosi (4 180 km), Janubiy Afrikada esa Zambezi (mashhur Viktoriya sharsharasi joylashgan), Limpopo va Oranj daryolari oqadi.'
        ]
      },
      {
        heading: 'Afrikaning mashhur ko‘llari',
        paragraphs: [
          'Afrikadagi ko‘llarning aksariyati Sharqiy Afrika yoriqlar mintaqasida joylashgan tektonik ko‘llardir. Ular uzun, tor va juda chuqur bo‘ladi: Tanganika (chuqurligi 1 470 m — dunyoda Baykaldan keyin 2-o‘rinda), Nyasa (Malavi — 706 m) va Turkana (Rudolf).',
          'Viktoriya ko‘li esa Afrikaning maydoni jihatidan eng katta (68 800 km²) va dunyoda ikkinchi eng yirik chuchuk suvli ko‘li bo‘lib, u yer po‘stining egilgan botig‘ida joylashgani uchun uncha chuqur emas (~80 m). Chad ko‘li esa sayoz qoldiq (relikt) ko‘l bo‘lib, yomg‘irlar mavsumiga qarab maydoni keskin o‘zgarib turadi.'
        ],
        keyPoints: [
          'Eng uzun daryo: Nil (6 671 km)',
          'Eng sersuv daryo: Kongo (ekvatorni 2 marta kesib o‘tadi)',
          'Eng katta ko‘l: Viktoriya (68 800 km²)',
          'Eng chuqur ko‘l: Tanganika (1 470 m)'
        ]
      }
    ],
    terms: [
      { term: 'Tektonik ko‘l', definition: 'Yer po‘stidagi yoriq va botiqlarda suv to‘planishidan hosil bo‘lgan chuqur ko‘l (Tanganika, Nyasa).' },
      { term: 'Vadi', definition: 'Sahroi Kabir va cho‘llarda faqat kuchli jala yoqqandagina suv oqadigan quruq daryo o‘zani.' },
      { term: 'Ostona va sharshara', definition: 'Daryo o‘zanidagi qattiq tog‘ jinslaridan suvning sakrab yoki tik tushadigan joylari.' },
      { term: 'Berk havza', definition: 'Suvlari okeanga yetib bormaydigan, ichki ko‘l yoki qumliklarga singib ketadigan hudud.' }
    ],
    facts: [
      'Kongo daryosi ekvator chizig‘ini ikki marta kesib o‘tgani uchun uning irmoqlarida har doim yomg‘irli mavsum bo‘ladi va suvi hech qachon kamaymaydi.',
      'Viktoriya sharsharasining mahalliy nomi "Mosi-oa-Tunya" — "Gumburlovchi tutun" demakdir.',
      'So‘nggi 50 yilda Chad ko‘li iqlim o‘zgarishi va sug‘orish tufayli maydonining katta qismini yo‘qotgan.'
    ],
    summary: 'Afrika daryolari Atlantika, Hind okeani va berk havzalarga bo‘linadi. Eng uzun daryo Nil (6671 km), eng sersuvi Kongo. Ko‘llardan Viktoriya eng kattasi, Tanganika esa eng chuquri (1470 m) hisoblanadi.',
    miniTest: [
      {
        id: 't6-q1',
        question: 'Qaysi daryo ekvator chizig‘ini ikki marta kesib o‘tadi?',
        options: ['Nil', 'Niger', 'Kongo', 'Zambezi'],
        correctIndex: 2,
        explanation: 'Kongo daryosi janubdan boshlanib shimolga qarab ekvatorni kesib o‘tadi, so‘ng g‘arbga va janubga burilib yana ekvatorni kesib o‘tadi.'
      },
      {
        id: 't6-q2',
        question: 'Afrikaning eng chuqur ko‘li qaysi va uning chuqurligi qancha?',
        options: ['Viktoriya — 80 m', 'Chad — 11 m', 'Tanganika — 1470 m', 'Tana — 14 m'],
        correctIndex: 2,
        explanation: 'Tektonik yoriqda joylashgan Tanganika ko‘lining maksimal chuqurligi 1470 metr bo‘lib, dunyoda Baykaldan keyin ikkinchi o‘rinda turadi.'
      },
      {
        id: 't6-q3',
        question: 'Viktoriya sharsharasi qaysi daryoda joylashgan?',
        options: ['Limpopo', 'Zambezi', 'Oranj', 'Nil'],
        correctIndex: 1,
        explanation: 'Viktoriya sharsharasi Zambiya va Zimbabve chegarasidagi Zambezi daryosida joylashgan.'
      },
      {
        id: 't6-q4',
        question: 'Nil daryosi qaysi dengizga quyiladi?',
        options: ['Qizil dengizga', 'O‘rta yer dengiziga', 'Arabiston dengiziga', 'Gvineya qo‘ltig‘iga'],
        correctIndex: 1,
        explanation: 'Nil janubdan shimolga qarab oqib, Misr hududida delta hosil qilgan holda O‘rta yer dengiziga quyiladi.'
      }
    ]
  },
  {
    id: 7,
    slug: 'tabiat-zonalari',
    title: 'Tabiat zonalari',
    subtitle: 'Nam ekvatorial o‘rmonlar, savannalar, cho‘llar va doimiy yashil butazorlar',
    readTimeMinutes: 7,
    image: '/src/assets/images/hero_africa_savanna_1796361483400.jpg',
    imageCaption: 'Savanna — Afrika hududining qariyb 40 foizini egallagan eng keng tabiat zonasi',
    diagramType: 'natural-zones',
    sections: [
      {
        heading: 'Kenglik zonalligining yaqqol namoyon bo‘lishi',
        paragraphs: [
          'Afrikada relyef asosan tekislik va yassitog‘liklardan iborat bo‘lgani hamda ekvator qit’ani o‘rtasidan kesib o‘tgani uchun tabiat zonalari shimol va janubga qarab juda chiroyli va izchil tartibda almashinadi.',
          'Har bir tabiat zonasi o‘zining iqlimi, tuproq turi (qizil-sariq ferrallit, qizil-qo‘ng‘ir, cho‘l qumlari) va o‘simlik-hayvonot dunyosi bilan ajralib turadi.'
        ]
      },
      {
        heading: 'Ekvatorial o‘rmonlar (Gileya) va Savannalar',
        paragraphs: [
          'Ekvator bo‘ylab Kongo botig‘i va Gvineya qo‘ltig‘i sohillarida nam ekvatorial o‘rmonlar — gileya zonasi joylashgan. Bu yerda issiq va nam iqlimda qizil-sariq ferrallit tuproqlarda ko‘p qavatli (4–5 yarusli), doimiy yashil qalin o‘rmonlar o‘sadi.',
          'Ekvatorial o‘rmonlarni shimol, sharq va janubdan savannalar va siyrak o‘rmonlar zonasi o‘rab turadi. Savannalar Afrika qit’asi maydonining qariyb 40 foizini egallaydi! Bu yerda qizil-qo‘ng‘ir tuproqlarda baland o‘tlar (fil o‘ti) orasida yakka-yakka baobab va soyabonsimon akatsiya daraxtlari o‘sadi.'
        ]
      },
      {
        heading: 'Cho‘llar, chala cho‘llar va subtropik zonalar',
        paragraphs: [
          'Tropik kengliklarda cho‘llar va chala cho‘llar zonasi katta maydonni egallaydi. Shimolda — dunyodagi eng katta issiq cho‘l Sahroi Kabir (9 mln km² ga yaqin), janubda esa Namib cho‘li va Kalahari chala cho‘li joylashgan. Cho‘llarda tuproq juda yupqa, faqat yer osti suvlari chiqqan vohalardagina hayot qaynaydi.',
          'Qit’aning chekka shimoli (Atlas tog‘lari etaklari) va chekka janubida (Kap tog‘lari atrofi) doimiy yashil qattiq bargli o‘rmonlar va butazorlar zonasi joylashgan. Tog‘li hududlarda esa balandlik mintaqalanishi mavjud.'
        ],
        keyPoints: [
          'Gileya (ekvatorial o‘rmon) — Kongo botig‘i va Gvineya sohili',
          'Savanna — Afrika hududining ~40% qismi',
          'Tropik cho‘llar — Sahroi Kabir, Namib, Kalahari',
          'Subtropik qattiq bargli o‘rmonlar — chekka shimol va janub'
        ]
      }
    ],
    terms: [
      { term: 'Gileya', definition: 'Ekvator yaqinidagi doimiy yashil, sernam va ko‘p qavatli tropik o‘rmonlar.' },
      { term: 'Savanna', definition: 'Asosan baland o‘tlar va yakka daraxtlar (baobab, akatsiya) o‘sadigan subekvatorial tekislik.' },
      { term: 'Voha', definition: 'Cho‘lda yer osti suvlari yuzaga chiqqan yoki daryo o‘tgan yam-yashil unumdor joy.' },
      { term: 'Ferrallit tuproq', definition: 'Temir va alyuminiy oksidlariga boy bo‘lgani uchun qizil-sariq tusdagi tropik o‘rmon tuprog‘i.' }
    ],
    facts: [
      'Sahroi Kabirning kattaligi deyarli butun AQSh yoki Xitoy hududiga teng.',
      'Savannada yomg‘irlar mavsumida o‘tlarning bo‘yi 3–4 metrgacha ko‘tariladi, qurg‘oqchilikda esa sarg‘ayib quriydi.',
      'Kilimanjaro tog‘ida etagidan cho‘qqisigacha savannadan tortib abadiy qor va muzliklargacha barcha mintaqalarni ko‘rish mumkin.'
    ],
    summary: 'Afrikada tabiat zonalari ekvatordan ikki tomonga simmetrik joylashgan: nam ekvatorial o‘rmonlar (gileya), savannalar (~40%), tropik cho‘llar (Sahroi Kabir, Namib, Kalahari) va subtropik qattiq bargli o‘rmonlar.',
    miniTest: [
      {
        id: 't7-q1',
        question: 'Afrika hududining qariyb 40 foizini qaysi tabiat zonasi egallaydi?',
        options: ['Nam ekvatorial o‘rmonlar', 'Savannalar va siyrak o‘rmonlar', 'Tundra', 'Subtropik o‘rmonlar'],
        correctIndex: 1,
        explanation: 'Savannalar Afrika qit’asidagi eng katta maydonni (qariyb 40%) egallovchi tabiat zonasidir.'
      },
      {
        id: 't7-q2',
        question: 'Afrikadagi nam ekvatorial o‘rmonlar yana qanday nom bilan ataladi?',
        options: ['Tayga', 'Gileya', 'Pampa', 'Skreb'],
        correctIndex: 1,
        explanation: 'Kongo botig‘idagi ko‘p qavatli doimiy yashil ekvatorial o‘rmonlar geografiyada "gileya" deb ataladi.'
      },
      {
        id: 't7-q3',
        question: 'Qizil-sariq ferrallit tuproqlar qaysi zonaga xos?',
        options: ['Cho‘llarga', 'Nam ekvatorial o‘rmonlarga', 'Baland tog‘ muzliklariga', 'O‘rta yer dengizi sohiliga'],
        correctIndex: 1,
        explanation: 'Nam va issiq ekvatorial o‘rmonlarda temir moddasi ko‘pligi tufayli qizil-sariq ferrallit tuproqlar shakllanadi.'
      },
      {
        id: 't7-q4',
        question: 'Afrikaning janubida joylashgan mashhur qirg‘oq cho‘li qaysi?',
        options: ['Sahroi Kabir', 'Namib', 'Atakama', 'Qizilqum'],
        correctIndex: 1,
        explanation: 'Namib cho‘li Afrikaning janubi-g‘arbida, Atlantika okeani sohilida joylashgan.'
      }
    ]
  },
  {
    id: 8,
    slug: 'osimlik-hayvonot',
    title: 'O‘simlik va hayvonot dunyosi',
    subtitle: 'Baobab va velvichiya, sherlar, fillar, okapi hamda Madagaskar endemiklari',
    readTimeMinutes: 7,
    image: '/src/assets/images/africa_wildlife_savanna_1796361483906.jpg',
    imageCaption: 'Afrika savannalari — yirik o‘txo‘r va yirtqich hayvonlarning eng boy maskani',
    diagramType: 'biosphere-layers',
    sections: [
      {
        heading: 'Ekvatorial o‘rmonlarning boy olami',
        paragraphs: [
          'Nam ekvatorial o‘rmonlarda minglab turdagi daraxtlar o‘sadi. Yuqori qavatda bo‘yi 60–80 metrga yetadigan seyba, qizil daraxt (mahagoni), qora daraxt (eben), moyli palma va kauchukli lianalar uchraydi. Yog‘ochi qattiq va qimmatbaho daraxtlar Afrikadan eksport qilinadi.',
          'Bu o‘rmonlarning hayvonot dunyosi ham betakror: daraxtlarda shimpanze, pavian, qushlar va hasharotlar, yerda esa odamsimon maymun — gorilla, pakana begemot va faqat Kongo o‘rmonlarida uchraydigan noyob okapi yashaydi.'
        ]
      },
      {
        heading: 'Savanna o‘simliklari va yirik hayvonlari',
        paragraphs: [
          'Savannaning ramzi — bahaybat baobab daraxtidir. Uning tanasi yo‘g‘on (diametri 9–10 metrgacha), g‘ovak bo‘lib, yomg‘irli mavsumda o‘zida minglab litr suv to‘plab qurg‘oqchilikdan omon qoladi. Shuningdek, soyabonsimon akatsiya va dum palma ko‘p uchraydi.',
          'Yer yuzida eng ko‘p yirik hayvonlar aynan Afrika savannalarida jamlangan: Afrika fili (quruqlikdagi eng katta hayvon), jirafa (eng baland hayvon), karkidon, begemot, zebra, antilopa va Afrika tuyaqushi (strauss). Yirtqichlardan sher, gepard (dunyodagi eng tez yuguruvchi hayvon), leopard, sirtlon va daryolarda Nil timsohi yashaydi.'
        ]
      },
      {
        heading: 'Cho‘llar va Madagaskar oroli endemiklari',
        paragraphs: [
          'Sahroi Kabir vohalarida xurmo (finik) palmasi o‘sadi, cho‘lda esa bir o‘rkachli tuya, addaks antilopasi va katta quloqli fennek tulkisi yashaydi. Namib cho‘lida 2000 yilgacha yashaydigan g‘aroyib velvichiya o‘simligi o‘sadi — uning faqat ikkita uzun lentasimon bargi bo‘ladi.',
          'Madagaskar oroli materikdan qadimda ajralgani uchun unda dunyoning boshqa hech bir joyida uchramaydigan endemik turlar — turli lemurlar, sayyohlar daraxti (ravenala) va noyob xameleonlar saqlanib qolgan.'
        ],
        keyPoints: [
          'Ekvatorial o‘rmon: moyli palma, qora daraxt, gorilla, shimpanze, okapi',
          'Savanna: baobab, akatsiya, fil, jirafa, sher, gepard, zebra',
          'Cho‘l: xurmo palmasi, velvichiya, fennek tulkisi',
          'Madagaskar endemigi: lemur va sayyohlar daraxti'
        ]
      }
    ],
    terms: [
      { term: 'Baobab', definition: 'Savannada o‘sadigan, tanasida katta miqdorda suv saqlay oladigan ulkan daraxt.' },
      { term: 'Endemik', definition: 'Faqat ma’lum bir geografik hududdagina tarqalgan, boshqa joyda uchramaydigan o‘simlik yoki hayvon turi.' },
      { term: 'Velvichiya', definition: 'Namib cho‘lida o‘sadigan, ikkita uzun bargi yuzlab yillar davomida o‘suvchi noyob o‘simlik.' },
      { term: 'Okapi', definition: 'Kongo o‘rmonlarida yashovchi, jirafaga qarindosh noyob tuyoqli hayvon.' }
    ],
    facts: [
      'Gepard soatiga 110–120 km tezlikda yugura oladi va quruqlikdagi eng tezkor hayvon hisoblanadi.',
      'Baobab daraxti 1000 yildan 3000 yilgacha umr ko‘rishi mumkin.',
      'Afrika fili quloqlarining shakli xuddi Afrika qit’asi xaritasiga o‘xshaydi.'
    ],
    summary: 'Afrikaning o‘simlik va hayvonot dunyosi tabiat zonalariga moslashgan: gileyada maymunlar va qimmatbaho daraxtlar; savannada baobab, fil, jirafa, sher; cho‘llarda velvichiya va xurmo; Madagaskarda esa lemurlar kabi endemiklar yashaydi.',
    miniTest: [
      {
        id: 't8-q1',
        question: 'Qaysi o‘simlik faqat Namib cho‘lida o‘sadigan noyob endemik hisoblanadi?',
        options: ['Baobab', 'Velvichiya', 'Moyli palma', 'Kauchuk daraxti'],
        correctIndex: 1,
        explanation: 'Velvichiya Namib cho‘lining tumanlaridan namlik olib yashaydigan g‘aroyib endemik o‘simlikdir.'
      },
      {
        id: 't8-q2',
        question: 'Madagaskar orolining eng mashhur endemik hayvoni qaysi?',
        options: ['Gorilla', 'Lemur', 'Jirafa', 'Okapi'],
        correctIndex: 1,
        explanation: 'Lemurlar tabiiy sharoitda faqat Madagaskar orolida (va yaqin Komor orollarida) yashaydi.'
      },
      {
        id: 't8-q3',
        question: 'Kongo o‘rmonlarida uchraydigan "o‘rmon jirafasi" sifatida tanilgan hayvon nima?',
        options: ['Zebra', 'Okapi', 'Fennek', 'Antilopa'],
        correctIndex: 1,
        explanation: 'Okapi — jirafalar oilasiga mansub bo‘lib, Kongo Demokratik Respublikasining zich tropik o‘rmonlarida yashaydi.'
      },
      {
        id: 't8-q4',
        question: 'Baobab daraxtining yo‘g‘on tanasi unga qanday yordam beradi?',
        options: ['Tezroq o‘sishga', 'Yomg‘irli mavsumda suv zaxirasini to‘plashga', 'Shamoldan uchib ketmaslikka', 'Muzlashdan saqlanishga'],
        correctIndex: 1,
        explanation: 'Baobabning g‘ovak tanasi nam mavsumda katta hajmda suv saqlaydi va uzoq qurg‘oqchilikda shu suv hisobiga yashaydi.'
      }
    ]
  },
  {
    id: 9,
    slug: 'aholisi-davlatlari',
    title: 'Aholisi va davlatlari',
    subtitle: 'Irqlar va xalqlar, aholi o‘sishi hamda 54 ta mustaqil davlatning siyosiy xaritasi',
    readTimeMinutes: 7,
    image: '/src/assets/images/africa_nile_river_1796361484930.jpg',
    imageCaption: 'Nil vodiysi — Afrikadagi aholi eng zich joylashgan qadimiy dehqonchilik hududlaridan biri',
    diagramType: 'demographics',
    sections: [
      {
        heading: 'Aholi soni, o‘sishi va joylashuvi',
        paragraphs: [
          'Afrika aholi soni bo‘yicha Yevrosiyodan keyin ikkinchi o‘rinda turadi — qit’ada 1,45 milliarddan ortiq kishi yashaydi. Afrika aholining tabiiy o‘sish sur’ati bo‘yicha dunyoda birinchi o‘rinda turadi (aholisining katta qismini yoshlar tashkil etadi).',
          'Aholi hudud bo‘ylab juda notekis joylashgan: Sahroi Kabir va Namib kabi cho‘llarda aholi nihoyatda siyrak (1 km² ga 1 kishidan kam), aksincha Nil vodiysi va deltasi, Gvineya qo‘ltig‘i sohillari hamda Viktoriya ko‘li atrofida aholi juda zich yashaydi.'
        ]
      },
      {
        heading: 'Irqlar va xalqlar xilma-xilligi',
        paragraphs: [
          'Afrikada Yer sharining uchta asosiy irqi vakillari yashaydi. Sahroi Kabirdan janubda ekvatorial (negroid) irq vakillari ustunlik qiladi: baland bo‘yli masailar va tutsilar, G‘arbiy Afrikada yoruba va xausa xalqlari, shuningdek Kongo o‘rmonlarida dunyodagi eng pakana xalqlar — pigmeylar (bo‘yi 140–150 sm), Kalahari cho‘lida esa bushmenlar yashaydi.',
          'Shimoliy Afrikada (Sahroi Kabirdan shimolda) yevropoid irqiga mansub arablar va barbarlar istiqomat qiladi. Efiopiya va Somali hududlarida o‘tish (efiopiya) irqi shakllangan, Madagaskar orolida esa mongoloid va negroid irqlar aralashgan malagasiylar yashaydi.'
        ]
      },
      {
        heading: 'Siyosiy xaritasi va yirik davlatlari',
        paragraphs: [
          'Hozirgi kunda Afrikada 54 ta mustaqil davlat mavjud (dunyo qit’alari orasida davlatlar soni bo‘yicha eng ko‘pi). XX asr o‘rtalarigacha deyarli butun qit’a Yevropa davlatlarining mustamlakasi bo‘lgan, 1960-yil esa tarixga "Afrika yili" sifatida kirdi — o‘sha yili bir yo‘la 17 ta davlat mustaqillikka erishdi.',
          'Maydoni bo‘yicha eng katta davlat — Jazoir (2,38 mln km²), ikkinchi — Kongo DR. Aholisi bo‘yicha eng yirik davlat — Nigeriya (225 mln dan ortiq), keyin Efiopiya va Misr turadi. Iqtisodiy jihatdan eng rivojlangan davlatlar qatoriga Janubiy Afrika Respublikasi, Misr, Marokash, Jazoir, Nigeriya va Keniya kiradi.'
        ],
        keyPoints: [
          'Mustaqil davlatlar soni: 54 ta',
          'Maydoni eng katta davlat: Jazoir (2,38 mln km²)',
          'Aholisi eng ko‘p davlat: Nigeriya (>225 mln)',
          '1960-yil — "Afrika yili" (17 ta davlat mustaqillik olgan)'
        ]
      }
    ],
    terms: [
      { term: 'Afrika yili', definition: '1960-yil — Afrikada bir vaqtda 17 ta mustaqil davlat tashkil topgan tarixiy yil.' },
      { term: 'Pigmeylar', definition: 'Kongo botig‘idagi nam ekvatorial o‘rmonlarda yashovchi bo‘yi past (140–150 sm) mahalliy xalq.' },
      { term: 'Barbarlar', definition: 'Shimoliy Afrikaning (Marokash, Jazoir, Tunis) tub aholisi.' },
      { term: 'Tabiiy o‘sish', definition: 'Ma’lum vaqt ichida tug‘ilganlar va vafot etganlar soni o‘rtasidagi farq.' }
    ],
    facts: [
      'Afrikada 2000 dan ortiq tilda so‘zlashiladi — bu dunyodagi tillarning qariyb uchdan bir qismidir.',
      'Qohira (Misr) va Lagos (Nigeriya) Afrikaning 20 milliondan ortiq aholiga ega eng yirik megapolislaridir.',
      'O‘zbekiston Respublikasi Afrikaning Misr, Jazoir, Marokash va Janubiy Afrika kabi davlatlari bilan diplomatik va savdo aloqalarini rivojlantirmoqda.'
    ],
    summary: 'Afrikada 1,45 mlrd dan ortiq aholi va 54 ta mustaqil davlat bor. Shimolda arablar va barbarlar (yevropoid), markaz va janubda esa negroid xalqlari yashaydi. Eng katta davlat Jazoir, aholisi eng ko‘pi Nigeriyadir.',
    miniTest: [
      {
        id: 't9-q1',
        question: 'Hozirgi kunda Afrikada nechta mustaqil davlat mavjud?',
        options: ['38 ta', '46 ta', '54 ta', '62 ta'],
        correctIndex: 2,
        explanation: 'Afrikada jami 54 ta BMT tomonidan tan olingan mustaqil suveren davlat bor.'
      },
      {
        id: 't9-q2',
        question: 'Afrikaning maydoni jihatidan eng katta davlati qaysi?',
        options: ['Misr', 'Jazoir', 'Nigeriya', 'Janubiy Afrika Respublikasi'],
        correctIndex: 1,
        explanation: '2011-yilda Sudan ikkiga bo‘linganidan so‘ng Jazoir (2,38 mln km²) Afrikaning maydoni eng katta davlatiga aylandi.'
      },
      {
        id: 't9-q3',
        question: 'Afrikada aholisi eng ko‘p bo‘lgan davlat qaysi?',
        options: ['Efiopiya', 'Misr', 'Nigeriya', 'Keniya'],
        correctIndex: 2,
        explanation: 'Nigeriya 225 milliondan ortiq aholisi bilan Afrikada mutlaq birinchi o‘rinda turadi.'
      },
      {
        id: 't9-q4',
        question: 'Tarixda 1960-yil nima uchun "Afrika yili" deb nomlangan?',
        options: ['Eng issiq yil bo‘lgani uchun', '17 ta Afrika davlati mustaqillikka erishgani uchun', 'Suvaysh kanali ochilgani uchun', 'Kilimanjaro otilgani uchun'],
        correctIndex: 1,
        explanation: '1960-yilda Afrikadagi 17 ta mustamlaka hudud ozodlikka chiqib mustaqil davlatga aylangan.'
      }
    ]
  },
  {
    id: 10,
    slug: 'boyliklar-ekologiya',
    title: 'Afrikaning tabiiy boyliklari va ekologik muammolari',
    subtitle: 'Cho‘llashish, o‘rmonlar qisqarishi, milliy bog‘lar va "Buyuk Yashil Devor"',
    readTimeMinutes: 7,
    image: '/src/assets/images/africa_wildlife_savanna_1796361483906.jpg',
    imageCaption: 'Serengeti va Ngorongoro kabi milliy bog‘lar noyob hayvonlarni asrab qolishga xizmat qilmoqda',
    diagramType: 'ecology-balance',
    sections: [
      {
        heading: 'Asosiy ekologik muammolar',
        paragraphs: [
          'Afrika tabiatiga inson xo‘jalik faoliyati va iqlim o‘zgarishi jiddiy ta’sir ko‘rsatmoqda. Eng xavfli muammolardan biri — cho‘llashish jarayonidir. Sahroi Kabirning janubiy chekkasi (Sahel mintaqasi) noto‘g‘ri yaylov chorvachiligi, daraxtlarning o‘tin uchun kesilishi va qurg‘oqchilik tufayli har yili janubga tomon kengayib bormoqda.',
          'Ikkinchi yirik muammo — Kongo havzasi va G‘arbiy Afrikadagi qimmatbaho ekvatorial o‘rmonlarning kesilishidir. O‘rmonlar yo‘qolishi bilan tuproq eroziyasi kuchayadi va noyob hayvonlar yashash joyidan ayriladi. Shuningdek, Chad ko‘lining qurib borishi millionlab aholini ichimlik suvi va baliqchilikdan mahrum qilmoqda.'
        ]
      },
      {
        heading: 'Noyob hayvonot dunyosini muhofaza qilish',
        paragraphs: [
          'Brakonyerlik (noqonuniy ov) fillar va karkidonlar sonini keskin kamaytirib yuborgan. Bu boylikni saqlab qolish uchun Afrikada yirik milliy bog‘lar va qo‘riqxonalar tashkil etilgan. Ular qatoriga Serengeti va Ngorongoro (Tanzaniya), Kryuger (JAR), Virunga (Kongo DR) hamda Masai-Mara (Keniya) kiradi.',
          'Ekoturizm ko‘plab Afrika davlatlari (ayniqsa Keniya, Tanzaniya, Botsvana) iqtisodiyotiga katta daromad keltirib, tabiatni asrashga moliyaviy imkon yaratmoqda.'
        ]
      },
      {
        heading: 'Tabiiy boyliklardan oqilona foydalanish va "Buyuk Yashil Devor"',
        paragraphs: [
          'Cho‘llashishga qarshi kurashish maqsadida Afrika davlatlari birgalikda "Buyuk Yashil Devor" (Great Green Wall) loyihasini amalga oshirmoqdalar. Unga ko‘ra, Senegaldan Jibutigacha — 8 000 km uzunlikda daraxtlar va butazorlar belbog‘i barpo etilmoqda.',
          'Bundan tashqari, Sahroi Kabir va Janubiy Afrikada ulkan quyosh elektr stansiyalari (masalan, Marokashdagi "Noor Ouarzazate" majmuasi) qurilib, qayta tiklanuvchi energiyadan foydalanish yo‘lga qo‘yilmoqda.'
        ],
        keyPoints: [
          'Sahel mintaqasida cho‘llashish — eng dolzarb ekologik muammo',
          'Mashhur milliy bog‘lar: Serengeti, Kryuger, Ngorongoro, Virunga',
          '"Buyuk Yashil Devor" — 8 000 km uzunlikdagi daraxtzor belbog‘i loyihasi'
        ]
      }
    ],
    terms: [
      { term: 'Cho‘llashish', definition: 'Tabiiy omillar va inson faoliyati natijasida unumdor yerlar va savannalarning cho‘lga aylanishi.' },
      { term: 'Sahel', definition: 'Sahroi Kabir bilan savanna oralig‘ida joylashgan, qurg‘oqchilikka moyil o‘tish mintaqasi.' },
      { term: 'Milliy bog‘', definition: 'Tabiatni muhofaza qilish bilan birga sayyohlar ham tashrif buyura oladigan qo‘riqlanadigan hudud.' },
      { term: 'Buyuk Yashil Devor', definition: 'Sahroi Kabir kengayishini to‘xtatish uchun Afrika bo‘ylab yaratilayotgan yashil o‘rmon mintaqasi.' }
    ],
    facts: [
      'Serengeti milliy bog‘ida har yili 1,5 milliondan ortiq gnu antilopasi va zebralar suv hamda o‘t izlab buyuk ko‘chish (migratsiya) qiladi.',
      'Marokashdagi "Noor" quyosh elektr stansiyasi dunyodagi eng yirik quyosh stansiyalaridan biridir.',
      'Virunga milliy bog‘i dunyodagi kamyob tog‘ gorillalari saqlanib qolgan asosiy makonlardan biridir.'
    ],
    summary: 'Afrikaning asosiy ekologik muammolari — Sahel mintaqasidagi cho‘llashish, o‘rmonlar kesilishi, Chad ko‘lining qurishi va brakonyerlik. Ularga qarshi Serengeti, Kryuger kabi milliy bog‘lar va "Buyuk Yashil Devor" loyihasi amalga oshirilmoqda.',
    miniTest: [
      {
        id: 't10-q1',
        question: 'Sahroi Kabir kengayishini to‘xtatishga qaratilgan xalqaro loyiha qanday nomlanadi?',
        options: ['Yashil Afrika ko‘prik', 'Buyuk Yashil Devor', 'Sahro kanali', 'Nil bog‘i'],
        correctIndex: 1,
        explanation: 'Senegaldan Jibutigacha 8000 km masofada o‘rmon-butazorlar ekishga qaratilgan loyiha "Buyuk Yashil Devor" deb ataladi.'
      },
      {
        id: 't10-q2',
        question: 'Mashhur Serengeti milliy bog‘i qaysi davlat hududida joylashgan?',
        options: ['Misr', 'Tanzaniya', 'Marokash', 'Nigeriya'],
        correctIndex: 1,
        explanation: 'Serengeti milliy bog‘i Sharqiy Afrikadagi Tanzaniya davlatida joylashgan.'
      },
      {
        id: 't10-q3',
        question: 'Qaysi ko‘l so‘nggi o‘n yilliklarda maydoni keskin qisqarib ketishi bilan ekologik muammo markazida turibdi?',
        options: ['Tanganika', 'Chad', 'Nyasa', 'Viktoriya'],
        correctIndex: 1,
        explanation: 'Chad ko‘li iqlim isishi va sug‘orish uchun suv ko‘p olinishi natijasida keskin sayozlashib bormoqda.'
      },
      {
        id: 't10-q4',
        question: 'Sahel mintaqasi Afrikaning qaysi qismida joylashgan?',
        options: ['Madagaskarda', 'Sahroi Kabirning janubiy chekkasi va savanna oralig‘ida', 'Kap tog‘larida', 'Kongo botig‘i markazida'],
        correctIndex: 1,
        explanation: 'Sahel — Sahroi Kabir cho‘li bilan tropik savanna o‘rtasida cho‘zilgan yarim qurg‘oqchil o‘tish zonasidir.'
      }
    ]
  }
];
