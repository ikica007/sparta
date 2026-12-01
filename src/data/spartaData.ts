export type PageId =
  | 'pocetna'
  | 'o-organizaciji'
  | 'misija'
  | 'timovi'
  | 'slike-i-snimci'
  | 'kontakt';

export interface NavItem {
  id: PageId;
  number: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface MissionGoal {
  number: string;
  title: string;
  description: string;
  scope: string;
}

export interface TeamUnit {
  id: 'medicinski' | 'poplave' | 'pozari';
  code: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  capabilities: string[];
  equipment: string[];
}

export interface GalleryAsset {
  id: string;
  title: string;
  caption: string;
  category: 'terenske' | 'timovi' | 'arhiva';
  location: string;
  image: string;
  aspect: 'wide' | 'square' | 'portrait';
}

export const ORG_INFO = {
  fullName: 'Humanitarna organizacija SPARTA Crna Gora',
  legalName: 'Dobrovoljno udruženje „Humanitarna organizacija Sparta Crna Gora“',
  shortName: 'SPARTA CRNA GORA',
  slogan: 'Snaga koja pomaže · Srce koje štiti',
  sloganLines: ['SNAGA KOJA POMAŽE', 'SRCE KOJE ŠTITI'],
  city: 'Bijelo Polje, Crna Gora',
  coordinates: '43.0358° N, 19.7475° E',
  phoneDisplay: '+382 68 540 700',
  phoneHref: 'tel:+38268540700',
  email: 'dobrovoljnoudruzenjesparta@gmail.com',
  hours: 'Ponedjeljak – Petak, 09:00 – 15:00',
  facebookUrl: 'https://www.facebook.com/people/NVO-Sparta-Crna-Gora/61574981596112/',
  instagramUrl: 'https://www.instagram.com/sparta.cg/',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bijelo+Polje,+Montenegro',
  googleDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Bijelo+Polje,+Montenegro',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Bijelo%20Polje,%20Montenegro&t=&z=14&ie=UTF8&iwloc=&output=embed',
  logoUrl: '/media/sparta-hero-logo.jpg',
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'pocetna',
    number: '01',
    label: 'Početna',
    shortLabel: 'Početna',
    description: 'Pregled organizacije, misije i terenskih aktivnosti',
  },
  {
    id: 'o-organizaciji',
    number: '02',
    label: 'O organizaciji',
    shortLabel: 'O nama',
    description: 'Istorijat, osnivanje u Bijelom Polju i principi rada',
  },
  {
    id: 'misija',
    number: '03',
    label: 'Naša misija i ciljevi',
    shortLabel: 'Misija',
    description: 'Šest strateških stubova civilne zaštite i pomoći',
  },
  {
    id: 'timovi',
    number: '04',
    label: 'Specijalizovani timovi',
    shortLabel: 'Timovi',
    description: 'Medicinski tim, spašavanje na vodi i zaštita od požara',
  },
  {
    id: 'slike-i-snimci',
    number: '05',
    label: 'Slike i snimci',
    shortLabel: 'Slike i snimci',
    description: 'Autentična foto-dokumentacija i terenski video prikazi',
  },
  {
    id: 'kontakt',
    number: '06',
    label: 'Kontakt i lokacija',
    shortLabel: 'Kontakt',
    description: 'Prijava za volontiranje, obuke i direktna podrška',
  },
];

export const HERO_COPY = {
  kicker: 'Bijelo Polje · Prva dobrovoljna humanitarno-spasilačka organizacija u Crnoj Gori',
  headline: 'Snaga koja pomaže. Srce koje štiti.',
  lead: 'Pružamo hitnu prvu pomoć tokom i nakon elementarnih nepogoda, sprovodimo sertifikovane obuke za reagovanje u vanrednim situacijama i gradimo otpornije, sigurnije zajednice širom Crne Gore.',
};

export const KEY_PILLARS = [
  {
    value: 'Bijelo Polje',
    label: 'Sjedište i osnivanje',
    detail: 'Prvo udruženje ovog profila u Crnoj Gori',
  },
  {
    value: '3 Tima',
    label: 'Operativne jedinice',
    detail: 'Medicinski, poplave i požari',
  },
  {
    value: '6 Ciljeva',
    label: 'Civilna zaštita',
    detail: 'Pomoć, prevencija, obuke i obnova',
  },
  {
    value: '+382 68 540 700',
    label: 'Direktna linija',
    detail: 'Pon – Pet · 09:00 – 15:00',
  },
];

