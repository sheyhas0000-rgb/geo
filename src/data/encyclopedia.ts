import { EncyclopediaItem } from '../types';

export const ENCYCLOPEDIA_ITEMS: EncyclopediaItem[] = [
  {
    id: 'sahroi-kabir',
    title: 'Sahroi Kabir',
    category: 'Cho‘llar',
    subtitle: 'Yer yuzidagi eng katta issiq cho‘l',
    image: '/src/assets/images/africa_sahara_dunes_1796361483512.jpg',
    visualTheme: 'sand',
    coords: [12.0, 23.0],
    specs: [
      { label: 'Maydoni', value: '~9 000 000 km²' },
      { label: 'Uzunligi (g‘arbdan sharqqa)', value: '~4 800 km' },
      { label: 'Yozgi harorat', value: '+45°C ... +55°C' },
      { label: 'Yillik yog‘in', value: '50 mm dan kam' }
    ],
    description: [
      'Sahroi Kabir Afrika qit’asining deyarli uchdan bir qismini egallagan dunyodagi eng katta issiq cho‘ldir. U Atlantika okeanidan Qizil dengizgacha cho‘zilib, Jazoir, Liviya, Misr, Mali, Niger, Chad, Mavritaniya va Marokash kabi 10 dan ortiq davlat hududini qamrab oladi.',
      'Ko‘pchilik Sahroni faqat qum barxanlaridan iborat deb o‘ylaydi, aslida esa qumli cho‘llar (erglar) uning atigi 20–25% qismini tashkil etadi. Qolgan qismi toshloq platolar (hamadalar), shag‘alli tekisliklar (reglar) va qadimgi quruq daryo o‘zanlari (vadilar) dan iborat.'
    ],
    funFact: 'Bundan 5000–10000 yil avval Sahroi Kabir o‘rnida ko‘llar, daryolar va yam-yashil savannalar bo‘lgan — buni qoyatoshlardagi jirafa va begemot rasmlari tasdiqlaydi.'
  },
  {
    id: 'nil-daryosi',
    title: 'Nil daryosi',
    category: 'Daryo va sharsharalar',
    subtitle: 'Sahroni kesib o‘tuvchi hayot manbai',
    image: '/src/assets/images/africa_nile_river_1796361484930.jpg',
    visualTheme: 'water',
    coords: [32.5, 21.5],
    specs: [
      { label: 'Uzunligi (Kagera bilan)', value: '6 671 km' },
      { label: 'Havza maydoni', value: '3 349 000 km²' },
      { label: 'Asosiy irmoqlari', value: 'Oq Nil va Ko‘k Nil' },
      { label: 'Quyilishi', value: 'O‘rta yer dengizi' }
    ],
    description: [
      'Nil — Afrikaning eng uzun daryosi bo‘lib, uzoq asrlar davomida Qadimgi Misr sivilizatsiyasining shakllanishiga asos bo‘lgan. Daryo Sharqiy Afrika yassitog‘ligidagi Kagera daryosidan boshlanib, Viktoriya ko‘lidan oqib chiqadi.',
      'Sudan poytaxti Xartumda Oq Nil va Efiopiya tog‘ligidan boshlanuvchi Ko‘k Nil qo‘shiladi. Shundan so‘ng Nil minglab kilometr masofada birorta ham doimiy irmoq qo‘shilmagan holda Sahroi Kabir cho‘lini kesib o‘tadi va O‘rta yer dengiziga ulkan delta hosil qilib quyiladi.'
    ],
    funFact: 'Nil qirg‘og‘idagi 5–15 km kenglikdagi yashil vodiy kosmosdan ham cho‘l o‘rtasidagi yashil tasma ko‘rinishida yaqqol ko‘rinadi.'
  },
  {
    id: 'kongo-daryosi',
    title: 'Kongo daryosi',
    category: 'Daryo va sharsharalar',
    subtitle: 'Ekvatorni ikki marta kesib o‘tuvchi sersuv daryo',
    visualTheme: 'water',
    coords: [21.0, 0.8],
    specs: [
      { label: 'Uzunligi', value: '4 374 km' },
      { label: 'Havza maydoni', value: '3 691 000 km²' },
      { label: 'Suv sarfi', value: '~41 200 m³/s' },
      { label: 'Quyilishi', value: 'Atlantika okeani' }
    ],
    description: [
      'Kongo (mahalliy nomi Lualaba / Zair) sersuvligi va havzasining kattaligi bo‘yicha Afrikada birinchi, dunyoda esa faqat Amazondan keyin ikkinchi o‘rinda turadi. Daryo qadimiy Kongo botig‘idan oqib o‘tib, Atlantika okeaniga quyiladi.',
      'Kongo ekvatorni ikki marta kesib o‘tgani sababli yilning istalgan faslida uning shimoliy yoki janubiy irmoqlarida yomg‘irlar mavsumi bo‘ladi. Shu bois daryo suvi hech qachon keskin kamaymaydi. Quyi oqimida Livingston sharsharalari joylashgan.'
    ],
    funFact: 'Kongo dunyodagi eng chuqur daryo hisoblanadi — ba’zi joylarida uning chuqurligi 220 metrdan oshadi.'
  },
  {
    id: 'viktoriya-koli',
    title: 'Viktoriya ko‘li',
    category: 'Ko‘llar',
    subtitle: 'Afrikaning eng katta chuchuk suvli ko‘li',
    visualTheme: 'water',
    coords: [33.0, -1.2],
    specs: [
      { label: 'Maydoni', value: '68 800 km²' },
      { label: 'Maksimal chuqurligi', value: '80 m' },
      { label: 'Balandligi', value: '1 134 m' },
      { label: 'Chegaradosh davlatlar', value: 'Tanzaniya, Uganda, Keniya' }
    ],
    description: [
      'Viktoriya ko‘li maydoni bo‘yicha Afrikada birinchi, dunyoda esa Yuqori ko‘ldan (Shimoliy Amerika) keyin ikkinchi eng yirik chuchuk suvli ko‘ldir. Ko‘lni 1858-yilda ingliz sayyohi Jon Spik yevropaliklarga ma’lum qilgan.',
      'Sharqiy Afrikadagi Tanganika va Nyasa ko‘llaridan farqli o‘laroq, Viktoriya chuqur rift yorig‘ida emas, balki keng tektonik egik botiqda joylashgan. Ko‘l ekvatorial mintaqada joylashgani sababli suvi iliq va atrofi zich aholi yashaydigan unumdor hududdir.'
    ],
    funFact: 'Viktoriya ko‘li ichida 3000 dan ortiq orol mavjud bo‘lib, ularning eng kattalarida minglab aholi baliqchilik bilan shug‘ullanadi.'
  },
  {
    id: 'kilimanjaro',
    title: 'Kilimanjaro tog‘i',
    category: 'Tog‘lar',
    subtitle: 'Ekvatordagi qorli cho‘qqi — Afrikaning tomi',
    image: '/src/assets/images/africa_kilimanjaro_peak_1796361483492.jpg',
    visualTheme: 'mountain',
    coords: [37.35, -3.07],
    specs: [
      { label: 'Balandligi (Uhuru)', value: '5 895 m' },
      { label: 'Joylashuvi', value: 'Tanzaniya shimoli-sharqi' },
      { label: 'Turi', value: 'Stratovulqon (so‘ngan)' },
      { label: 'Kenglik', value: '3°04′ janubiy kenglik' }
    ],
    description: [
      'Kilimanjaro — Afrikaning eng baland nuqtasi va dunyodagi eng baland yakka (tog‘ tizmasiga kirmaydigan) tog‘ massividir. U Kibo, Mavenzi va Shira deb ataladigan uchta vulqon konusidan tashkil topgan.',
      'Tog‘ ekvator yaqinida joylashgan bo‘lsa-da, balandlik ortishi bilan harorat pasayishi qonuniga ko‘ra uning etagidagi +30°C issiq savannadan yuqoriga ko‘tarilgan sari tropik o‘rmon, alp o‘tloqlari, toshloq cho‘l va nihoyat 5000 metrdan balandda qor-muzlik mintaqasiga duch kelasiz.'
    ],
    funFact: 'Iqlim isishi natijasida Kilimanjaro muzliklari oxirgi 100 yilda 80 foizdan ortiq qisqarib ketgan.'
  },
  {
    id: 'atlas-toghlari',
    title: 'Atlas tog‘lari',
    category: 'Tog‘lar',
    subtitle: 'O‘rta yer dengizi va Sahroi Kabir chegarasi',
    visualTheme: 'mountain',
    coords: [-5.0, 32.5],
    specs: [
      { label: 'Eng baland cho‘qqi', value: 'Tubkal (4 167 m)' },
      { label: 'Uzunligi', value: '~2 500 km' },
      { label: 'Davlatlar', value: 'Marokash, Jazoir, Tunis' },
      { label: 'Yoshi', value: 'Yosh Alp burmalanishi' }
    ],
    description: [
      'Atlas tog‘lari Afrikaning shimoli-g‘arbiy chekkasida joylashgan eng yirik burmali tog‘ tizmasidir. U Afrika va Yevrosiyo litosfera plitalarining to‘qnashuvi natijasida ko‘tarilgan.',
      'Bu tog‘lar iqlimiy to‘siq vazifasini bajaradi: shimoliy yonbag‘irlariga Atlantika va O‘rta yer dengizidan nam havo kelib doimiy yashil o‘rmonlar hosil qilsa, janubiy yonbag‘irlari quruq Sahroi Kabirga tutashib ketadi.'
    ],
    funFact: 'Qadimgi yunon afsonalarida osmonni yelkasida ko‘tarib turgan titan Atlant sharafiga bu tog‘lar "Atlas" deb nomlangan.'
  },
  {
    id: 'serengeti',
    title: 'Serengeti milliy bog‘i',
    category: 'Orol va qo‘riqxonalar',
    subtitle: 'Hayvonlarning buyuk ko‘chish maskani',
    image: '/src/assets/images/hero_africa_savanna_1796361483400.jpg',
    visualTheme: 'savanna',
    coords: [34.8, -2.3],
    specs: [
      { label: 'Maydoni', value: '14 763 km²' },
      { label: 'Davlat', value: 'Tanzaniya' },
      { label: 'Tashkil etilgan yili', value: '1951-yil' },
      { label: 'Maqomi', value: 'YUNESKO jahon merosi' }
    ],
    description: [
      'Serengeti — Sharqiy Afrikadagi eng mashhur savanna milliy bog‘i bo‘lib, masai tilida "cheksiz tekislik" ma’nosini anglatadi. Bu yerda Afrika tabiatining tabiiy muvozanati deyarli o‘zgarishsiz saqlanib qolgan.',
      'Har yili yomg‘irlar mavsumi ortidan 1,5 milliondan ziyod gnu antilopasi, 250 mingdan ortiq zebra va minglab jeyronlar yangi o‘tloq izlab Serengeti va Keniyadagi Masai-Mara qo‘riqxonasi o‘rtasida 1000 km lik doiraviy ko‘chishni amalga oshiradi.'
    ],
    funFact: 'Serengetida Afrikaning "Katta Beshligi" — sher, leopard, fil, karkidon va Afrika buvolining barchasini yovvoyi tabiatda ko‘rish mumkin.'
  },
  {
    id: 'madagaskar',
    title: 'Madagaskar oroli',
    category: 'Orol va qo‘riqxonalar',
    subtitle: 'Endemiklar bilan to‘la "kichik qit’a"',
    visualTheme: 'forest',
    coords: [46.8, -19.0],
    specs: [
      { label: 'Maydoni', value: '587 041 km²' },
      { label: 'Dunyodagi o‘rni', value: '4-eng katta orol' },
      { label: 'Ajratuvchi bo‘g‘oz', value: 'Mozambik bo‘g‘ozi' },
      { label: 'Poytaxti', value: 'Antananarivu' }
    ],
    description: [
      'Madagaskar Hind okeanida joylashgan bo‘lib, qadimda Gondvana parchalanishida Afrika materigidan ajralib chiqqan. millionlab yillar davomida orol yakkalanganligi tufayli bu yerda betakror o‘simlik va hayvonot dunyosi shakllangan.',
      'Oroldagi hayvon va o‘simlik turlarining 80–90 foizi endemikdir. Mashhur halqa dumli lemurlar, xameleonlarning yarmidan ko‘pi, 6 turdagi noyob baobab daraxtlari va sayyohlar daraxti (ravenala) faqat Madagaskarda tabiiy holda o‘sadi.'
    ],
    funFact: 'Madagaskarning g‘arbiy qismidagi "Baobablar xiyoboni"da balandligi 30 metrgacha yetadigan 800 yoshli ulkan daraxtlar qatorlashib turadi.'
  },
  {
    id: 'viktoriya-sharsharasi',
    title: 'Viktoriya sharsharasi',
    category: 'Daryo va sharsharalar',
    subtitle: 'Mosi-oa-Tunya — "Gumburlovchi tutun"',
    image: '/src/assets/images/africa_victoria_falls_1796361484388.jpg',
    visualTheme: 'water',
    coords: [25.85, -17.92],
    specs: [
      { label: 'Daryo', value: 'Zambezi' },
      { label: 'Kengligi', value: '~1 708 m' },
      { label: 'Balandligi', value: '108 m' },
      { label: 'Chegara', value: 'Zambiya va Zimbabve' }
    ],
    description: [
      'Viktoriya sharsharasi — dunyodagi eng ulug‘vor sharsharalardan biri. Zambezi daryosining sokin oqimi kutilmaganda eni qariyb 1,7 kilometr bo‘lgan tor bazalt yoriqqa 108 metr balandlikdan shiddat bilan tushadi.',
      'Suv tushishidan hosil bo‘lgan mayda tomchi bulutlari 30–40 km uzoqlikdan ko‘rinib turadi, shu bois mahalliy xalq uni "Mosi-oa-Tunya" ("Gumburlovchi tutun") deb ataydi. 1855-yilda Devid Livingston uni kashf qilib, Yevropaga tanitgan.'
    ],
    funFact: 'Sharshara suvining doimiy tumani atrofdagi bazalt qoyalarda kichik doimiy yashil yomg‘irli o‘rmoncha ("Yomg‘ir o‘rmoni") vujudga keltirgan.'
  },
  {
    id: 'afrika-sheri',
    title: 'Afrika sheri va gepard',
    category: 'Hayvonot dunyosi',
    subtitle: 'Savanna yirtqichlari: jamoaviy ovchi va tezlik chempioni',
    image: '/src/assets/images/africa_wildlife_savanna_1796361483906.jpg',
    visualTheme: 'savanna',
    coords: [35.2, -3.5],
    specs: [
      { label: 'Sher vazni', value: '150 – 250 kg' },
      { label: 'Gepard tezligi', value: '110 – 120 km/soat' },
      { label: 'Yashash zonasi', value: 'Savanna va siyrak o‘rmon' },
      { label: 'Ozuqasi', value: 'Zebra, gnu, gazel' }
    ],
    description: [
      'Afrika sheri mushuksimonlar orasida yagona guruh ("prayd") bo‘lib yashaydigan ijtimoiy yirtqichdir. Sherlar savanna ekotizimida o‘txo‘r hayvonlar sonini me’yorda ushlab turishda muhim rol o‘ynaydi.',
      'Gepard esa quruqlikdagi eng tezkor hayvon bo‘lib, atigi 3 soniyada 100 km/soat tezlikka chiqa oladi. U sher va sirtlonlardan farqli o‘laroq kunduz kuni ov qiladi.'
    ],
    funFact: 'Sherning na’rasi tinch kechada 8 kilometr uzoqlikkacha eshitilishi mumkin.'
  },
  {
    id: 'afrika-fili',
    title: 'Afrika fili',
    category: 'Hayvonot dunyosi',
    subtitle: 'Sayyoramizdagi eng yirik quruqlik hayvoni',
    visualTheme: 'savanna',
    coords: [24.0, -19.0],
    specs: [
      { label: 'Vazni', value: '4 – 6,5 tonna' },
      { label: 'Balandligi', value: '3 – 4 m' },
      { label: 'Umr ko‘rishi', value: '60 – 70 yil' },
      { label: 'Xususiyati', value: 'Katta quloqlar (termoregulyatsiya)' }
    ],
    description: [
      'Afrika savanna fili Yer yuzidagi eng katta quruqlik sutemizuvchisi hisoblanadi. Osiyo filidan u kattaroq tanasi, Afrika qit’asini eslatuvchi bahaybat quloqlari hamda urg‘ochilarida ham qoziq tishlari borligi bilan ajralib turadi.',
      'Katta quloqlari issiq Afrika quyoshida tanani sovutish ("yelpig‘ich") vazifasini bajaradi. Fillar kuniga 150–200 kg o‘simlik va 100 litrdan ortiq suv iste’mol qiladi.'
    ],
    funFact: 'Fillar qurg‘oqchilik paytida xartumi va oyoqlari bilan quruq daryo o‘zanlarini qazib yer ostidan suv chiqaradi — bundan boshqa savanna hayvonlari ham foydalanadi.'
  },
  {
    id: 'jirafa-baobab',
    title: 'Jirafa va Baobab',
    category: 'Hayvonot dunyosi',
    subtitle: 'Savanna balandliklarining uyg‘un juftligi',
    visualTheme: 'savanna',
    coords: [36.8, -1.5],
    specs: [
      { label: 'Jirafa bo‘yi', value: '5,0 – 5,8 m' },
      { label: 'Baobab diametri', value: '8 – 10 m gacha' },
      { label: 'Jirafa tili', value: '45 – 50 sm (tikanlardan himoyalangan)' },
      { label: 'Yashash zonasi', value: 'Subekvatorial savanna' }
    ],
    description: [
      'Jirafa bo‘yin umurtqalari soni odamniki bilan bir xil (7 ta) bo‘lsa-da, har bir umurtqasi juda uzun bo‘lgani uchun 5–6 metr balandlikdagi akatsiya barglariga bemalol yetadi. Uning terisidagi naqsh barmoq izi kabi har bir jirafada betakrordir.',
      'Baobab esa savannaning eng keksa daraxtlaridan biri. Qurg‘oqchil mavsumda suvni tejash uchun barglarini to‘kadi va keng shoxlari go‘yo ildizga o‘xshab ko‘rinadi.'
    ],
    funFact: 'Jirafa boshqa hayvonlar yeta olmaydigan akatsiyaning eng yuqori shoxlaridan oziqlangani uchun oziq raqobati kam bo‘ladi.'
  }
];
