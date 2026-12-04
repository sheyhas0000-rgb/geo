import { MapGeographicFeature } from '../types';

export const MAP_FEATURES: MapGeographicFeature[] = [
  // RIVERS
  {
    id: 'river-nil',
    type: 'river',
    nameUz: 'Nil daryosi',
    subtitle: 'Afrikaning eng uzun daryosi',
    coords: [32.5, 21.5],
    pathCoords: [
      [30.5, -2.5],
      [32.4, 0.4],
      [31.6, 4.8],
      [31.0, 9.5],
      [32.55, 15.6],
      [33.8, 17.8],
      [31.8, 19.2],
      [32.9, 24.1],
      [31.2, 27.5],
      [31.2, 30.1],
      [30.9, 31.5]
    ],
    metrics: [
      { label: 'Uzunligi', value: '6 671 km' },
      { label: 'Havza maydoni', value: '3 349 000 km²' },
      { label: 'Quyilishi', value: 'O‘rta yer dengizi' }
    ],
    description: 'Sharqiy Afrika yassitog‘ligidan (Kagera) boshlanib, Oq Nil va Ko‘k Nil irmog‘lari qo‘shilgan holda Sahroi Kabirni kesib o‘tadi va O‘rta yer dengiziga delta hosil qilib quyiladi.'
  },
  {
    id: 'river-kongo',
    type: 'river',
    nameUz: 'Kongo daryosi',
    subtitle: 'Afrikaning eng sersuv daryosi',
    coords: [21.0, 0.8],
    pathCoords: [
      [27.5, -10.5],
      [26.0, -6.0],
      [25.2, 0.5],
      [22.5, 2.2],
      [19.0, 1.8],
      [16.5, -1.5],
      [15.3, -4.3],
      [12.4, -6.0]
    ],
    metrics: [
      { label: 'Uzunligi', value: '4 374 km' },
      { label: 'Havza maydoni', value: '3 691 000 km²' },
      { label: 'Quyilishi', value: 'Atlantika okeani' }
    ],
    description: 'Ekvator chizig‘ini ikki marta kesib o‘tadigan yagona yirik daryo. Sersuvligi bo‘yicha dunyoda Amazondan keyin 2-o‘rinda turadi.'
  },
  {
    id: 'river-niger',
    type: 'river',
    nameUz: 'Niger daryosi',
    subtitle: 'G‘arbiy Afrikaning bosh daryosi',
    coords: [-1.5, 16.5],
    pathCoords: [
      [-10.5, 9.2],
      [-7.9, 12.6],
      [-4.2, 14.5],
      [-3.0, 16.8],
      [0.2, 16.0],
      [2.1, 13.5],
      [4.5, 11.5],
      [6.7, 7.8],
      [6.0, 4.6]
    ],
    metrics: [
      { label: 'Uzunligi', value: '4 180 km' },
      { label: 'Havza maydoni', value: '2 117 000 km²' },
      { label: 'Quyilishi', value: 'Gvineya qo‘ltig‘i' }
    ],
    description: 'Futa-Jallon tog‘laridan boshlanib, Sahel hududida ulkan yoy yasaydi va Gvineya qo‘ltig‘iga yirik delta bilan quyiladi.'
  },
  {
    id: 'river-zambezi',
    type: 'river',
    nameUz: 'Zambezi daryosi',
    subtitle: 'Viktoriya sharsharasi joylashgan daryo',
    coords: [27.5, -17.2],
    pathCoords: [
      [24.3, -11.4],
      [23.2, -15.5],
      [25.85, -17.9],
      [28.8, -16.5],
      [33.5, -16.2],
      [36.3, -18.8]
    ],
    metrics: [
      { label: 'Uzunligi', value: '2 574 km' },
      { label: 'Havza maydoni', value: '1 332 000 km²' },
      { label: 'Quyilishi', value: 'Hind okeani' }
    ],
    description: 'Hind okeani havzasiga mansub Afrikaning eng yirik daryosi. O‘rta oqimida mashhur Viktoriya sharsharasi (balandligi ~108 m) joylashgan.'
  },
  {
    id: 'river-oranj',
    type: 'river',
    nameUz: 'Oranj daryosi',
    subtitle: 'Janubiy Afrikaning eng uzun daryosi',
    coords: [21.5, -28.6],
    pathCoords: [
      [29.0, -29.3],
      [25.5, -29.9],
      [21.2, -28.5],
      [17.8, -28.8],
      [16.45, -28.6]
    ],
    metrics: [
      { label: 'Uzunligi', value: '2 200 km' },
      { label: 'Boshlanishi', value: 'Drakon tog‘lari' },
      { label: 'Quyilishi', value: 'Atlantika okeani' }
    ],
    description: 'Drakon tog‘laridan boshlanib, Kalahari va Namib chekkalaridan o‘tgan holda Atlantika okeaniga quyiladi.'
  },
  {
    id: 'river-limpopo',
    type: 'river',
    nameUz: 'Limpopo daryosi',
    subtitle: 'Janubiy tropikni ikki marta kesuvchi daryo',
    coords: [29.8, -22.5],
    pathCoords: [
      [27.5, -24.2],
      [26.8, -23.0],
      [29.5, -22.2],
      [31.9, -22.5],
      [33.6, -24.9]
    ],
    metrics: [
      { label: 'Uzunligi', value: '1 750 km' },
      { label: 'Havza maydoni', value: '415 000 km²' },
      { label: 'Quyilishi', value: 'Hind okeani' }
    ],
    description: 'Janubiy Afrikadan oqib o‘tib Hind okeaniga quyiladi; quyi qismida timsohlar ko‘p uchragani uchun "Timsoh daryosi" deb ham ataladi.'
  },

  // LAKES
  {
    id: 'lake-viktoriya',
    type: 'lake',
    nameUz: 'Viktoriya ko‘li',
    subtitle: 'Afrikaning eng katta ko‘li',
    coords: [33.0, -1.2],
    metrics: [
      { label: 'Maydoni', value: '68 800 km²' },
      { label: 'Maksimal chuqurligi', value: '80 m' },
      { label: 'Turi', value: 'Tektonik egik botiq' }
    ],
    description: 'Tanzaniya, Uganda va Keniya chegarasida joylashgan Afrikaning eng yirik va dunyoning ikkinchi eng katta chuchuk suvli ko‘li. Undan Oq Nil boshlanadi.'
  },
  {
    id: 'lake-tanganika',
    type: 'lake',
    nameUz: 'Tanganika ko‘li',
    subtitle: 'Afrikaning eng chuqur ko‘li',
    coords: [29.6, -6.2],
    metrics: [
      { label: 'Uzunligi', value: '673 km' },
      { label: 'Maksimal chuqurligi', value: '1 470 m' },
      { label: 'Turi', value: 'Rift (tektonik yoriq)' }
    ],
    description: 'Sharqiy Afrika yoriqlar mintaqasida joylashgan dunyodagi eng uzun chuchuk suvli ko‘l va Baykaldan keyin 2-eng chuqur ko‘l.'
  },
  {
    id: 'lake-nyasa',
    type: 'lake',
    nameUz: 'Nyasa (Malavi) ko‘li',
    subtitle: 'Sharqiy Afrika rift ko‘li',
    coords: [34.5, -12.0],
    metrics: [
      { label: 'Maydoni', value: '29 600 km²' },
      { label: 'Maksimal chuqurligi', value: '706 m' },
      { label: 'Baliq turlari', value: '1000+ tur' }
    ],
    description: 'Malavi, Mozambik va Tanzaniya oralig‘idagi chuqur tektonik ko‘l bo‘lib, noyob chuchuk suv baliqlariga boy.'
  },
  {
    id: 'lake-chad',
    type: 'lake',
    nameUz: 'Chad ko‘li',
    subtitle: 'Saheldagi sayoz relikt ko‘l',
    coords: [14.1, 13.1],
    metrics: [
      { label: 'O‘rtacha chuqurligi', value: '1.5 – 4 m' },
      { label: 'Turi', value: 'Relikt (berk havza)' },
      { label: 'Chegaradoshlar', value: 'Chad, Nigeriya, Niger, Kamerun' }
    ],
    description: 'Qadimiy yirik ko‘lning qoldig‘i. Suvi sayoz bo‘lib, iqlim va yog‘ingarchilikka qarab maydoni doimiy o‘zgarib turadi.'
  },
  {
    id: 'lake-turkana',
    type: 'lake',
    nameUz: 'Turkana (Rudolf) ko‘li',
    subtitle: 'Eng katta cho‘l-ishqorli rift ko‘li',
    coords: [36.0, 3.6],
    metrics: [
      { label: 'Maydoni', value: '6 405 km²' },
      { label: 'Maksimal chuqurligi', value: '109 m' },
      { label: 'Joylashuvi', value: 'Keniya shimoli' }
    ],
    description: 'Sharqiy Afrika rift vodiysida joylashgan, suvi biroz sho‘r bo‘lgan yirik ko‘l.'
  },

  // MOUNTAINS
  {
    id: 'mtn-kilimanjaro',
    type: 'mountain',
    nameUz: 'Kilimanjaro tog‘i',
    subtitle: 'Afrikaning eng baland nuqtasi',
    coords: [37.35, -3.07],
    metrics: [
      { label: 'Balandligi', value: '5 895 m' },
      { label: 'Kelib chiqishi', value: 'So‘ngan vulqon' },
      { label: 'Davlat', value: 'Tanzaniya' }
    ],
    description: 'Ekvatordan atigi 3° janubda joylashgan bo‘lsa-da, cho‘qqisida qor va muzliklar saqlanib qolgan yakka ulkan vulqon massivi.'
  },
  {
    id: 'mtn-atlas',
    type: 'mountain',
    nameUz: 'Atlas tog‘lari',
    subtitle: 'Shimoli-g‘arbiy burmali tog‘lar',
    coords: [-5.0, 32.5],
    metrics: [
      { label: 'Eng baland nuqtasi', value: 'Tubkal (4 167 m)' },
      { label: 'Uzunligi', value: '~2 500 km' },
      { label: 'Davlatlar', value: 'Marokash, Jazoir, Tunis' }
    ],
    description: 'Alp burmalanishida hosil bo‘lgan, O‘rta yer dengizi va Sahroi Kabirni ajratib turuvchi yirik tog‘ tizimi.'
  },
  {
    id: 'mtn-efiopiya',
    type: 'mountain',
    nameUz: 'Efiopiya tog‘ligi',
    subtitle: 'Afrikaning eng yirik yassitog‘ligi',
    coords: [38.5, 10.5],
    metrics: [
      { label: 'Eng baland nuqtasi', value: 'Ras-Dashen (4 550 m)' },
      { label: 'O‘rtacha balandligi', value: '2 000 – 3 000 m' },
      { label: 'Ahamiyati', value: 'Ko‘k Nil manbai' }
    ],
    description: 'Bazalt lavalar bilan qoplangan baland tog‘lik; bu yerdan Ko‘k Nil daryosi boshlanadi va qimmatli madaniy o‘simliklar o‘sadi.'
  },
  {
    id: 'mtn-drakon',
    type: 'mountain',
    nameUz: 'Drakon tog‘lari',
    subtitle: 'Janubiy Afrikaning sharqiy devori',
    coords: [29.2, -29.2],
    metrics: [
      { label: 'Eng baland nuqtasi', value: 'Tabana-Ntlenyana (3 482 m)' },
      { label: 'Uzunligi', value: '~1 000 km' },
      { label: 'Davlatlar', value: 'JAR, Lesoto' }
    ],
    description: 'Hind okeani tomondan keskin zinapoyasimon ko‘tarilgan tog‘ tizmasi; Oranj daryosining boshlanish joyi.'
  },

  // DESERTS
  {
    id: 'desert-sahara',
    type: 'desert',
    nameUz: 'Sahroi Kabir',
    subtitle: 'Dunyodagi eng katta issiq cho‘l',
    coords: [12.0, 23.0],
    metrics: [
      { label: 'Maydoni', value: '~9 000 000 km²' },
      { label: 'Harorat rekordi', value: '+55°C atrofida' },
      { label: 'Yillik yog‘in', value: '< 50 mm' }
    ],
    description: 'Afrikaning shimoliy qismini to‘liq qamrab olgan, 10 dan ortiq davlat hududiga yoyilgan ulkan tropik cho‘l. Qumli (erg), toshloq (hamada) va shag‘alli hududlardan iborat.'
  },
  {
    id: 'desert-namib',
    type: 'desert',
    nameUz: 'Namib cho‘li',
    subtitle: 'Atlantika sohilidagi eng qadimgi cho‘l',
    coords: [14.8, -24.5],
    metrics: [
      { label: 'Maydoni', value: '~81 000 km²' },
      { label: 'Sababchisi', value: 'Sovuq Bengela oqimi' },
      { label: 'Endemik', value: 'Velvichiya' }
    ],
    description: 'Okean bo‘yida joylashgan bo‘lsa-da sovuq Bengela oqimi tufayli yog‘in kam tushadigan cho‘l. 300 m li qizil barxanlari va tumanlari bilan mashhur.'
  },
  {
    id: 'desert-kalahari',
    type: 'desert',
    nameUz: 'Kalahari cho‘li va chala cho‘li',
    subtitle: 'Janubiy Afrikadagi ichki cho‘l botig‘i',
    coords: [22.0, -24.0],
    metrics: [
      { label: 'Maydoni', value: '~900 000 km²' },
      { label: 'Davlatlar', value: 'Botsvana, Namibiya, JAR' },
      { label: 'Xususiyati', value: 'Qizil qumlar va quruq o‘zanlar' }
    ],
    description: 'Sahroi Kabirga nisbatan yog‘in ko‘proq (150–400 mm) yog‘adigan cho‘l va chala cho‘l hududi; shimolida Okavango deltasi joylashgan.'
  }
];

