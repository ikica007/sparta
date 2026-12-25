export type PageId =
  | 'pocetna'
  | 'o-organizaciji'
  | 'misija'
  | 'timovi'
  | 'humanitarne-akcije'
  | 'slike-i-snimci'
  | 'prijatelji'
  | 'kontakt'
  | 'admin';

export type MediaType = 'image' | 'video';

export interface NavItem {
  id: PageId;
  number: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface OrgInfo {
  fullName: string;
  legalName: string;
  shortName: string;
  slogan: string;
  sloganLines: string[];
  city: string;
  coordinates: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  hours: string;
  facebookUrl: string;
  instagramUrl: string;
  googleMapsUrl: string;
  googleDirectionsUrl: string;
  googleMapsEmbedUrl: string;
  logoUrl: string;
}

export interface MissionGoal {
  number: string;
  title: string;
  description: string;
  scope: string;
}

export interface TeamUnit {
  id: string;
  code: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  capabilities: string[];
  equipment: string[];
}

export type GalleryCategory = 'terenske' | 'timovi' | 'arhiva';

export interface GalleryAsset {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  location: string;
  /** URL slike ili snimka (fajl ili YouTube/Vimeo link). */
  image: string;
  mediaType?: MediaType;
  aspect: 'wide' | 'square' | 'portrait';
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface HomeContent {
  /** Fotografija u pozadini početne. Prazno = bijela pozadina. */
  heroBackground: string;
  heroTitleTop: string;
  heroTitleBottom: string;
  heroLead: string;
  missionTitle: string;
  missionText: string;
  missionImage: string;
  goalsVisible: boolean;
  teamsTitle: string;
  teamsLead: string;
  mediaTitle: string;
  mediaLead: string;
  mediaPreview: string[];
  contactTitle: string;
  contactLead: string;
}

export interface AboutContent {
  title: string;
  intro: string;
  paragraphs: string[];
  values: ValueItem[];
  image: string;
}

export interface MissionContent {
  title: string;
  lead: string;
  goals: MissionGoal[];
  sectionTitle: string;
  sectionText: string;
  images: string[];
}

export type TeamLogoSize = 'mali' | 'srednji' | 'veliki';

export interface TeamsContent {
  title: string;
  lead: string;
  logoSize: TeamLogoSize;
  items: TeamUnit[];
}

export interface MediaContent {
  title: string;
  lead: string;
  videoTitle: string;
  videoText: string;
  galleryTitle: string;
  gallery: GalleryAsset[];
}

export type ActionStatus = 'aktuelna' | 'zavrsena';

export interface HumanitarianAction {
  id: string;
  title: string;
  description: string;
  status: ActionStatus;
  date: string;
  location: string;
  /** Prva slika je naslovna. */
  images: string[];
}

export interface ActionsContent {
  title: string;
  lead: string;
  currentTitle: string;
  pastTitle: string;
  items: HumanitarianAction[];
}

export interface Friend {
  id: string;
  name: string;
  logo: string;
  url: string;
}

export interface FriendsContent {
  visible: boolean;
  title: string;
  lead: string;
  items: Friend[];
}

export interface ContactContent {
  title: string;
  lead: string;
}

export interface SiteContent {
  orgInfo: OrgInfo;
  home: HomeContent;
  about: AboutContent;
  mission: MissionContent;
  teams: TeamsContent;
  actions: ActionsContent;
  media: MediaContent;
  friends: FriendsContent;
  contact: ContactContent;
  updatedAt?: string;
}

export const ORG_INFO: OrgInfo = {
  fullName: 'Humanitarna organizacija SPARTA Crna Gora',
  legalName: 'Dobrovoljno udruženje „Humanitarna organizacija Sparta Crna Gora“',
  shortName: 'SPARTA CRNA GORA',
  slogan: 'Snaga koja pomaže · Srce koje štiti',
  sloganLines: ['SNAGA KOJA POMAŽE', 'SRCE KOJE ŠTITI'],
  city: 'Bijelo Polje, Crna Gora',
  coordinates: '43.0380° N, 19.7584° E',
  phoneDisplay: '+382 68 540 700',
  phoneHref: 'tel:+38268540700',
  email: 'dobrovoljnoudruzenjesparta@gmail.com',
  hours: 'Ponedjeljak – Petak, 09:00 – 15:00',
  facebookUrl: 'https://www.facebook.com/people/NVO-Sparta-Crna-Gora/61574981596112/',
  instagramUrl: 'https://www.instagram.com/sparta.cg/',
  // Google profil organizacije: https://maps.app.goo.gl/UA4WTHhZtsCVwwvw9
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Humanitarna%20Organizacija%20Sparta%20Crna%20Gora%2C%20Bijelo%20Polje&query_place_id=ChIJ8XfGEgCjUhMRj4PPsoW9X_4',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Humanitarna%20Organizacija%20Sparta%20Crna%20Gora%2C%20Bijelo%20Polje&destination_place_id=ChIJ8XfGEgCjUhMRj4PPsoW9X_4',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Humanitarna%20Organizacija%20Sparta%20Crna%20Gora%2C%20Bijelo%20Polje&t=&z=16&ie=UTF8&iwloc=&output=embed',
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
    id: 'humanitarne-akcije',
    number: '05',
    label: 'Humanitarne akcije',
    shortLabel: 'Akcije',
    description: 'Aktuelne i završene humanitarne akcije',
  },
  {
    id: 'slike-i-snimci',
    number: '06',
    label: 'Slike i snimci',
    shortLabel: 'Slike i snimci',
    description: 'Autentična foto-dokumentacija i terenski video prikazi',
  },
  {
    id: 'prijatelji',
    number: '07',
    label: 'Prijatelji organizacije',
    shortLabel: 'Prijatelji',
    description: 'Firme i pojedinci koji podržavaju rad organizacije',
  },
  {
    id: 'kontakt',
    number: '08',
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


/* ------------------------------------------------------------------ */
/*  Podrazumijevani sadržaj — koristi se dok admin ne sačuva izmjene  */
/* ------------------------------------------------------------------ */

export const DEFAULT_SITE_CONTENT: SiteContent = {
  orgInfo: ORG_INFO,
  home: {
    heroBackground: '/media/hero-pozadina.jpg',
    heroTitleTop: 'Humanitarna organizacija',
    heroTitleBottom: 'SPARTA Crna Gora',
    heroLead:
      'Pružanje prve pomoći tokom i nakon elementarnih nepogoda, obuke građana za reagovanje u vanrednim situacijama i podrška zajednicama širom Crne Gore.',
    missionTitle: 'Naša misija',
    missionText:
      'Dobrovoljno udruženje „Humanitarna organizacija SPARTA Crna Gora“ osnovano je u Bijelom Polju kao prva organizacija ovog tipa u Crnoj Gori. Posvećeni smo obučavanju građana, opremanju terenskih jedinica i brzoj pomoći u kriznim situacijama.',
    missionImage: '/media/field-rafting-team.jpg',
    goalsVisible: true,
    teamsTitle: 'Specijalizovani timovi',
    teamsLead: 'Tri operativne jedinice spremne za reagovanje u svakoj situaciji.',
    mediaTitle: 'Slike i snimci sa terena',
    mediaLead: 'Prikaz obuka, terenskih vježbi i humanitarnih akcija.',
    mediaPreview: [
      '/media/field-water-rescue.jpg',
      '/media/field-forest-patrol.jpg',
      '/media/field-hoodie-team.jpg',
    ],
    contactTitle: 'Kontakt',
    contactLead:
      'Javite nam se za volontiranje, zakazivanje obuke prve pomoći ili podršku u zajednici.',
  },
  about: {
    title: ABOUT_COPY.title,
    intro: ABOUT_COPY.intro,
    paragraphs: ABOUT_COPY.paragraphs,
    values: ABOUT_COPY.values,
    image: '/media/field-hoodie-team.jpg',
  },
  mission: {
    title: 'Naša misija i ciljevi',
    lead: 'Djelujemo preventivno prije nepogoda, operativno tokom vanrednih situacija i solidarno u periodu oporavka zajednice.',
    goals: MISSION_GOALS,
    sectionTitle: 'Od obuke do terenske akcije',
    sectionText:
      'Kroz zajedničke vježbe sa srodnim organizacijama u zemlji i regionu, članovi SPARTA Crna Gora usavršavaju postupke za požare, poplave i nepristupačne terene.',
    images: [
      '/media/field-fire-hose.jpg',
      '/media/field-water-rescue.jpg',
      '/media/field-forest-patrol.jpg',
    ],
  },
  teams: {
    title: 'Specijalizovani timovi',
    lead: 'Tri operativne jedinice obučene za prvu pomoć, spašavanje na vodi i evakuaciju u uslovima požara.',
    logoSize: 'mali',
    items: TEAMS,
  },
  actions: {
    title: 'Humanitarne akcije',
    lead: 'Akcije koje su u toku i akcije koje smo do sada sproveli.',
    currentTitle: 'Aktuelne akcije',
    pastTitle: 'Završene akcije',
    items: [],
  },
  media: {
    title: 'Slike i snimci',
    lead: 'Fotografije i terenski prikazi sa obuka, vježbi i humanitarnih aktivnosti.',
    videoTitle: 'Video snimci',
    videoText:
      'Sve video zapise sa terenskih vježbi i akcija pratite na našim zvaničnim kanalima.',
    galleryTitle: 'Galerija',
    gallery: GALLERY_ASSETS.map((asset) => ({ ...asset, mediaType: 'image' as MediaType })),
  },
  friends: {
    visible: true,
    title: 'Prijatelji organizacije',
    lead: 'Firme i pojedinci koji podržavaju rad naše organizacije.',
    items: [],
  },
  contact: {
    title: 'Kontakt i lokacija',
    lead: 'Kontaktirajte nas za prijave volontera, obuke iz prve pomoći i saradnju sa organizacijom.',
  },
};

/* ------------------------------------------------------------------ */
/*  Pomoćne funkcije                                                   */
/* ------------------------------------------------------------------ */

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Spaja sačuvani sadržaj sa podrazumijevanim, da sajt nikad ne pukne zbog polja koje fali. */
function mergeDeep<T>(base: T, incoming: unknown): T {
  if (Array.isArray(base)) {
    return (Array.isArray(incoming) ? incoming : base) as T;
  }
  if (isPlainObject(base)) {
    const result: Record<string, unknown> = { ...base };
    if (isPlainObject(incoming)) {
      for (const key of Object.keys(base)) {
        result[key] = mergeDeep((base as Record<string, unknown>)[key], incoming[key]);
      }
      if (typeof incoming.updatedAt === 'string') {
        result.updatedAt = incoming.updatedAt;
      }
    }
    return result as T;
  }
  if (incoming === undefined || incoming === null) return base;
  if (typeof base === 'string') return (typeof incoming === 'string' ? incoming : base) as T;
  if (typeof base === 'boolean') return (typeof incoming === 'boolean' ? incoming : base) as T;
  if (typeof base === 'number') return (typeof incoming === 'number' ? incoming : base) as T;
  return incoming as T;
}

/** Stara, opšta lokacija (samo grad) koja je ranije sačuvana u sadržaju sajta. */
function isOldGenericPlace(mapsUrl: string): boolean {
  try {
    return new URL(mapsUrl).searchParams.get('query') === 'Bijelo Polje, Montenegro';
  } catch {
    return false;
  }
}

export function normalizeSiteContent(raw: unknown): SiteContent {
  const merged = mergeDeep(DEFAULT_SITE_CONTENT, raw);
  const asString = (v: unknown) => (typeof v === 'string' ? v : '');
  const asStringList = (v: unknown) =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];

  // Linkovi smiju biti samo https / tel: / mailto: — zaštita od zlonamjernih adresa.
  const org = merged.orgInfo;
  const fallbackOrg = DEFAULT_SITE_CONTENT.orgInfo;
  if (isOldGenericPlace(org.googleMapsUrl)) {
    org.googleMapsUrl = fallbackOrg.googleMapsUrl;
    org.googleDirectionsUrl = fallbackOrg.googleDirectionsUrl;
    org.googleMapsEmbedUrl = fallbackOrg.googleMapsEmbedUrl;
    org.coordinates = fallbackOrg.coordinates;
  }
  const httpsOnly = (v: string, fallback: string) => (/^https:\/\//i.test(v.trim()) ? v.trim() : fallback);
  org.facebookUrl = httpsOnly(org.facebookUrl, fallbackOrg.facebookUrl);
  org.instagramUrl = httpsOnly(org.instagramUrl, fallbackOrg.instagramUrl);
  org.googleMapsUrl = httpsOnly(org.googleMapsUrl, fallbackOrg.googleMapsUrl);
  org.googleDirectionsUrl = httpsOnly(org.googleDirectionsUrl, fallbackOrg.googleDirectionsUrl);
  org.googleMapsEmbedUrl = httpsOnly(org.googleMapsEmbedUrl, fallbackOrg.googleMapsEmbedUrl);
  org.phoneHref = /^tel:[+\d]+$/.test(org.phoneHref) ? org.phoneHref : fallbackOrg.phoneHref;
  org.logoUrl = isSafeMediaUrl(org.logoUrl) ? org.logoUrl : fallbackOrg.logoUrl;

  merged.about.paragraphs = asStringList(merged.about.paragraphs);
  merged.about.values = (merged.about.values || [])
    .filter(isPlainObject)
    .map((v) => ({ title: asString(v.title), description: asString(v.description) }));
  merged.home.mediaPreview = asStringList(merged.home.mediaPreview);
  merged.mission.images = asStringList(merged.mission.images);
  merged.mission.goals = (merged.mission.goals || [])
    .filter(isPlainObject)
    .map((g, i) => ({
      number: String(i + 1).padStart(2, '0'),
      title: asString(g.title),
      description: asString(g.description),
      scope: asString(g.scope),
    }));
  merged.teams.items = (merged.teams.items || [])
    .filter(isPlainObject)
    .map((t, i) => ({
      id: asString(t.id) || `tim-${i + 1}`,
      code: `TIM ${String(i + 1).padStart(2, '0')}`,
      name: asString(t.name),
      category: asString(t.category),
      summary: asString(t.summary),
      description: asString(t.description),
      image: asString(t.image),
      capabilities: asStringList(t.capabilities),
      equipment: asStringList(t.equipment),
    }));
  if (!['mali', 'srednji', 'veliki'].includes(merged.teams.logoSize)) {
    merged.teams.logoSize = 'mali';
  }
  merged.actions.items = (merged.actions.items || [])
    .filter(isPlainObject)
    .map((a, i) => ({
      id: asString(a.id) || `akcija-${i + 1}`,
      title: asString(a.title),
      description: asString(a.description),
      status: (a.status === 'zavrsena' ? 'zavrsena' : 'aktuelna') as ActionStatus,
      date: asString(a.date),
      location: asString(a.location),
      images: asStringList(a.images),
    }));
  merged.friends.items = (merged.friends.items || [])
    .filter(isPlainObject)
    .map((f, i) => ({
      id: asString(f.id) || `prijatelj-${i + 1}`,
      name: asString(f.name),
      logo: asString(f.logo),
      url: asString(f.url),
    }));
  merged.media.gallery = (merged.media.gallery || [])
    .filter(isPlainObject)
    .map((g, i) => {
      const category = ['terenske', 'timovi', 'arhiva'].includes(g.category as string)
        ? (g.category as GalleryCategory)
        : 'terenske';
      const aspect = ['wide', 'square', 'portrait'].includes(g.aspect as string)
        ? (g.aspect as GalleryAsset['aspect'])
        : 'wide';
      const src = asString(g.image);
      const mediaType: MediaType =
        g.mediaType === 'video' || g.mediaType === 'image'
          ? g.mediaType
          : detectMediaType(src);
      return {
        id: asString(g.id) || `media-${i + 1}`,
        title: asString(g.title),
        caption: asString(g.caption),
        category,
        location: asString(g.location),
        image: src,
        mediaType,
        aspect,
      };
    });
  return merged;
}

/** Dozvoljeni su samo lokalni fajlovi (/media/...) i https linkovi. */
export function isSafeMediaUrl(src: string | undefined | null): src is string {
  if (!src || typeof src !== 'string') return false;
  const value = src.trim();
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:';
  } catch {
    return false;
  }
}

/** WhatsApp link za broj telefona. Lokalni brojevi (0xx) dobijaju pozivni broj Crne Gore. */
export function whatsAppUrl(phoneHref: string): string {
  let digits = phoneHref.replace(/^tel:/, '').replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  else if (digits.startsWith('0')) digits = `382${digits.slice(1)}`;
  return digits.length >= 8 ? `https://wa.me/${digits}` : phoneHref;
}

/** Link ka sajtu prijatelja: „firma.me“ postaje https://firma.me, sve što nije web adresa se odbacuje. */
export function toExternalUrl(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(candidate);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) return null;
    if (url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

function getYouTubeId(url: URL): string | null {
  const host = url.hostname.replace(/^www\.|^m\./, '');
  if (host === 'youtu.be') {
    return url.pathname.split('/').filter(Boolean)[0] || null;
  }
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (url.pathname === '/watch') return url.searchParams.get('v');
    const parts = url.pathname.split('/').filter(Boolean);
    if (['embed', 'shorts', 'live', 'v'].includes(parts[0]) && parts[1]) return parts[1];
  }
  return null;
}

/** Pretvara YouTube / Vimeo link u embed adresu. Za obične video fajlove vraća null. */
export function getEmbedVideoUrl(src: string): string | null {
  try {
    const url = new URL(src.trim());
    const youtubeId = getYouTubeId(url);
    if (youtubeId && /^[\w-]{6,20}$/.test(youtubeId)) {
      return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`;
    }
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const id = url.pathname.split('/').filter(Boolean).find((p) => /^\d+$/.test(p));
      if (id) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return null;
  }
  return null;
}

/** Sličica za YouTube snimak (za galeriju), ako postoji. */
export function getVideoThumbnail(src: string): string | null {
  try {
    const id = getYouTubeId(new URL(src.trim()));
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
  } catch {
    return null;
  }
}

export function detectMediaType(src: string): MediaType {
  if (!src) return 'image';
  if (getEmbedVideoUrl(src)) return 'video';
  return /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(src) ? 'video' : 'image';
}