export const ABOUT_COPY = {
  title: 'Prva dobrovoljna organizacija za civilnu zaštitu i humanitarno spašavanje u Crnoj Gori',
  intro:
    'Dobrovoljno udruženje „Humanitarna organizacija SPARTA Crna Gora“ osnovano je u Bijelom Polju sa jasnom vizijom: okupiti obučene, solidarne i opremljene ljude spremne da reaguju kada zajednici najviše treba.',
  paragraphs: [
    'Naša misija je da kroz sistematske planove i programe osnažimo građanstvo i lokalne zajednice kako bi pravovremeno i organizovano odgovorile na krizne situacije i prirodne katastrofe.',
    'Članovi SPARTA tima kontinuirano stiču praktična znanja kroz zajedničke obuke i terenske vježbe sa partnerskim službama u zemlji i regionu, a stečeno iskustvo direktno prenose građanima.',
    'Paralelno sa edukacijom, posvećeni smo opremanju organizacije savremenom zaštitnom opremom, spasilačkom mehanizacijom i terenskim alatima neophodnim za bezbjedno i efikasno djelovanje u najtežim uslovima.',
  ],
  values: [
    {
      title: 'Operativna spremnost',
      description: 'Stalna terenska obuka, vježbe koordinacije i spremnost za izlazak na teren u kriznim okolnostima.',
    },
    {
      title: 'Stručna edukacija',
      description: 'Prenošenje praktičnih vještina prve pomoći i postupanja u vanrednim situacijama građanima i mladima.',
    },
    {
      title: 'Solidarnost bez izuzetka',
      description: 'Humanitarna podrška, evakuacija i pomoć u obnovi domova za svaku pogođenu porodicu i zajednicu.',
    },
  ],
};

export const MISSION_GOALS: MissionGoal[] = [
  {
    number: '01',
    title: 'Pružanje prve pomoći u nepogodama',
    scope: 'Hitna medicinska podrška',
    description:
      'Brza trijaža, stabilizacija povrijeđenih i pružanje stručne prve pomoći osobama pogođenim tokom i neposredno nakon elementarnih nepogoda.',
  },
  {
    number: '02',
    title: 'Direktna humanitarna pomoć',
    scope: 'Terenska logistika',
    description:
      'Prikupljanje, organizacija i distribucija osnovnih životnih namirnica, vode, medicinskih paketa i opreme ugroženim porodicama.',
  },
  {
    number: '03',
    title: 'Jačanje sistema civilne zaštite',
    scope: 'Zajednica i prevencija',
    description:
      'Aktivno djelovanje u oblasti civilne zaštite i podizanje svijesti građana o kolektivnoj bezbjednosti i odgovornom reagovanju u krizama.',
  },
  {
    number: '04',
    title: 'Obuke i edukacija građana',
    scope: 'Programi osposobljavanja',
    description:
      'Organizacija radionica, seminara i praktičnih vježbi iz prve pomoći, reagovanja u vanrednim situacijama i smanjenja rizika od katastrofa.',
  },
  {
    number: '05',
    title: 'Preventivne mjere i smanjenje rizika',
    scope: 'Proaktivna zaštita',
    description:
      'Planiranje i sprovođenje preventivnih akcija na terenu radi umanjenja posljedica poplava, požara i drugih prirodnih opasnosti.',
  },
  {
    number: '06',
    title: 'Podrška u obnovi zajednica',
    scope: 'Sanacija i revitalizacija',
    description:
      'Učešće u sanaciji oštećenih domova, lokalne infrastrukture i revitalizaciji područja pogođenih elementarnim nepogodama.',
  },
];

export const TEAMS: TeamUnit[] = [
  {
    id: 'medicinski',
    code: 'TIM 01',
    name: 'Medicinski tim',
    category: 'Prva pomoć i trijaža',
    summary: 'Stručna prva pomoć, brza procjena stanja i medicinska podrška na terenu.',
    description:
      'Medicinski tim SPARTA Crna Gora obezbjeđuje pravovremenu prvu pomoć povrijeđenima, brzu terensku procjenu zdravstvenog stanja ugroženih osoba i kontinuiranu podršku stanovništvu u vanrednim situacijama i nakon elementarnih nepogoda.',
    image: '/media/sparta-medicinski.png',
    capabilities: [
      'Terenska trijaža i zbrinjavanje povreda',
      'Kardiopulmonalna reanimacija (KPR) i imobilizacija',
      'Edukativne radionice prve pomoći za građane',
    ],
    equipment: [
      'Terenski kompleti prve pomoći',
      'Oprema za imobilizaciju i transport',
      'Zaštitna medicinska oprema',
    ],
  },
  {
    id: 'poplave',
    code: 'TIM 02',
    name: 'Tim za poplave i spašavanje',
    category: 'Voda i bujične nepogode',
    summary: 'Brza reakcija u uslovima poplava, evakuacija čamcima i zaštita imovine.',
    description:
      'Specijalizovana jedinica zadužena za brzu reakciju pri izlijevanju rijeka i bujičnim poplavama, sigurnu evakuaciju ugroženih građana sa nepristupačnih ili poplavljenih područja, kao i dostavu pomoći tokom i nakon nepogoda.',
    image: '/media/sparta-poplave.jpg',
    capabilities: [
      'Spašavanje i evakuacija na brzim i mirnim vodama',
      'Rukovanje spasilačkim čamcima i opremom za vodu',
      'Zaštita objekata i logistička podrška ugroženim naseljima',
    ],
    equipment: [
      'Spasilački čamci i veslačka oprema',
      'Sertifikovani prsluci i kacige za vodu',
      'Užad i oprema za izvlačenje',
    ],
  },
  {
    id: 'pozari',
    code: 'TIM 03',
    name: 'Tim za evakuaciju i požare',
    category: 'Požari i nepristupačni tereni',
    summary: 'Bezbjedna evakuacija ugroženih i terenska podrška u uslovima požara.',
    description:
      'Tim obučen za brzu i bezbjednu evakuaciju stanovništva iz ugroženih zona, koordinaciju na nepristupačnim šumskim i brdskim terenima, te asistenciju u suzbijanju požara i smanjenju rizika u najtežim terenskim uslovima.',
    image: '/media/sparta-pozari.png',
    capabilities: [
      'Evakuacija osoba iz zadimljenih i rizičnih zona',
      'Pretraga terena i kretanje po nepristupačnom reljefu',
      'Podrška pri gašenju i lokalizaciji požara na otvorenom',
    ],
    equipment: [
      'Vatrogasna crijeva i terenski alati',
      'Zaštitne kacige, rukavice i odijela',
      'Sredstva za komunikaciju i orijentaciju',
    ],
  },
];