export interface ClimateBandOverlay {
  id: string;
  nameUz: string;
  latMin: number;
  latMax: number;
  color: string;
  summary: string;
}

export const CLIMATE_ZONES_MAP: ClimateBandOverlay[] = [
  {
    id: 'subtropik-shimol',
    nameUz: 'Shimoliy Subtropik mintaqa',
    latMin: 31,
    latMax: 38,
    color: 'rgba(14, 165, 233, 0.25)',
    summary: 'Qishi yumshoq va yomg‘irli, yozi issiq va quruq (O‘rta yer dengizi iqlimi).'
  },
  {
    id: 'tropik-shimol',
    nameUz: 'Shimoliy Tropik (cho‘l) mintaqa',
    latMin: 17,
    latMax: 31,
    color: 'rgba(217, 119, 6, 0.26)',
    summary: 'Yil bo‘yi juda issiq va quruq; Sahroi Kabir joylashgan.'
  },
  {
    id: 'subekvatorial-shimol',
    nameUz: 'Shimoliy Subekvatorial mintaqa',
    latMin: 5,
    latMax: 17,
    color: 'rgba(132, 204, 22, 0.24)',
    summary: 'Yozda nam va yomg‘irli, qishda quruq; savannalar hukmron.'
  },
  {
    id: 'ekvatorial',
    nameUz: 'Ekvatorial mintaqa',
    latMin: -5,
    latMax: 5,
    color: 'rgba(21, 128, 61, 0.30)',
    summary: 'Yil bo‘yi issiq (+25°C) va seryomg‘ir; doimiy yashil gileya o‘rmonlari.'
  },
  {
    id: 'subekvatorial-janub',
    nameUz: 'Janubiy Subekvatorial mintaqa',
    latMin: -18,
    latMax: -5,
    color: 'rgba(132, 204, 22, 0.24)',
    summary: 'Yoz faslida nam, qishda quruq iqlim; savanna va siyrak o‘rmonlar.'
  },
  {
    id: 'tropik-janub',
    nameUz: 'Janubiy Tropik mintaqa',
    latMin: -28,
    latMax: -18,
    color: 'rgba(217, 119, 6, 0.26)',
    summary: 'G‘arbida quruq (Namib, Kalahari), sharqida esa okeandan nam havo keladi.'
  },
  {
    id: 'subtropik-janub',
    nameUz: 'Janubiy Subtropik mintaqa',
    latMin: -36,
    latMax: -28,
    color: 'rgba(14, 165, 233, 0.25)',
    summary: 'Yumshoq qish va iliq yoz; Kap va Drakon tog‘lari etaklari.'
  }
];