export const GALLERY_ASSETS: GalleryAsset[] = [
  {
    id: 'water-rescue',
    title: 'Vježba spašavanja na vodi',
    caption: 'Članovi SPARTA tima u punoj spasilačkoj opremi tokom obuke na vodi i pripreme čamca.',
    category: 'terenske',
    location: 'Terenska vježba · Crna Gora',
    image: '/media/field-water-rescue.jpg',
    aspect: 'wide',
  },
  {
    id: 'rafting-team',
    title: 'Timski rad na brzim vodama',
    caption: 'Koordinacija posade i veslački trening za reagovanje u uslovima poplava i bujica.',
    category: 'terenske',
    location: 'Rijeka · Terenska obuka',
    image: '/media/field-rafting-team.jpg',
    aspect: 'wide',
  },
  {
    id: 'fire-hose',
    title: 'Obuka sa protivpožarnom opremom',
    caption: 'Praktična vježba rukovanja vatrogasnim crijevom i mlaznicom na otvorenom terenu.',
    category: 'terenske',
    location: 'Bijelo Polje · Teren',
    image: '/media/field-fire-hose.jpg',
    aspect: 'portrait',
  },
  {
    id: 'forest-patrol',
    title: 'Pretraga nepristupačnog šumskog terena',
    caption: 'Terenski izlazak i snalaženje u šumskim i brdskim područjima tokom vježbi evakuacije.',
    category: 'terenske',
    location: 'Sjever Crne Gore',
    image: '/media/field-forest-patrol.jpg',
    aspect: 'square',
  },
  {
    id: 'hoodie-team',
    title: 'Predstavljanje i okupljanje članova',
    caption: 'Uniformisani članovi organizacije sa zvaničnim obilježjem SPARTA Crna Gora.',
    category: 'terenske',
    location: 'Bijelo Polje',
    image: '/media/field-hoodie-team.jpg',
    aspect: 'square',
  },
  {
    id: 'medicinski-unit',
    title: 'Medicinski tim u akciji',
    caption: 'Pružanje hitne prve pomoći i stabilizacija povrijeđenih lica na terenu.',
    category: 'timovi',
    location: 'Medicinska jedinica',
    image: '/media/sparta-medicinski.png',
    aspect: 'wide',
  },
  {
    id: 'poplave-unit',
    title: 'Jedinica za poplave i spašavanje',
    caption: 'Koordinacija spasilačkog čamca i kopnene podrške uz riječnu obalu.',
    category: 'timovi',
    location: 'Jedinica za spašavanje na vodi',
    image: '/media/sparta-poplave.jpg',
    aspect: 'wide',
  },
  {
    id: 'pozari-unit',
    title: 'Evakuacija u uslovima požara',
    caption: 'Spašavanje i bezbjedno iznošenje ugroženih iz zadimljenog prostora.',
    category: 'timovi',
    location: 'Jedinica za evakuaciju i požare',
    image: '/media/sparta-pozari.png',
    aspect: 'square',
  },
  {
    id: 'original-collage',
    title: 'Arhivski pregled terenskih aktivnosti',
    caption: 'Originalna terenska foto-kompilacija prvih aktivnosti Humanitarne organizacije SPARTA Crna Gora.',
    category: 'arhiva',
    location: 'Arhiva SPARTA Crna Gora',
    image: '/media/sparta-mission.jpg',
    aspect: 'portrait',
  },
];
