export type Lang = 'id' | 'en';

export type DichotomyFirst = 'E' | 'S' | 'T' | 'J';
export type DichotomyLetter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export type DichotomyPair = 'EI' | 'SN' | 'TF' | 'JP';
export type Temperament = 'NT' | 'NF' | 'SJ' | 'SP';
export type FunctionCode = 'Te' | 'Ti' | 'Fe' | 'Fi' | 'Ne' | 'Ni' | 'Se' | 'Si';

export type MbtiCode =
  | 'INTJ'
  | 'INTP'
  | 'ENTJ'
  | 'ENTP'
  | 'INFJ'
  | 'INFP'
  | 'ENFJ'
  | 'ENFP'
  | 'ISTJ'
  | 'ISFJ'
  | 'ESTJ'
  | 'ESFJ'
  | 'ISTP'
  | 'ISFP'
  | 'ESTP'
  | 'ESFP';

export interface QuestionItem {
  pairFirst: DichotomyFirst;
  firstPole: { id: string; en: string };
  secondPole: { id: string; en: string };
}

export interface TypeInfo {
  code: MbtiCode;
  temperament: Temperament;
  title: { id: string; en: string };
  summary: { id: string; en: string };
  strengths: { id: string; en: string };
  growthEdge: { id: string; en: string };
  famous: string[];
}

export interface FunctionInfo {
  code: FunctionCode;
  attitude: 'Extraverted' | 'Introverted';
  category: 'Judging' | 'Perceiving';
  name: { id: string; en: string };
  short: { id: string; en: string };
  asks: { id: string; en: string };
  looksLike: { id: string; en: string };
  studyNote: { id: string; en: string };
}

export interface CoreFunctionGroup {
  id: 'intuition' | 'sensing' | 'thinking' | 'feeling';
  category: 'Perceiving' | 'Judging';
  title: { id: string; en: string };
  pair: readonly [FunctionCode, FunctionCode];
  keyDifference: { id: string; en: string };
}

export const PAIRS: DichotomyPair[] = ['EI', 'SN', 'TF', 'JP'];

export interface TemperamentInfo {
  name: { id: string; en: string };
  letters: { id: string; en: string };
  desc: { id: string; en: string };
  drive: { id: string; en: string };
  strong: { id: string; en: string };
}

export const TEMPERAMENTS: Record<Temperament, TemperamentInfo> = {
  NT: {
    name: { en: 'Analysts', id: 'Analis' },
    letters: { en: 'N + T', id: 'N + T' },
    desc: {
      en: 'Conceptual strategists and independent thinkers drawn to systems, root principles, and how ideas hold together. They value logical precision, long-term mastery, and rigorous problem solving.',
      id: 'Pemikir konseptual yang gemar memahami cara kerja sistem, menelusuri prinsip dasarnya, dan menguji konsistensi sebuah gagasan. Mereka menghargai kejernihan logika, pendalaman ilmu, dan pemecahan masalah yang menyeluruh.',
    },
    drive: {
      en: 'Competence, mastery, and coherent models',
      id: 'Kompetensi, keahlian, dan pemahaman yang menyeluruh',
    },
    strong: {
      en: 'Long-range strategy, systems design, and analytical problem solving',
      id: 'Strategi jangka panjang, perancangan sistem, dan analisis masalah',
    },
  },
  NF: {
    name: { en: 'Idealists', id: 'Idealis' },
    letters: { en: 'N + F', id: 'N + F' },
    desc: {
      en: 'Meaning-seekers focused on human potential, personal authenticity, and how values shape lives and culture. They look beneath the surface to connect insight with empathy and purpose.',
      id: 'Mereka mencari makna di balik pengalaman manusia, tertarik pada potensi diri, dan peduli pada peran nilai dalam membentuk hubungan serta budaya. Mereka berusaha memahami hal-hal yang tersirat, lalu menghubungkan wawasan dengan empati dan tujuan hidup.',
    },
    drive: {
      en: 'Purpose, authenticity, and human growth',
      id: 'Makna, keaslian diri, dan perkembangan manusia',
    },
    strong: {
      en: 'Reading unspoken dynamics, inspiring people, and aligning action with values',
      id: 'Membaca dinamika batin, menginspirasi orang lain, dan menyelaraskan tindakan dengan nilai',
    },
  },
  SJ: {
    name: { en: 'Guardians', id: 'Penjaga' },
    letters: { en: 'S + J', id: 'S + J' },
    desc: {
      en: 'Steady stewards who value reliability, tested precedent, and clear structures that keep communities safe and functional. They take ownership seriously and build trust through consistent follow-through.',
      id: 'Mereka menghargai keandalan, pengalaman yang telah teruji, dan aturan yang membuat kehidupan bersama berjalan tertib. Mereka memandang tanggung jawab dengan serius dan membangun kepercayaan melalui tindakan yang konsisten.',
    },
    drive: {
      en: 'Responsibility, continuity, and dependable order',
      id: 'Tanggung jawab, keberlanjutan, dan keteraturan yang tepercaya',
    },
    strong: {
      en: 'Execution, operational discipline, and safeguarding shared commitments',
      id: 'Eksekusi, disiplin operasional, dan menjaga komitmen bersama',
    },
  },
  SP: {
    name: { en: 'Artisans', id: 'Perajin' },
    letters: { en: 'S + P', id: 'S + P' },
    desc: {
      en: 'Practical improvisers attuned to the immediate environment, hands-on craft, and responding decisively in real time. They learn through direct action and bring tactile realism and momentum to the moment.',
      id: 'Mereka tanggap membaca keadaan, menyukai kegiatan praktis, dan mampu mengambil keputusan dengan cepat. Mereka belajar lewat pengalaman langsung serta mengandalkan keluwesan dan ketangkasan saat menghadapi situasi.',
    },
    drive: {
      en: 'Freedom, craft, and vivid direct experience',
      id: 'Kebebasan, keterampilan, dan pengalaman langsung',
    },
    strong: {
      en: 'Real-time adaptability, tactical execution, and tangible craft',
      id: 'Adaptasi langsung di lapangan, eksekusi taktis, dan karya nyata',
    },
  },
};

export const TEMPERAMENT_ORDER: readonly Temperament[] = ['NT', 'NF', 'SJ', 'SP'];

// Ordered introverts first, then extraverts within each temperament
export const TEMPERAMENT_TYPES: Record<Temperament, readonly MbtiCode[]> = {
  NT: ['INTJ', 'INTP', 'ENTJ', 'ENTP'],
  NF: ['INFJ', 'INFP', 'ENFJ', 'ENFP'],
  SJ: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'],
  SP: ['ISTP', 'ISFP', 'ESTP', 'ESFP'],
};

export const TEMPERAMENT_SLUGS: Record<Temperament, string> = {
  NT: 'analysts',
  NF: 'idealists',
  SJ: 'guardians',
  SP: 'artisans',
};

export const SLUG_TO_TEMPERAMENT: Record<string, Temperament> = {
  analysts: 'NT',
  idealists: 'NF',
  guardians: 'SJ',
  artisans: 'SP',
};

export const COMPAT_ORDER: MbtiCode[] = [
  'ENFJ', 'ENFP', 'ENTJ', 'ENTP',
  'ESFJ', 'ESFP', 'ESTJ', 'ESTP',
  'INFJ', 'INFP', 'INTJ', 'INTP',
  'ISFJ', 'ISFP', 'ISTJ', 'ISTP',
];

// Pair scores are undirected: A × B must equal B × A.
export const COMPAT_MATRIX: readonly (readonly number[])[] = [
  [76,88,76,76,82,76,82,64,70,94,76,76,76,82,82,64],
  [88,76,76,82,76,76,64,82,94,70,82,76,76,76,64,82],
  [76,76,76,88,82,64,82,76,76,76,70,94,82,64,76,82],
  [76,82,88,76,64,82,76,76,82,76,94,70,64,82,76,76],
  [82,76,82,64,76,88,76,76,76,82,82,64,70,94,76,76],
  [76,76,64,82,88,76,76,82,76,76,64,82,94,70,82,76],
  [82,64,82,76,76,76,76,88,82,64,76,79,79,76,70,94],
  [64,82,76,76,76,82,88,76,64,82,76,79,79,76,94,70],

  [70,94,76,82,76,76,82,64,76,88,82,76,76,76,82,64],
  [94,70,76,76,82,76,64,82,88,76,76,82,76,82,64,82],
  [76,82,70,94,82,64,76,76,82,76,76,88,82,64,76,76],
  [76,76,94,70,64,82,79,79,76,82,88,76,64,82,76,82],
  [76,76,82,64,70,94,79,79,76,76,82,64,76,88,82,76],
  [82,76,64,82,94,70,76,76,76,82,64,82,88,76,76,76],
  [82,64,76,76,76,82,70,94,82,64,76,76,82,76,76,88],
  [64,82,82,76,76,76,94,70,64,82,76,82,76,76,88,76],
];

export interface CompatibilityLevel {
  min: number;
  max: number;
  label: { id: string; en: string };
  description: { id: string; en: string };
}

export const COMPATIBILITY_LEVELS: readonly CompatibilityLevel[] = [
  {
    min: 90,
    max: 100,
    label: { id: 'Istimewa', en: 'Exceptional' },
    description: {
      id: 'Pola fungsi kognitif yang saling melengkapi.',
      en: 'Strong complementary cognitive architecture.',
    },
  },
  {
    min: 85,
    max: 89,
    label: { id: 'Tinggi', en: 'High' },
    description: {
      id: 'Banyak kesamaan, dengan perbedaan yang relatif mudah diselaraskan.',
      en: 'Strong alignment with manageable differences.',
    },
  },
  {
    min: 80,
    max: 84,
    label: { id: 'Kuat', en: 'Strong' },
    description: {
      id: 'Keseimbangan antara kesamaan dan perbedaan yang saling melengkapi.',
      en: 'Good balance of shared and complementary functions.',
    },
  },
  {
    min: 75,
    max: 79,
    label: { id: 'Sedang', en: 'Moderate' },
    description: {
      id: 'Pola berpikir yang terasa akrab, meski beberapa kekuatan bisa saling bertumpang tindih.',
      en: 'Familiar cognitive dynamics with potentially redundant strengths.',
    },
  },
  {
    min: 65,
    max: 74,
    label: { id: 'Perkembangan', en: 'Developmental' },
    description: {
      id: 'Perlu lebih banyak komunikasi, pemahaman, dan penyesuaian.',
      en: 'Requires greater mutual understanding and adjustment.',
    },
  },
  {
    min: 0,
    max: 64,
    label: { id: 'Menantang', en: 'Challenging' },
    description: {
      id: 'Perbedaan pola berpikir berpotensi lebih sering menimbulkan gesekan.',
      en: 'Greater potential for cognitive friction.',
    },
  },
];

export interface SpecialPairing {
  pair: readonly [MbtiCode, MbtiCode];
  score: number;
  relationship: { id: string; en: string };
  reason: string;
}

export const SPECIAL_PAIRINGS: readonly SpecialPairing[] = [
  {
    pair: ['ENFP', 'INFJ'],
    score: 94,
    relationship: { id: 'Pasangan Cermin', en: 'Mirror Pair' },
    reason: 'Ne-Ni, Fi-Fe, Te-Ti, Si-Se.',
  },
  {
    pair: ['ENFJ', 'INFP'],
    score: 94,
    relationship: { id: 'Pasangan Cermin', en: 'Mirror Pair' },
    reason: 'Fe-Fi, Ni-Ne, Se-Si, Ti-Te.',
  },
  {
    pair: ['ENTJ', 'INTP'],
    score: 94,
    relationship: { id: 'Pasangan Cermin', en: 'Mirror Pair' },
    reason: 'Te-Ti, Ni-Ne, Se-Si, Fi-Fe.',
  },
  {
    pair: ['ENTP', 'INTJ'],
    score: 94,
    relationship: { id: 'Pasangan Cermin', en: 'Mirror Pair' },
    reason: 'Ne-Ni, Ti-Te, Fe-Fi, Si-Se.',
  },
  {
    pair: ['ESFJ', 'ISFP'],
    score: 94,
    relationship: { id: 'Pasangan Cermin', en: 'Mirror Pair' },
    reason: 'Fe-Fi, Si-Se, Ne-Ni, Ti-Te.',
  },
  {
    pair: ['ESFP', 'ISFJ'],
    score: 94,
    relationship: { id: 'Pasangan Cermin', en: 'Mirror Pair' },
    reason: 'Se-Si, Fi-Fe, Te-Ti, Ni-Ne.',
  },
  {
    pair: ['ESTJ', 'ISTP'],
    score: 94,
    relationship: { id: 'Pasangan Cermin', en: 'Mirror Pair' },
    reason: 'Te-Ti, Si-Se, Ne-Ni, Fi-Fe.',
  },
  {
    pair: ['ESTP', 'ISTJ'],
    score: 94,
    relationship: { id: 'Pasangan Cermin', en: 'Mirror Pair' },
    reason: 'Se-Si, Ti-Te, Fe-Fi, Ni-Ne.',
  },
];

export const COMPATIBILITY_DIMENSIONS = [
  {
    key: 'similarity',
    weight: '25%',
    name: { id: 'Kesamaan Kognitif', en: 'Cognitive Similarity' },
    description: {
      id: 'Menilai seberapa banyak kesamaan dalam fungsi kognitif, cara memandang sesuatu, dan prioritas psikologis.',
      en: 'Measures shared cognitive functions, orientations, and psychological priorities.',
    },
    interpretation: {
      id: 'Semakin banyak kesamaan, semakin besar kemungkinan kedua tipe merasa akrab dan mudah memahami satu sama lain.',
      en: 'Higher similarity indicates greater familiarity and potential mutual understanding.',
    },
  },
  {
    key: 'complementarity',
    weight: '50%',
    name: { id: 'Komplementaritas Kognitif', en: 'Cognitive Complementarity' },
    description: {
      id: 'Menilai bagaimana perbedaan cara kerja fungsi kognitif dapat saling melengkapi dan menyeimbangkan.',
      en: 'Measures how opposing function orientations and different cognitive strengths balance one another.',
    },
    interpretation: {
      id: 'Semakin kuat sifat saling melengkapi, semakin besar peluang kedua tipe belajar dan berkembang bersama.',
      en: 'Higher complementarity indicates greater potential for mutual development and psychological balance.',
    },
  },
  {
    key: 'friction',
    weight: '25%',
    name: { id: 'Gesekan Kognitif', en: 'Cognitive Friction' },
    description: {
      id: 'Menilai potensi ketegangan yang muncul dari perbedaan susunan fungsi, prioritas, dan titik lemah masing-masing tipe.',
      en: 'Measures potential tension arising from differences in cognitive hierarchy, priorities, and inferior-function vulnerabilities.',
    },
    interpretation: {
      id: 'Semakin besar potensi gesekan, semakin besar pula kebutuhan untuk saling memahami dan menyesuaikan diri.',
      en: 'Higher friction indicates greater potential for misunderstanding and adjustment.',
    },
  },
] as const;

export const SCORING_MODEL = {
  version: '2.0',
  modelName: 'YZ School MBTI Cognitive Compatibility',
  formula: 'Overall = 60 + (0.16 * Similarity) + (0.34 * Complementarity) - (0.18 * Friction)',
  note: {
    id: 'Skor pada matriks ini merupakan perkiraan berbasis aturan (heuristik), bukan hasil pengukuran ilmiah. Bobot dan rumus di bawah menjelaskan kerangka penilaian yang direncanakan; skor pada matriks belum tentu dihitung langsung dari rumus tersebut.',
    en: 'The compatibility matrix contains provisional heuristic scores. The dimension weights and formula define the intended future scoring architecture; individual dimension values must be calibrated before claiming that every matrix score is calculated by the formula.',
  },
} as const;

export const DESIGN_PRINCIPLES: readonly { id: string; en: string }[] = [
  {
    id: 'Kesamaan dapat membuat dua orang lebih mudah merasa akrab dan saling memahami.',
    en: 'Similarity creates recognition and mutual understanding.',
  },
  {
    id: 'Perbedaan yang saling melengkapi dapat membuka ruang untuk belajar dan berkembang bersama.',
    en: 'Complementarity creates balance and mutual development.',
  },
  {
    id: 'Perbedaan juga dapat menuntut usaha lebih besar agar kedua pihak tetap saling memahami.',
    en: 'Friction determines the effort required to maintain understanding.',
  },
  {
    id: 'Susunan fungsi yang sama bisa terasa akrab, tetapi kedua pihak mungkin memiliki titik buta yang serupa.',
    en: 'Identical cognitive stacks can provide familiarity but may share blind spots.',
  },
  {
    id: 'Tipe cermin memiliki orientasi fungsi yang saling melengkapi pada keempat kelompok fungsi kognitif.',
    en: 'Mirror types offer complementary orientations across all four cognitive-function families.',
  },
  {
    id: 'Kesamaan fungsi dominan dapat menjadi titik temu, meski fungsi lainnya berbeda.',
    en: 'Shared dominant functions can provide a strong foundation even when the remaining functions differ.',
  },
  {
    id: 'Tidak ada pasangan yang menjamin keberhasilan hubungan.',
    en: 'No pairing guarantees relationship success.',
  },
];

export interface StackRoleGuide {
  position: string;
  role: { id: string; en: string };
  everydayTag: { id: string; en: string };
  everyday: { id: string; en: string };
  balanceNote: { id: string; en: string };
}

export const STACK_ROLE_GUIDES: readonly StackRoleGuide[] = [
  {
    position: '01',
    role: { id: 'Dominan', en: 'Dominant' },
    everydayTag: { id: 'Mode utama sehari-hari', en: 'Default autopilot' },
    everyday: {
      id: 'Lensa pertama yang aktif tanpa banyak usaha saat kamu membaca situasi, mencari solusi, dan mengambil keputusan harian.',
      en: 'Your most effortless lens on the world—what you rely on automatically when reading situations, solving problems, and making daily choices.',
    },
    balanceNote: {
      id: 'Terasa paling alami, tetapi bisa terlalu mendominasi jika jarang diimbangi.',
      en: 'Feels second nature, though it can overreach when left unchecked.',
    },
  },
  {
    position: '02',
    role: { id: 'Pendukung', en: 'Auxiliary' },
    everydayTag: { id: 'Penyeimbang utama', en: 'Trusted co-pilot' },
    everyday: {
      id: 'Menyeimbangkan arah fungsi dominan—menerjemahkan wawasan batin menjadi tindakan nyata, atau sebaliknya—agar keputusan tetap membumi di sekitar orang lain.',
      en: 'Balances your dominant focus by turning inward insight into outward action (or vice versa), keeping choices grounded around other people.',
    },
    balanceNote: {
      id: 'Umumnya makin matang dan terarah seiring pengalaman hidup.',
      en: 'Steady support that grows clearer through real-world experience.',
    },
  },
  {
    position: '03',
    role: { id: 'Tersier', en: 'Tertiary' },
    everydayTag: { id: 'Sisi eksploratif', en: 'Playful relief' },
    everyday: {
      id: 'Muncul saat santai, mengejar hobi, atau bereksperimen tanpa tekanan. Terasa menyenangkan untuk variasi, meski belum stabil saat beban berat menumpuk.',
      en: 'Shows up in curiosity, hobbies, creative relief, and low-stakes experimentation—refreshing when relaxed, though uneven under heavy pressure.',
    },
    balanceNote: {
      id: 'Lebih cocok untuk penyegaran daripada dipaksa menopang kerja penuh.',
      en: 'Works better for creative variety than sustained heavy lifting.',
    },
  },
  {
    position: '04',
    role: { id: 'Inferior', en: 'Inferior' },
    everydayTag: { id: 'Titik rentan & pemicu stres', en: 'Blind spot & stress trigger' },
    everyday: {
      id: 'Membutuhkan energi sadar lebih besar dalam rutinitas, sering terasa canggung saat lelah atau tertekan, namun menyimpan ruang keseimbangan jangka panjang.',
      en: 'Takes conscious effort in everyday routines, often surfaces awkwardly during fatigue or stress, yet holds quiet potential for long-term balance.',
    },
    balanceNote: {
      id: 'Berkembang pelan lewat kesadaran dan istirahat, bukan paksaan.',
      en: 'Grows gradually through patience rather than perfection.',
    },
  },
];

export interface CompatibilityGuideCard {
  id: string;
  tag: { id: string; en: string };
  title: { id: string; en: string };
  body: { id: string; en: string };
}

export const COMPATIBILITY_INSIGHT_CARDS: readonly CompatibilityGuideCard[] = [
  {
    id: 'three-metrics',
    tag: { id: '01 · Tiga sinyal', en: '01 · Three metrics' },
    title: {
      id: 'Mengapa ketiga metrik ini saling melengkapi',
      en: 'Why these three metrics matter together',
    },
    body: {
      id: 'Huruf yang sama memengaruhi kemudahan komunikasi awal dan ritme harian (S/N dalam menangkap ide, T/F dalam menimbang keputusan). Fungsi kognitif yang sama memberi bahasa berpikir yang akrab, sedangkan fungsi cermin mengukur sejauh mana kekuatan satu pihak menyeimbangkan sisi yang kurang alami pada pihak lain.',
      en: 'Shared letters shape everyday pace and early communication ease (such as S/N perception or T/F judgment). Shared functions create instant mental recognition, while mirror functions show how well one person’s natural strengths balance the other’s less used orientations.',
    },
  },
  {
    id: 'mirror-axis',
    tag: { id: '02 · Poros cermin (94%)', en: '02 · Mirror axis (94%)' },
    title: {
      id: 'Mengapa pasangan cermin mendapat skor tertinggi',
      en: 'Why mirror axes work so well',
    },
    body: {
      id: 'Ketika fungsi dari keluarga yang sama bertemu dengan orientasi berlawanan (Ni↔Ne, Te↔Ti, Fi↔Fe, Si↔Se) pada posisi yang sejajar—seperti ENTJ × INTP atau ENFP × INFJ—satu pihak menggali atau menguji ke dalam sementara pihak lain menggerakkan ke luar. Kedua belah pihak tetap sejalan pada fokus dominannya, tetapi saling menutup celah.',
      en: 'When opposite attitudes of the same family meet at aligned slots (Ni↔Ne, Te↔Ti, Fi↔Fe, Si↔Se)—as in ENTJ × INTP or ENFP × INFJ—one partner refines inward while the other explores or acts outward. Both operate on comparable priority levels without duplicating the same blind spots.',
    },
  },
  {
    id: 'same-position-trap',
    tag: { id: '03 · Posisi sama (76%)', en: '03 · Same-position overlap (76%)' },
    title: {
      id: 'Mengapa fungsi sama di posisi yang sama tidak selalu ideal',
      en: 'Why shared functions in the same position have a catch',
    },
    body: {
      id: 'Tipe identik (76%) memiliki susunan persis sama (4/4 di posisi yang sama). Awalnya terasa sangat nyambung, tetapi kedua orang mengandalkan kekuatan yang identik sekaligus berbagi titik buta dan pemicu stres Inferior yang persis sama—sehingga tidak ada penyeimbang alami saat masalah muncul.',
      en: 'Identical types (76%) share all four functions in the exact same slots. Communication feels immediately familiar, yet both partners rely on the same habits and share the exact same stressed Inferior blind spot—leaving little natural counterweight when pressure rises.',
    },
  },
  {
    id: 'percentage-bands',
    tag: { id: '04 · Membaca angka (64%–94%)', en: '04 · Behind the percentages' },
    title: {
      id: 'Arti di balik rentang persentase',
      en: 'How the score bands are formed',
    },
    body: {
      id: 'Dalam kerangka eksplorasi YZ, komplementaritas diberi bobot terbesar (50%) dibanding kesamaan (25%) dan gesekan (25%). Skor 90–94% muncul saat keempat poros saling mencerminkan secara sejajar; 80–89% hadir pada cermin lintas posisi atau tumpang tindih yang seimbang; 64–74% menandakan orientasi yang lebih kontras dan perlu penyesuaian sadar—bukan ukuran keberhasilan hubungan.',
      en: 'In YZ’s exploratory framework, complementarity weighs more (50%) than raw similarity (25%) or friction (25%). Scores of 90–94% reflect aligned mirror axes across all four slots; 80–89% show shifted mirrors or balanced overlap; 64–74% signal sharper contrasts that ask for patience—never a verdict on relationship success.',
    },
  },
];

export function getCompatibility(a: MbtiCode, b: MbtiCode): number {
  const row = COMPAT_MATRIX[COMPAT_ORDER.indexOf(a)];
  return row ? row[COMPAT_ORDER.indexOf(b)] ?? 0 : 0;
}

export function getCompatibilityLevel(score: number): CompatibilityLevel {
  return (
    COMPATIBILITY_LEVELS.find((lvl) => score >= lvl.min && score <= lvl.max) ??
    COMPATIBILITY_LEVELS[COMPATIBILITY_LEVELS.length - 1]
  );
}

export function getSpecialPairing(a: MbtiCode, b: MbtiCode): SpecialPairing | null {
  return (
    SPECIAL_PAIRINGS.find(
      ({ pair }) => (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a)
    ) ?? null
  );
}

export function getRankedMatches(
  code: MbtiCode,
  includeSelf = false
): { code: MbtiCode; pct: number }[] {
  const row = COMPAT_MATRIX[COMPAT_ORDER.indexOf(code)];
  if (!row) return [];
  return COMPAT_ORDER.map((other, idx) => ({ code: other, pct: row[idx] }))
    .filter((entry) => includeSelf || entry.code !== code)
    .sort((a, b) => b.pct - a.pct);
}

export const QUESTIONS: QuestionItem[] = [
  {
    pairFirst: 'E',
    firstPole: { id: 'Berinteraksi dengan orang lain membuat energiku bertambah', en: 'Talking with people recharges me' },
    secondPole: { id: 'Waktu sendiri membantuku mengisi kembali energi', en: 'Time alone recharges me' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku belajar dari contoh nyata', en: 'I learn from real examples' },
    secondPole: { id: 'Aku lebih mudah memahami gambaran besarnya terlebih dahulu', en: 'I learn from the big concept' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Aku memutuskan dengan logika', en: 'I decide by logic' },
    secondPole: { id: 'Aku mempertimbangkan nilai dan perasaan orang yang terdampak', en: 'I decide by values and feelings' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku lebih suka merencanakan liburan dari jauh hari', en: 'I plan trips ahead' },
    secondPole: { id: 'Aku lebih suka menentukan rencana liburan sambil jalan', en: 'I improvise trips' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku sering menemukan pikiranku saat berbicara', en: 'I think by talking' },
    secondPole: { id: 'Aku lebih suka memikirkan sesuatu sebelum mengatakannya', en: 'I think before I talk' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku lebih dulu melihat detail', en: 'I notice details first' },
    secondPole: { id: 'Aku lebih dulu melihat pola', en: 'I notice patterns first' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Jika teman melakukan kesalahan, aku cenderung mengatakannya secara langsung', en: 'When a friend is wrong, I say so directly' },
    secondPole: { id: 'Jika teman melakukan kesalahan, aku cenderung menyampaikan pendapat dengan menjaga perasaannya', en: 'When a friend is wrong, I protect their feelings' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku biasanya menyelesaikan tugas jauh sebelum tenggat', en: 'I finish well before deadlines' },
    secondPole: { id: 'Aku sering baru bekerja cepat saat tenggat sudah dekat', en: 'I sprint near deadlines' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku biasa memulai obrolan', en: 'I usually start conversations' },
    secondPole: { id: 'Aku biasanya menunggu orang lain memulai percakapan', en: 'I usually wait to be approached' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku percaya cara yang sudah terbukti', en: 'I trust proven methods' },
    secondPole: { id: 'Aku tertarik mencoba cara baru', en: "I'm drawn to new methods" },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Adil berarti aturan yang sama', en: 'Fair means the same rules for all' },
    secondPole: { id: 'Adil berarti memahami tiap keadaan', en: 'Fair means weighing each situation' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku lebih suka keputusan segera ditetapkan', en: 'I like decisions settled' },
    secondPole: { id: 'Aku ingin pilihan tetap terbuka', en: 'I like keeping options open' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku suka punya banyak kenalan', en: 'I like knowing many people' },
    secondPole: { id: 'Aku lebih suka memiliki beberapa teman dekat daripada banyak kenalan', en: 'I like a few close friends' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku fokus pada kondisi sekarang', en: 'I focus on what is' },
    secondPole: { id: 'Aku fokus pada kemungkinan', en: 'I focus on what could be' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Saat terjadi konflik, aku lebih fokus mencari apa yang benar', en: "In conflict, I look for what's correct" },
    secondPole: { id: 'Saat terjadi konflik, aku lebih fokus menjaga hubungan tetap baik', en: 'In conflict, I look for harmony' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku nyaman dengan jadwal', en: "I'm comfortable with a schedule" },
    secondPole: { id: 'Aku nyaman menyesuaikan rencana dengan keadaan', en: "I'm comfortable going with the flow" },
  },
  // Tiebreaker questions (index >= 16)
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku merasa bersemangat saat berada di acara yang ramai', en: 'Busy events energize me' },
    secondPole: { id: 'Aku lebih nyaman di suasana tenang', en: "I'm more at ease in quiet places" },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Saat mendapat kabar, aku ingin segera membagikannya', en: 'I share news right away' },
    secondPole: { id: 'Saat mendapat kabar, aku cenderung menyimpannya untuk diri sendiri dulu', en: 'I keep news to myself for a while' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku lebih suka mengerjakan sesuatu bersama orang lain', en: 'I like working alongside others' },
    secondPole: { id: 'Aku suka kerja sendiri', en: 'I like working on my own' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku suka instruksi yang jelas dan rinci', en: 'I like clear, detailed instructions' },
    secondPole: { id: 'Aku lebih suka memahami tujuan besarnya, lalu menentukan caraku sendiri', en: 'I like the big picture and finding my own way' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Saat bercerita, aku biasanya menyampaikan kejadian secara runtut dan berdasarkan fakta', en: 'I describe things step by step with facts' },
    secondPole: { id: 'Saat bercerita, aku sering menggunakan perumpamaan atau analogi', en: 'I often describe things with metaphors' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku tertarik pada kegunaan praktisnya', en: 'I care about practical use' },
    secondPole: { id: 'Aku lebih tertarik memahami makna yang tersembunyi di baliknya', en: 'I care about the meaning behind it' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Saat memberi masukan, aku langsung menyoroti hal yang perlu diperbaiki', en: 'My feedback focuses on what to fix' },
    secondPole: { id: 'Saat memberi masukan, aku biasanya memulai dengan menyampaikan hal yang sudah baik', en: 'My feedback starts with appreciation' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Argumen yang kuat paling meyakinkanku', en: 'A strong argument convinces me most' },
    secondPole: { id: 'Dampak pada orang paling meyakinkanku', en: 'The effect on people convinces me most' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Teman curhat, aku bantu cari solusi', en: 'When a friend vents, I look for solutions' },
    secondPole: { id: 'Saat teman bercerita tentang masalahnya, aku lebih memilih mendengarkan dan memahami perasaannya', en: 'When a friend vents, I stay with their feelings' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku membuat daftar tugas', en: 'I make to-do lists' },
    secondPole: { id: 'Aku cenderung mengerjakan hal yang paling sesuai dengan keadaan saat itu', en: 'I do what feels right at the moment' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Perubahan rencana mendadak menggangguku', en: 'Sudden plan changes bother me' },
    secondPole: { id: 'Perubahan rencana mendadak terasa seru', en: 'Sudden plan changes feel fun' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku menuntaskan satu hal sebelum mulai yang lain', en: 'I finish one thing before starting another' },
    secondPole: { id: 'Aku sering mengerjakan beberapa hal dalam waktu bersamaan', en: 'I run several things at once' },
  },
];

export interface TypePopulationInfo {
  rank: number;
  roman: string;
  pct: string;
  dominant: FunctionCode;
}

export const TYPE_POPULATION: Record<MbtiCode, TypePopulationInfo> = {
  INFJ: { rank: 1, roman: 'I', pct: '1.5%', dominant: 'Ni' },
  ENTJ: { rank: 2, roman: 'II', pct: '1.8%', dominant: 'Te' },
  INTJ: { rank: 3, roman: 'III', pct: '2.1%', dominant: 'Ni' },
  ENFJ: { rank: 4, roman: 'IV', pct: '2.5%', dominant: 'Fe' },
  ENTP: { rank: 5, roman: 'V', pct: '3.2%', dominant: 'Ne' },
  INTP: { rank: 6, roman: 'VI', pct: '3.3%', dominant: 'Ti' },
  ESTP: { rank: 7, roman: 'VII', pct: '4.3%', dominant: 'Se' },
  INFP: { rank: 8, roman: 'VIII', pct: '4.4%', dominant: 'Fi' },
  ISTP: { rank: 9, roman: 'IX', pct: '5.4%', dominant: 'Ti' },
  ENFP: { rank: 10, roman: 'X', pct: '8.1%', dominant: 'Ne' },
  ESFP: { rank: 11, roman: 'XI', pct: '8.5%', dominant: 'Se' },
  ESTJ: { rank: 12, roman: 'XII', pct: '8.7%', dominant: 'Te' },
  ISFP: { rank: 13, roman: 'XIII', pct: '8.8%', dominant: 'Fi' },
  ISTJ: { rank: 14, roman: 'XIV', pct: '11.6%', dominant: 'Si' },
  ESFJ: { rank: 15, roman: 'XV', pct: '12.3%', dominant: 'Fe' },
  ISFJ: { rank: 16, roman: 'XVI', pct: '13.8%', dominant: 'Si' },
};

export const TYPES: Record<MbtiCode, TypeInfo> = {
  INTJ: {
    code: 'INTJ',
    temperament: 'NT',
    title: { id: 'Perancang Strategi', en: 'Strategic Forecaster' },
    summary: {
      id: 'Senang menyusun strategi jangka panjang dan mencari cara agar sistem bekerja lebih baik.',
      en: 'Builds long-range plans and likes improving systems.',
    },
    strengths: {
      id: 'Mandiri dalam berpikir, cepat menemukan kelemahan suatu rancangan, dan tekun mewujudkan visi.',
      en: 'Independent in thought, quick to spot structural flaws, and persistent in executing a long-term vision.',
    },
    growthEdge: {
      id: 'Lebih sabar menghadapi urusan praktis sehari-hari dan memberi ruang bagi sudut pandang emosional orang lain.',
      en: 'Practicing patience with day-to-day practical details and leaving room for others’ emotional perspectives.',
    },
    famous: ['Isaac Newton', 'Nikola Tesla', 'Friedrich Nietzsche', 'Hannibal Barca', 'Christopher Nolan'],
  },
  INTP: {
    code: 'INTP',
    temperament: 'NT',
    title: { id: 'Analis Konseptual', en: 'Conceptual Analyst' },
    summary: {
      id: 'Senang mengurai sebuah konsep hingga menemukan dasar logikanya.',
      en: 'Enjoys taking concepts apart until the logic is clear.',
    },
    strengths: {
      id: 'Objektif, piawai menemukan pertentangan yang tersembunyi, dan mampu menyusun kerangka teori yang runtut.',
      en: 'Objective, skilled at spotting hidden contradictions, and adept at building clean theoretical frameworks.',
    },
    growthEdge: {
      id: 'Mewujudkan gagasan menjadi tindakan nyata dan menyelesaikan pekerjaan rutin sebelum beralih ke hal lain.',
      en: 'Translating well-formed ideas into concrete follow-through and closing routine tasks before moving on.',
    },
    famous: ['Albert Einstein', 'Charles Darwin', 'Socrates', 'René Descartes', 'Bill Gates'],
  },
  ENTJ: {
    code: 'ENTJ',
    temperament: 'NT',
    title: { id: 'Direktur Sistem', en: 'System Director' },
    summary: {
      id: 'Sigap mengarahkan orang dan sumber daya untuk mencapai tujuan.',
      en: 'Quick to organise people and resources toward a goal.',
    },
    strengths: {
      id: 'Tegas, berorientasi pada hasil, dan mampu mengubah persoalan rumit menjadi rencana kerja yang jelas.',
      en: 'Decisive, outcome-oriented, and adept at turning complex problems into clear action plans.',
    },
    growthEdge: {
      id: 'Meluangkan waktu untuk mendengarkan kekhawatiran anggota tim sebelum menentukan arah.',
      en: 'Slowing down to hear personal concerns and nuance before locking in a direction.',
    },
    famous: ['Julius Caesar', 'Napoleon Bonaparte', 'Margaret Thatcher', 'Steve Jobs'],
  },
  ENTP: {
    code: 'ENTP',
    temperament: 'NT',
    title: { id: 'Penjelajah Kemungkinan', en: 'Possibility Explorer' },
    summary: {
      id: 'Senang menguji gagasan dan menemukan cara pandang yang berbeda.',
      en: 'Likes testing ideas and finding new angles.',
    },
    strengths: {
      id: 'Mudah menghubungkan gagasan dari berbagai bidang, cekatan beradu argumen, dan peka melihat peluang yang luput dari perhatian.',
      en: 'Quick to connect ideas across domains, nimble in debate, and alert to overlooked opportunities.',
    },
    growthEdge: {
      id: 'Menuntaskan satu proyek prioritas sebelum beralih mengejar gagasan baru.',
      en: 'Sustaining focus on one priority through completion rather than chasing every fresh tangent.',
    },
    famous: ['Leonardo da Vinci', 'Benjamin Franklin', 'Thomas Edison', 'Mark Twain', 'Richard Feynman'],
  },
  INFJ: {
    code: 'INFJ',
    temperament: 'NF',
    title: { id: 'Pembaca Makna', en: 'Meaning Reader' },
    summary: {
      id: 'Gemar mencari makna dan memahami arah perkembangan orang lain.',
      en: 'Looks for meaning and thinks about where people are heading.',
    },
    strengths: {
      id: 'Berpandangan jauh ke depan, peka terhadap perasaan dan dinamika orang lain, serta teguh memegang prinsip.',
      en: 'Foresighted, perceptive of unspoken human dynamics, and deeply committed to guiding principles.',
    },
    growthEdge: {
      id: 'Menetapkan batas kemampuan diri dan memeriksa intuisi dengan fakta yang nyata.',
      en: 'Setting realistic personal boundaries and grounding intuitive impressions in concrete reality.',
    },
    famous: ['Nelson Mandela', 'Martin Luther King Jr.', 'Mahatma Gandhi', 'Joan of Arc', 'Carl Jung'],
  },
  INFP: {
    code: 'INFP',
    temperament: 'NF',
    title: { id: 'Penjaga Nilai', en: 'Value Keeper' },
    summary: {
      id: 'Berpegang teguh pada nilai pribadi dan memiliki imajinasi yang kaya.',
      en: 'Holds to personal values and has a rich imagination.',
    },
    strengths: {
      id: 'Tulus menjadi diri sendiri, memiliki empati yang kuat, dan mampu mengungkapkan pengalaman batin melalui cara yang kreatif.',
      en: 'Authentic, deeply empathetic, and gifted at expressing subtle human experience creatively.',
    },
    growthEdge: {
      id: 'Tetap berani mengambil keputusan praktis dan menerima masukan terus terang, meski terasa tidak nyaman.',
      en: 'Engaging with practical structure and candid critique rather than retreating when conflict arises.',
    },
    famous: ['William Shakespeare', 'J.R.R. Tolkien', 'Vincent van Gogh', 'Princess Diana', 'Hayao Miyazaki'],
  },
  ENFJ: {
    code: 'ENFJ',
    temperament: 'NF',
    title: { id: 'Pengembang Manusia', en: 'People Developer' },
    summary: {
      id: 'Peka membaca suasana dan senang membantu orang lain berkembang.',
      en: 'Reads the room and helps people grow.',
    },
    strengths: {
      id: 'Pandai berkomunikasi, mampu menyatukan orang dengan latar berbeda, dan bersemangat membantu orang lain mengembangkan potensinya.',
      en: 'Articulate, able to unite diverse groups, and energised by helping others reach their potential.',
    },
    growthEdge: {
      id: 'Tetap memperhatikan kebutuhan diri sendiri, bukan hanya menjaga keharmonisan orang-orang di sekitar.',
      en: 'Making space for personal needs and objective critique alongside caring for group harmony.',
    },
    famous: ['Barack Obama', 'Oprah Winfrey', 'Maya Angelou', 'Mikhail Gorbachev', 'Pope John Paul II'],
  },
  ENFP: {
    code: 'ENFP',
    temperament: 'NF',
    title: { id: 'Penghubung Kemungkinan', en: 'Possibility Connector' },
    summary: {
      id: 'Bersemangat menyambut gagasan dan perkenalan baru.',
      en: 'Enthusiastic about new ideas and people.',
    },
    strengths: {
      id: 'Hangat, penuh imajinasi, dan mampu mengajak orang lain bersemangat memulai sesuatu.',
      en: 'Warm, imaginative, and contagious in rallying people around fresh possibilities.',
    },
    growthEdge: {
      id: 'Membangun kebiasaan sederhana agar semangat di awal tetap terjaga hingga pekerjaan selesai.',
      en: 'Building light, steady routines so early enthusiasm carries cleanly into finished work.',
    },
    famous: ['Robin Williams', 'Walt Disney', 'Oscar Wilde', 'Anne Frank', 'Quentin Tarantino'],
  },
  ISTJ: {
    code: 'ISTJ',
    temperament: 'SJ',
    title: { id: 'Penjaga Ketertiban', en: 'Order Keeper' },
    summary: {
      id: 'Cermat, konsisten, dan dapat diandalkan dalam menepati janji.',
      en: 'Careful, consistent and keeps commitments.',
    },
    strengths: {
      id: 'Dapat diandalkan, teliti terhadap fakta, dan tetap tenang saat menangani tugas dengan standar tinggi.',
      en: 'Dependable, rigorous with factual accuracy, and steady under exacting responsibilities.',
    },
    growthEdge: {
      id: 'Lebih terbuka mencoba cara baru ketika perubahan keadaan membuat prosedur lama tidak lagi memadai.',
      en: 'Staying open to unfamiliar methods when changing circumstances outgrow established rules.',
    },
    famous: ['George Washington', 'Queen Elizabeth II', 'Warren Buffett', 'Angela Merkel', 'George Orwell'],
  },
  ISFJ: {
    code: 'ISFJ',
    temperament: 'SJ',
    title: { id: 'Perawat Setia', en: 'Loyal Carer' },
    summary: {
      id: 'Peka terhadap kebutuhan sehari-hari orang-orang terdekat.',
      en: 'Attentive to the practical needs of people close by.',
    },
    strengths: {
      id: 'Memperhatikan hal-hal kecil yang membuat orang lain nyaman, setia, dan tekun membantu tanpa mencari perhatian.',
      en: 'Attentive to thoughtful practical details, loyal, and quietly tireless in supporting others.',
    },
    growthEdge: {
      id: 'Berani menolak dengan tegas ketika tanggung jawab yang dibebankan sudah melewati batas.',
      en: 'Speaking up directly when obligations pile up rather than absorbing every burden silently.',
    },
    famous: ['Mother Teresa', 'Rosa Parks', 'Queen Victoria', 'Keanu Reeves', 'Audrey Hepburn'],
  },
  ESTJ: {
    code: 'ESTJ',
    temperament: 'SJ',
    title: { id: 'Manajer Operasional', en: 'Operational Manager' },
    summary: {
      id: 'Menyukai aturan yang jelas dan pekerjaan yang diselesaikan dengan baik.',
      en: 'Likes clear rules and finished work.',
    },
    strengths: {
      id: 'Teratur, jelas saat berkoordinasi, dan konsisten menjaga mutu pekerjaan.',
      en: 'Organised, direct in coordination, and reliable at upholding clear operational standards.',
    },
    growthEdge: {
      id: 'Memberi ruang bagi cara kerja yang berbeda selama tujuan bersama tetap tercapai.',
      en: 'Allowing room for differing work styles when they still lead to sound outcomes.',
    },
    famous: ['Dwight D. Eisenhower', 'Henry Ford', 'John D. Rockefeller', 'Lyndon B. Johnson', 'Michelle Obama'],
  },
  ESFJ: {
    code: 'ESFJ',
    temperament: 'SJ',
    title: { id: 'Tuan Rumah', en: 'Host' },
    summary: {
      id: 'Senang menjaga kebersamaan dan sigap membantu saat dibutuhkan.',
      en: 'Keeps the group together and is ready to help.',
    },
    strengths: {
      id: 'Ramah, memahami kebiasaan dan norma sosial, serta berusaha memastikan setiap orang merasa diterima.',
      en: 'Gracious, attuned to shared traditions and social cues, and proactive in making everyone feel included.',
    },
    growthEdge: {
      id: 'Tidak menggantungkan harga diri pada persetujuan orang lain dan tetap tenang saat perbedaan pendapat tak terhindarkan.',
      en: 'Separating self-worth from universal approval and staying grounded when disagreement is necessary.',
    },
    famous: ['Taylor Swift', 'Bill Clinton', 'Jennifer Lopez', 'Desmond Tutu', 'Sam Walton'],
  },
  ISTP: {
    code: 'ISTP',
    temperament: 'SP',
    title: { id: 'Pemecah Masalah Tenang', en: 'Calm Troubleshooter' },
    summary: {
      id: 'Praktis, tenang, dan lebih mudah belajar lewat pengalaman langsung.',
      en: 'Practical, calm and learns by doing.',
    },
    strengths: {
      id: 'Tetap tenang dalam situasi mendesak, cepat memahami cara kerja alat atau sistem, dan tidak banyak bicara.',
      en: 'Composed under pressure, intuitive with mechanics and systems, and economical with words.',
    },
    growthEdge: {
      id: 'Lebih terbuka menyampaikan niat dan rencana agar orang terdekat tidak merasa diabaikan.',
      en: 'Sharing intentions and plans aloud more often so collaborators are not left guessing.',
    },
    famous: ['Bruce Lee', 'Miyamoto Musashi', 'Amelia Earhart', 'Clint Eastwood', 'Michael Jordan'],
  },
  ISFP: {
    code: 'ISFP',
    temperament: 'SP',
    title: { id: 'Seniman Rasa', en: 'Sensory Artist' },
    summary: {
      id: 'Peka terhadap keindahan dan berpegang pada nilai pribadi.',
      en: 'Sensitive to beauty and follows personal values.',
    },
    strengths: {
      id: 'Menikmati apa yang sedang dijalani, memiliki kepekaan estetika, serta lembut tanpa mengorbankan prinsip.',
      en: 'Present in the moment, naturally attuned to aesthetics, and gentle yet firm on personal values.',
    },
    growthEdge: {
      id: 'Menyusun rencana jangka menengah agar tetap punya ruang untuk berekspresi.',
      en: 'Building light long-range planning so creative freedom stays supported.',
    },
    famous: ['Frida Kahlo', 'Michael Jackson', 'Bob Dylan', 'Audrey Hepburn', 'Rihanna'],
  },
  ESTP: {
    code: 'ESTP',
    temperament: 'SP',
    title: { id: 'Pelaku Cepat', en: 'Quick Mover' },
    summary: {
      id: 'Cepat membaca keadaan dan berani mengambil tindakan.',
      en: 'Responds fast to situations and is willing to act.',
    },
    strengths: {
      id: 'Praktis, sigap melihat peluang, dan berenergi saat mencari jalan keluar dari kebuntuan.',
      en: 'Pragmatic, quick to read live opportunities, and energetic at breaking through deadlocks.',
    },
    growthEdge: {
      id: 'Mempertimbangkan dampak jangka panjang sebelum mengambil risiko besar secara spontan.',
      en: 'Pausing to weigh longer-term consequences before leaping into high-stakes action.',
    },
    famous: ['Theodore Roosevelt', 'Ernest Hemingway', 'Madonna', 'Winston Churchill', 'Genghis Khan', 'Alexander the Great'],
  },
  ESFP: {
    code: 'ESFP',
    temperament: 'SP',
    title: { id: 'Penyemangat', en: 'Energizer' },
    summary: {
      id: 'Hangat, spontan, dan pandai menikmati momen.',
      en: 'Warm, spontaneous and enjoys the moment.',
    },
    strengths: {
      id: 'Mencairkan suasana, sigap membantu secara langsung, dan mudah akrab dengan orang lain.',
      en: 'Brings warmth to any room, offers immediate practical help, and builds rapport effortlessly.',
    },
    growthEdge: {
      id: 'Meluangkan waktu untuk refleksi dan menjaga komitmen jangka panjang, meski tidak selalu terasa menyenangkan.',
      en: 'Making time for quiet reflection and long-term commitments even when they feel less immediate.',
    },
    famous: ['Elvis Presley', 'Marilyn Monroe', 'Adele', 'Ronald Reagan', 'Jamie Oliver'],
  },
};

export const CORE_FUNCTION_GROUPS: readonly CoreFunctionGroup[] = [
  {
    id: 'intuition',
    category: 'Perceiving',
    title: { id: 'Intuisi', en: 'Intuition' },
    pair: ['Ni', 'Ne'],
    keyDifference: {
      id: 'Ni menyaring pola ke dalam menuju satu arah utama; Ne bercabang ke luar dari satu pemantik menjadi banyak kemungkinan baru.',
      en: 'Ni narrows scattered patterns inward toward one singular trajectory; Ne branches outward from one spark into many new possibilities.',
    },
  },
  {
    id: 'sensing',
    category: 'Perceiving',
    title: { id: 'Penginderaan', en: 'Sensing' },
    pair: ['Si', 'Se'],
    keyDifference: {
      id: 'Si menambatkan persepsi masa kini pada pengalaman yang tersimpan; Se menyelam langsung ke data indrawi dan momentum saat ini.',
      en: 'Si anchors present perception against stored personal precedent; Se immerses directly in live sensory data and immediate physical impact.',
    },
  },
  {
    id: 'thinking',
    category: 'Judging',
    title: { id: 'Berpikir', en: 'Thinking' },
    pair: ['Ti', 'Te'],
    keyDifference: {
      id: 'Ti menguji kebenaran lewat koherensi logika internal; Te menilai efektivitas lewat bukti nyata, struktur kerja, dan hasil.',
      en: 'Ti judges truth by internal logical coherence regardless of utility; Te judges effectiveness by external evidence, structure, and results.',
    },
  },
  {
    id: 'feeling',
    category: 'Judging',
    title: { id: 'Perasaan', en: 'Feeling' },
    pair: ['Fi', 'Fe'],
    keyDifference: {
      id: 'Fi menilai keselarasan ke dalam berdasarkan nurani pribadi; Fe menjaga harmoni ke luar melalui nilai bersama dan suasana sosial.',
      en: 'Fi evaluates alignment inward against personal conscience; Fe evaluates harmony outward through shared values and social atmosphere.',
    },
  },
];

export const FUNCTIONS: Record<FunctionCode, FunctionInfo> = {
  Te: {
    code: 'Te',
    attitude: 'Extraverted',
    category: 'Judging',
    name: { id: 'Berpikir ekstrovert', en: 'Extraverted Thinking' },
    short: {
      id: 'Menata dunia luar dengan target dan hasil.',
      en: 'Organises the outside world around goals and results.',
    },
    asks: {
      id: 'Langkah terukur apa yang paling efektif menuntaskan tujuan ini?',
      en: 'What measurable step moves this toward completion?',
    },
    looksLike: {
      id: 'Menyusun jadwal kerja, menetapkan tolok ukur jelas, membagi peran, dan membereskan hambatan di lapangan.',
      en: 'Structuring timelines, defining clear criteria, delegating roles, and clearing bottlenecks in the external workflow.',
    },
    studyNote: {
      id: 'Menilai gagasan dari efektivitas, struktur langkah, metrik terukur, dan eksekusi nyata.',
      en: 'Evaluates ideas by efficiency, measurable criteria, clear delegation, and tangible execution.',
    },
  },
  Ti: {
    code: 'Ti',
    attitude: 'Introverted',
    category: 'Judging',
    name: { id: 'Berpikir introvert', en: 'Introverted Thinking' },
    short: {
      id: 'Menyusun logika internal yang konsisten.',
      en: 'Builds a consistent inner logic.',
    },
    asks: {
      id: 'Apakah kerangka logikanya konsisten dari prinsip dasarnya?',
      en: 'Does the underlying logic hold up from first principles?',
    },
    looksLike: {
      id: 'Membedah definisi dalam diam, menguji celah kontradiksi, dan merakit ulang model berpikir yang presisi.',
      en: 'Dissecting terms silently, testing edge cases for contradictions, and rebuilding a cleaner mental model.',
    },
    studyNote: {
      id: 'Membedah definisi, mencari prinsip dasar, dan memastikan setiap argumen bebas kontradiksi.',
      en: 'Refines definitions, hunts for first principles, and checks every premise for internal consistency.',
    },
  },
  Fe: {
    code: 'Fe',
    attitude: 'Extraverted',
    category: 'Judging',
    name: { id: 'Perasaan ekstrovert', en: 'Extraverted Feeling' },
    short: {
      id: 'Menyelaraskan diri dengan perasaan kelompok.',
      en: 'Tunes in to the feelings of the group.',
    },
    asks: {
      id: 'Bagaimana dampaknya terhadap suasana kelompok dan relasi bersama?',
      en: 'How does this land on the group and our shared harmony?',
    },
    looksLike: {
      id: 'Menyesuaikan nada bicara agar semua nyaman, menyuarakan norma bersama, dan menjaga kehangatan relasi.',
      en: 'Adjusting tone to put others at ease, articulating shared expectations, and rallying people around mutual care.',
    },
    studyNote: {
      id: 'Menangkap iklim sosial, menjaga etika bersama, dan mengambil keputusan demi kohesi relasi.',
      en: 'Reads the emotional climate, honours shared norms, and steers choices toward relational cohesion.',
    },
  },
  Fi: {
    code: 'Fi',
    attitude: 'Introverted',
    category: 'Judging',
    name: { id: 'Perasaan introvert', en: 'Introverted Feeling' },
    short: {
      id: 'Menimbang dengan nilai pribadi.',
      en: 'Weighs choices against personal values.',
    },
    asks: {
      id: 'Apakah pilihan ini selaras dengan nurani dan nilai pribadiku?',
      en: 'Does this truly ring honest with my core values?',
    },
    looksLike: {
      id: 'Menjaga batas prinsip secara tenang, langsung merasakan ketulusan seseorang, dan menolak kompromi yang terasa palsu.',
      en: 'Holding firm quiet boundaries, sensing emotional authenticity immediately, and refusing compromises that feel false.',
    },
    studyNote: {
      id: 'Menguji keselarasan tindakan dengan nurani, autentisitas, dan empati mendalam pada individu.',
      en: 'Tests actions against personal conscience, authenticity, and deep individual resonance.',
    },
  },
  Ne: {
    code: 'Ne',
    attitude: 'Extraverted',
    category: 'Perceiving',
    name: { id: 'Intuisi ekstrovert', en: 'Extraverted Intuition' },
    short: {
      id: 'Melihat banyak kemungkinan.',
      en: 'Sees many possibilities.',
    },
    asks: {
      id: 'Kemungkinan baru apa lagi yang bisa terhubung dari sini?',
      en: 'What else could this connect to or become?',
    },
    looksLike: {
      id: 'Menghubungkan ide lintas bidang dalam obrolan, melihat sudut tak terduga, dan membuka banyak jalur baru.',
      en: 'Riffing across unrelated fields in conversation, spotting hidden angles, and keeping several fresh paths open.',
    },
    studyNote: {
      id: 'Menghubungkan ide-ide yang berjauhan, memunculkan alternatif baru, dan nyaman dengan ambiguitas.',
      en: 'Sparks connections across distant domains, generates alternatives rapidly, and thrives in open ambiguity.',
    },
  },
  Ni: {
    code: 'Ni',
    attitude: 'Introverted',
    category: 'Perceiving',
    name: { id: 'Intuisi introvert', en: 'Introverted Intuition' },
    short: {
      id: 'Merangkai pola menjadi satu arah.',
      en: 'Draws patterns into one direction.',
    },
    asks: {
      id: 'Ke mana semua pola ini akan mengerucut seiring waktu?',
      en: 'Where is this all converging over time?',
    },
    looksLike: {
      id: 'Mengambil jarak sejenak hingga petunjuk yang terpisah menyatu menjadi satu proyeksi jangka panjang yang jelas.',
      en: 'Stepping back quietly until fragmented clues snap into a single long-range forecast or inevitability.',
    },
    studyNote: {
      id: 'Menyaring sinyal bawah sadar menjadi satu sintesis jangka panjang tentang ke mana sesuatu bergerak.',
      en: 'Distills scattered impressions into a single convergent insight about where events are heading.',
    },
  },
  Se: {
    code: 'Se',
    attitude: 'Extraverted',
    category: 'Perceiving',
    name: { id: 'Pengindraan ekstrovert', en: 'Extraverted Sensing' },
    short: {
      id: 'Menangkap yang terjadi saat ini.',
      en: 'Takes in what is happening right now.',
    },
    asks: {
      id: 'Apa yang benar-benar terjadi di depan mata saat ini?',
      en: 'What is physically happening right here, right now?',
    },
    looksLike: {
      id: 'Membaca momentum ruangan secara langsung, bereaksi cepat di tempat, dan terlibat penuh pada aksi nyata.',
      en: 'Reading live energy in the room, reacting in real time, and engaging directly with texture, action, and momentum.',
    },
    studyNote: {
      id: 'Peka pada detail fisik langsung, momentum ruangan, dan tanggap berimprovisasi di situasi nyata.',
      en: 'Attuned to immediate sensory detail, physical momentum, and real-time responsiveness.',
    },
  },
  Si: {
    code: 'Si',
    attitude: 'Introverted',
    category: 'Perceiving',
    name: { id: 'Pengindraan introvert', en: 'Introverted Sensing' },
    short: {
      id: 'Membandingkan dengan pengalaman.',
      en: 'Compares with past experience.',
    },
    asks: {
      id: 'Bagaimana ini dibandingkan dengan pengalaman nyata yang sudah teruji?',
      en: 'How does this compare with what proved true before?',
    },
    looksLike: {
      id: 'Peka pada perubahan kecil dari kondisi baku, menjaga rutinitas tepercaya, dan mengingat preseden secara rinci.',
      en: 'Noticing subtle shifts from baseline, preserving trusted routines, and recalling exact precedent.',
    },
    studyNote: {
      id: 'Menyimpan preseden konkret secara rinci untuk mengenali pola yang stabil, aman, dan tepercaya.',
      en: 'Catalogues concrete precedent in rich detail to recognise what is steady, reliable, and familiar.',
    },
  },
};

export const LETTER_INFO: Record<
  DichotomyLetter,
  { name: { id: string; en: string }; desc: { id: string; en: string } }
> = {
  E: {
    name: { id: 'Ekstroversi', en: 'Extraversion' },
    desc: { id: 'Energi bertambah melalui interaksi dan aktivitas bersama orang lain.', en: 'Energy from outside: people and activity.' },
  },
  I: {
    name: { id: 'Introversi', en: 'Introversion' },
    desc: { id: 'Energi pulih melalui waktu sendiri, ketenangan, dan refleksi.', en: 'Energy from within: quiet and reflection.' },
  },
  S: {
    name: { id: 'Penginderaan', en: 'Sensing' },
    desc: { id: 'Mengutamakan fakta dan hal-hal konkret.', en: 'Trusts facts and concrete detail.' },
  },
  N: {
    name: { id: 'Intuisi', en: 'Intuition' },
    desc: { id: 'Tertarik pada pola, hubungan antargagasan, dan berbagai kemungkinan.', en: 'Drawn to patterns and possibilities.' },
  },
  T: {
    name: { id: 'Berpikir', en: 'Thinking' },
    desc: { id: 'Mengutamakan logika saat mengambil keputusan.', en: 'Decides by logic.' },
  },
  F: {
    name: { id: 'Perasaan', en: 'Feeling' },
    desc: { id: 'Mempertimbangkan nilai serta dampak keputusan terhadap orang lain.', en: 'Decides by values and effect on people.' },
  },
  J: {
    name: { id: 'Terstruktur', en: 'Judging' },
    desc: { id: 'Menyukai rencana yang jelas dan keputusan yang tuntas.', en: 'Likes plans and closure.' },
  },
  P: {
    name: { id: 'Adaptif', en: 'Perceiving' },
    desc: { id: 'Menyukai keleluasaan untuk menyesuaikan diri dan menjaga berbagai pilihan tetap terbuka.', en: 'Likes flexibility and open options.' },
  },
};

export const OPPOSING_AXIS_PAIRS: readonly {
  pair: readonly [FunctionCode, FunctionCode];
  family: { id: string; en: string };
  note: { id: string; en: string };
}[] = [
  {
    pair: ['Ni', 'Se'],
    family: {
      id: 'Poros Persepsi · Gambaran Besar vs Pengalaman Langsung',
      en: 'Perception Axis · Convergence vs Live Detail',
    },
    note: {
      id: 'Ni merangkai berbagai petunjuk menjadi gambaran tentang arah jangka panjang, sedangkan Se menangkap apa yang sedang terjadi melalui pengalaman indrawi secara langsung.',
      en: 'Ni narrows patterns toward one long-range trajectory, while Se gathers immediate sensory reality and live momentum.',
    },
  },
  {
    pair: ['Ne', 'Si'],
    family: {
      id: 'Poros Persepsi · Kemungkinan vs Pengalaman',
      en: 'Perception Axis · Possibilities vs Precedent',
    },
    note: {
      id: 'Ne mengembangkan satu gagasan menjadi beragam kemungkinan, sedangkan Si memahami keadaan sekarang dengan merujuk pada ingatan dan pengalaman sebelumnya.',
      en: 'Ne branches ideas into new alternatives, while Si anchors perception to stored memory and proven precedent.',
    },
  },
  {
    pair: ['Ti', 'Fe'],
    family: {
      id: 'Poros Penilaian · Logika Internal vs Keharmonisan Sosial',
      en: 'Judgment Axis · Inner Logic vs Shared Harmony',
    },
    note: {
      id: 'Ti menguji apakah suatu gagasan konsisten secara logis, sedangkan Fe mempertimbangkan suasana sosial dan dampak keputusan terhadap orang lain.',
      en: 'Ti tests principles for internal consistency, while Fe reads the social climate and aligns choices with shared cohesion.',
    },
  },
  {
    pair: ['Te', 'Fi'],
    family: {
      id: 'Poros Penilaian · Hasil Nyata vs Nilai Pribadi',
      en: 'Judgment Axis · External Order vs Personal Values',
    },
    note: {
      id: 'Te menata pekerjaan melalui sistem dan hasil yang terukur, sedangkan Fi memastikan pilihan tetap sejalan dengan nilai dan hati nurani pribadi.',
      en: 'Te organises external systems and measurable outcomes, while Fi guards inward alignment with personal conscience.',
    },
  },
];

export const UI_COPY = {
  id: {
    brandName: 'YZ school of MBTI',
    brandSub: 'Tipe 16',
    engravedAlt: 'Ilustrasi ukiran profil Carl Jung dengan pipa',
    nav: {
      home: 'Beranda',
      test: 'Tes',
      me: 'Hasil',
      types: 'Tipe',
      matches: 'Cocok',
      learn: 'Pelajari',
      primaryAria: 'Navigasi utama',
      mobileAria: 'Navigasi seluler',
      languageAria: 'Bahasa',
    },
    sheet: {
      openInLearn: 'Buka di Pelajari',
      close: 'Tutup',
    },
    home: {
      eyebrow: 'Kajian Tipologi Kepribadian',
      title: 'Kenali kecenderungan berpikirmu lewat 16 pertanyaan',
      lead: 'Temukan tipe empat hurufmu, pahami arti tiap huruf, dan lihat susunan fungsi kognitif yang diturunkan darinya. Jika hasil dua kecenderungan berimbang, ada satu pertanyaan tambahan.',
      start: 'Mulai tes',
      resume: 'Lanjutkan tes',
      seeResult: 'Lihat hasilmu',
      browse: 'Jelajahi 16 tipe',
      benefitsAria: 'Yang kamu dapatkan',
      benefits: [
        'Tipe kepribadianmu dan seberapa kuat kecenderungannya',
        'Susunan fungsi kognitif yang dikaitkan dengan tipemu',
        'Perbandingan pola antara tipemu dan tipe lain',
      ],
    },
    about: {
      heading: 'Tentang kami',
      p1: 'YZ adalah singkatan dari Yuqa Zette. Berawal dari belajar MBTI secara mandiri dan bereksperimen dengan tipologi kepribadian, Yuqa kemudian mengembangkan kelas-kelas kecil untuk membahas penerapannya dalam kehidupan sehari-hari: memahami diri, membangun hubungan, dan mengambil keputusan.',
      p2: 'Bersama YZ School of MBTI, pelajari tipologi kepribadian dengan lebih mendalam—mulai dari memahami kecenderungan orang lain hingga mengenali pola diri sendiri.',
      igPrefix: 'Ikuti kami: ',
      igLabel: 'instagram.com/yuqazette',
      email: 'yuqazette@hotmail.com',
      copyEmail: 'Salin surel',
      emailCopied: 'Surel tersalin',
    },
    quiz: {
      up: 'Sedikit lebih ke atas',
      eq: 'Sama kuat',
      down: 'Sedikit lebih ke bawah',
      strongTop: 'Jauh lebih ke atas',
      strongBottom: 'Jauh lebih ke bawah',
      back: 'Kembali',
      home: 'Beranda',
      tiebreaker: 'Pertanyaan penentu seri',
      tiebreakerDesc: 'Hasil untuk pasangan kecenderungan ini berimbang (50:50) setelah 16 pertanyaan pertama. Pilih pernyataan yang paling menggambarkan dirimu.',
      keyboardHint: 'Gunakan tombol 1–5 untuk memilih jawaban atau Backspace untuk kembali.',
    },
    profile: {
      res: 'Tipemu',
      view: 'Profil tipe',
      letters: 'Empat hurufmu',
      funcs: 'Susunan fungsi kognitif',
      stackHint: 'Ketuk fungsi untuk ringkasan cepat',
      fnote: 'Diturunkan dari empat hurufmu menurut teori tipe. Tes ini tidak mengukurnya secara langsung.',
      roles: ['Dominan', 'Pendukung', 'Tersier', 'Inferior'],
      lean: {
        close: 'Nyaris seimbang',
        moderate: 'Kecenderungan sedang',
        strong: 'Kecenderungan kuat',
      },
      strengths: 'Kekuatan utama',
      growthEdge: 'Ruang bertumbuh',
      bestMatches: 'Kecocokan terbaikmu',
      bestMatchesHint: 'Urutan ini hanya bahan eksplorasi, bukan prediksi tentang baik-buruknya suatu hubungan.',
      checkCompatibility: 'Cek kecocokan',
      readFullProfile: 'Baca profil lengkap tipemu',
      famous: 'Tokoh yang sering dikaitkan',
      pnote: 'Dugaan komunitas berdasarkan informasi yang tersedia untuk publik, bukan hasil tes yang terverifikasi. Banyak pengelompokan masih diperdebatkan; anggap nama-nama ini sebagai contoh, bukan fakta.',
      near: 'Hasil pada salah satu sumbu cukup berimbang. Kamu juga bisa melihat tipe terdekat sebagai pembanding:',
      shareCard: 'Bagikan kartu',
      cardShared: 'Kartu siap dibagikan',
      copyLink: 'Salin tautan',
      linkCopied: 'Tautan tersalin',
      cardDownloaded: 'Kartu tipemu diunduh',
      retake: 'Ulangi tes',
      retakeConfirm: 'Ketuk lagi untuk menghapus hasilmu',
      disclaimer: 'Tes singkat 16 pertanyaan untuk membantu refleksi diri. Ini bukan alat asesmen psikologis resmi maupun klinis.',
      backResult: 'Kembali ke hasilmu',
      learnMore: 'Pelajari lebih lanjut',
      dominantVsInferior: 'Sumbu Dominan ↔ Inferior',
      auxiliaryVsTertiary: 'Sumbu Pendukung ↔ Tersier',
      tabsAria: 'Bagian profil tipe',
      tabOverview: 'Ringkasan',
      tabFunctions: 'Fungsi',
      tabCompat: 'Kecocokan',
      populationLabel: 'dari populasi',
      dominantLabel: 'Dominan',
    },
    browse: {
      title: '16 tipe menurut temperamen',
      subtitle: 'Jelajahi 16 tipe berdasarkan kelompok temperamennya. Kamu juga bisa mencari berdasarkan kode tipe, gambaran karakter, tokoh, atau fungsi kognitif.',
      all: 'Semua',
      filterGroupAria: 'Pilih kelompok temperamen',
      searchPlaceholder: 'Cari kode (INTJ), arketipe, tokoh, atau fungsi (Ni)...',
      clearSearch: 'Hapus pencarian',
      searchResultsLabel: 'Hasil pencarian',
      coreDrive: 'Motivasi utama',
      oftenStrongAt: 'Kekuatan yang sering terlihat',
      youBadge: 'Hasilmu',
      noMatches: 'Tidak ada tipe yang cocok dengan pencarianmu.',
      resetFilters: 'Hapus semua filter',
    },
    functions: {
      title: 'Pelajari',
      subtitle: 'Delapan fungsi kognitif dalam teori Jung menjelaskan dua proses: cara kita menangkap dan memahami informasi (persepsi), serta cara kita menilai dan mengambil keputusan.',
      parentPerceiving: 'Persepsi',
      parentJudging: 'Penilaian',
      introvertedTag: 'Introvert',
      extravertedTag: 'Ekstrovert',
      asksLabel: 'Pertanyaan inti',
      looksLikeLabel: 'Contoh dalam keseharian',
      keyDifferenceLabel: 'Perbedaan utama',
      domIn: 'Dominan pada',
      auxIn: 'Pendukung pada',
      opposingStackHeading: 'Bagaimana fungsi-fungsi dalam susunanmu saling berpasangan',
      opposingStackIntro: 'Dalam teori tipe, empat posisi fungsi membentuk dua pasang poros yang mempertemukan orientasi introvert dan ekstrovert.',
      stackRolesHeading: 'Peran empat posisi fungsi dalam kehidupan sehari-hari',
      stackRolesSubtitle: 'Teori tipe mengurutkan empat fungsi berdasarkan seberapa alami dan konsisten fungsi tersebut bekerja dari pagi hingga malam.',
    },
    compatibility: {
      title: 'Menjelajahi Kecocokan Tipe',
      subtitle: 'Indeks ini membandingkan pola antartipe berdasarkan teori kepribadian. Gunakan sebagai bahan eksplorasi, bukan ukuran ilmiah kecocokan atau ramalan keberhasilan hubungan.',
      modeAria: 'Pilihan tampilan perbandingan',
      modeStudio: 'Studio Perbandingan',
      modeMatrix: 'Matriks 16×16',
      primaryType: 'Tipe pertama',
      compareHeading: 'Pilih tipe pembanding',
      partnerType: 'Tipe kedua',
      useMyResult: 'Pakai hasil tesku',
      swap: 'Tukar',
      sameType: 'Tipe sama',
      openProfile: 'Buka profil',
      filterAll: 'Semua',
      filterTop: 'Sangat tinggi & Tinggi (85+)',
      filterMid: 'Menengah (75–84)',
      filterDev: 'Perlu penyesuaian lebih besar (<75)',
      sortHigh: 'Urutkan dari skor tertinggi',
      sortLow: 'Urutkan dari skor terendah',
      sortGroup: 'Urutkan berdasarkan kode tipe',
      sharedLetters: 'Huruf yang sama',
      sharedFuncs: 'Fungsi kognitif yang sama',
      mirrorBridges: 'Pasangan fungsi cermin',
      mirrorFuncsLabel: 'Fungsi cermin',
      sharedLettersHint: 'Membentuk gaya komunikasi awal dan ritme keseharian.',
      sharedFuncsHint: 'Memberi keakraban cepat—meski posisi yang sama dapat berbagi titik buta serupa.',
      mirrorFuncsHint: 'Menyeimbangkan orientasi ke dalam dan ke luar pada ranah fungsi yang sepadan.',
      noneLabel: 'Tidak ada',
      sameSlotNote: 'posisi sama',
      alignedSlotNote: 'posisi sejajar',
      shiftedSlotNote: 'posisi bergeser',
      pairDynamicHeading: 'Mengapa pasangan ini bernilai',
      whyScoresHeading: 'Alasan di balik persentase & tiga metrik ini',
      whyScoresSubtitle: 'Penjelasan ringkas tentang mengapa poros cermin bernilai lebih tinggi daripada fungsi yang sama di posisi yang sama.',
      whyScoresToggleHint: 'Lihat cara kerja huruf yang sama, fungsi yang sama, dan poros cermin',
      axisNotes: 'Dinamika sumbu dan susunan fungsi',
      same: 'Selaras',
      different: 'Berada di kutub berlawanan',
      spectrumTitle: 'Urutan Skor Perbandingan',
      spectrumHint: 'Pilih salah satu baris untuk membandingkan kedua tipe, atau buka profil lengkapnya.',
      matrixHint: 'Pilih sel pada matriks 16×16 untuk melihat perbandingan kedua tipe di Studio Perbandingan.',
      mirrorPairsHeading: '8 Pasangan Emas · Cermin (94%)',
      mirrorPairsSubtitle: 'Delapan pasangan cermin tempat keempat posisi fungsi kognitif saling menyeimbangkan secara sejajar.',
      goldenBadge: 'Pasangan emas',
      dimensionsHeading: 'Dimensi dan Kerangka Penilaian',
      levelsHeading: 'Kategori Skor',
      principlesHeading: 'Prinsip Penilaian',
      modelDetailsToggle: 'Metodologi dan Prinsip Penilaian',
      noMatches: 'Tidak ada tipe dalam rentang skor ini.',
      reasonSharedDom: 'Memiliki fungsi dominan yang sama',
      reasonMirror: 'Pasangan cermin pada keempat kelompok fungsi',
      relationMirror: 'Cermin',
      relationShared: 'Sama',
      relationDifferent: 'Berbeda',
      tableRole: 'Posisi',
      tableRelation: 'Hubungan',
    },
  },
  en: {
    brandName: 'YZ school of MBTI',
    brandSub: '16 Types',
    engravedAlt: 'Engraved illustration of Carl Jung in profile with a pipe',
    nav: {
      home: 'Home',
      test: 'Test',
      me: 'Me',
      types: 'Types',
      matches: 'Matches',
      learn: 'Learn',
      primaryAria: 'Primary',
      mobileAria: 'Mobile navigation',
      languageAria: 'Language',
    },
    sheet: {
      openInLearn: 'Open in Learn',
      close: 'Close',
    },
    home: {
      eyebrow: 'Personality Typology Monograph',
      title: 'See your thinking pattern in 16 questions',
      lead: 'A four-letter type, a breakdown of each letter and your cognitive function stack. One extra question only if something ties.',
      start: 'Start the test',
      resume: 'Resume test',
      seeResult: 'See your result',
      browse: 'Explore the 16 types',
      benefitsAria: 'What you get',
      benefits: [
        'Your type and how strongly you lean',
        'Your cognitive function stack',
        'How you match with others',
      ],
    },
    about: {
      heading: 'About us',
      p1: 'YZ refers to Yuqa Zette, a self-taught experimentalist of MBTI typology who turned to teaching small courses with established methods, connecting them to day-to-day concerns of self, human connections, and decision making.',
      p2: 'With YZ School of MBTI and team, explore MBTI optimization, from typing others to diving deep into self-enlightenment.',
      igPrefix: 'Join the cult here: ',
      igLabel: 'instagram.com/yuqazette',
      email: 'yuqazette@hotmail.com',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied',
    },
    quiz: {
      up: 'Slightly top',
      eq: 'Both equally',
      down: 'Slightly bottom',
      strongTop: 'Strongly top',
      strongBottom: 'Strongly bottom',
      back: 'Back',
      home: 'Home',
      tiebreaker: 'Tiebreaker question',
      tiebreakerDesc: 'This letter pair tied at 50 / 50 across the initial 16 questions. Pick whichever feels more natural.',
      keyboardHint: 'Keyboard shortcuts: keys 1–5 to choose, Backspace to step back.',
    },
    profile: {
      res: 'Your type',
      view: 'Type profile',
      letters: 'Your four letters',
      funcs: 'Cognitive function stack',
      stackHint: 'Tap a function for a quick definition',
      fnote: 'Derived from your four letters using type theory. The test does not measure it directly.',
      roles: ['Dominant', 'Auxiliary', 'Tertiary', 'Inferior'],
      lean: {
        close: 'Close call',
        moderate: 'Moderate lean',
        strong: 'Strong lean',
      },
      strengths: 'Strengths',
      growthEdge: 'Growth edge',
      bestMatches: 'Your best matches',
      bestMatchesHint: 'These rankings are exploratory, not predictions of relationship quality.',
      checkCompatibility: 'Check compatibility',
      readFullProfile: 'Read your full type profile',
      famous: 'People often linked to this type',
      pnote: 'Speculative community attributions from public records, not verified test results. Many are disputed; treat them as illustrations, not facts.',
      near: 'Close call on an axis. Also explore the neighbouring type:',
      shareCard: 'Share card',
      cardShared: 'Card ready',
      copyLink: 'Copy link',
      linkCopied: 'Link copied',
      cardDownloaded: 'Type card downloaded',
      retake: 'Retake',
      retakeConfirm: 'Tap again to erase your result',
      disclaimer: 'A 16-question indicator for self-reflection, not an official or clinical assessment.',
      backResult: 'Back to my result',
      learnMore: 'Learn more',
      dominantVsInferior: 'Dominant ↔ Inferior Axis',
      auxiliaryVsTertiary: 'Auxiliary ↔ Tertiary Axis',
      tabsAria: 'Type profile sections',
      tabOverview: 'Overview',
      tabFunctions: 'Functions',
      tabCompat: 'Compatibility',
      populationLabel: 'of population',
      dominantLabel: 'Dominant',
    },
    browse: {
      title: '16 types by temperament',
      subtitle: 'Explore personality types by temperament group, or search by code, archetype, figure, or cognitive function.',
      all: 'All',
      filterGroupAria: 'Temperament group filter',
      searchPlaceholder: 'Search code (INTJ), archetype, figure, or function (Ni)...',
      clearSearch: 'Clear search',
      searchResultsLabel: 'Search results',
      coreDrive: 'Core drive',
      oftenStrongAt: 'Often strong at',
      youBadge: 'You',
      noMatches: 'No types match your current search and filters.',
      resetFilters: 'Reset filters',
    },
    functions: {
      title: 'Learn',
      subtitle: 'The eight Jungian cognitive functions: how a type takes in information (perceiving) and weighs decisions (judging).',
      parentPerceiving: 'Perceiving',
      parentJudging: 'Judging',
      introvertedTag: 'Introverted',
      extravertedTag: 'Extraverted',
      asksLabel: 'Asks',
      looksLikeLabel: 'Looks like',
      keyDifferenceLabel: 'Key difference',
      domIn: 'Dominant in',
      auxIn: 'Auxiliary in',
      opposingStackHeading: 'How functions oppose each other in your stack',
      opposingStackIntro: 'In type theory, the four stack positions form two paired axes balancing introverted and extraverted attitudes.',
      stackRolesHeading: 'How the four stack positions work in day-to-day life',
      stackRolesSubtitle: 'Type theory arranges four functions by how naturally and consistently you reach for them from morning to night.',
    },
    compatibility: {
      title: 'Compatibility Explorer',
      subtitle: 'An exploratory type-theory index for comparing patterns between types. It is not a validated measure of compatibility or a predictor of relationship success.',
      modeAria: 'Compatibility view mode',
      modeStudio: 'Pair Studio',
      modeMatrix: '16×16 Matrix',
      primaryType: 'Primary Type',
      compareHeading: 'Compare with another type',
      partnerType: 'Compare with',
      useMyResult: 'Use my result',
      swap: 'Swap',
      sameType: 'Same type',
      openProfile: 'Open profile',
      filterAll: 'All',
      filterTop: 'Exceptional & High (85+)',
      filterMid: 'Strong & Moderate (75–84)',
      filterDev: 'Developmental & Challenging (<75)',
      sortHigh: 'Highest first',
      sortLow: 'Lowest first',
      sortGroup: 'A–Z code',
      sharedLetters: 'Shared letters',
      sharedFuncs: 'Shared functions',
      mirrorBridges: 'Complementary pairs',
      mirrorFuncsLabel: 'Mirror functions',
      sharedLettersHint: 'Shapes baseline communication style and everyday pace.',
      sharedFuncsHint: 'Brings quick familiarity—though same-position matches can share the same blind spots.',
      mirrorFuncsHint: 'Pairs inward depth with outward action across matching cognitive domains.',
      noneLabel: 'None',
      sameSlotNote: 'same position',
      alignedSlotNote: 'aligned positions',
      shiftedSlotNote: 'shifted positions',
      pairDynamicHeading: 'Why this pair scores',
      whyScoresHeading: 'Why these percentages & metrics work this way',
      whyScoresSubtitle: 'How similarity, same-position overlap, and mirror axes shape the scores.',
      whyScoresToggleHint: 'See how shared letters, shared functions, and mirror axes shape scores',
      axisNotes: 'Pair dichotomy & cognitive stack dynamic',
      same: 'Aligned',
      different: 'Opposite poles',
      spectrumTitle: 'Compatibility Rankings',
      spectrumHint: 'Tap any row to load that pair above, or open its full profile.',
      matrixHint: 'Tap any cell in the 16×16 chart to inspect that pair in Pair Studio.',
      mirrorPairsHeading: '8 Golden Mirror Pairs (94%)',
      mirrorPairsSubtitle: 'The eight complementary pairs where all four cognitive positions mirror each other side by side.',
      goldenBadge: 'Golden pair',
      dimensionsHeading: 'Dimensions & Scoring Model',
      levelsHeading: 'Compatibility Levels',
      principlesHeading: 'Design Principles',
      modelDetailsToggle: 'Model Methodology & Principles',
      noMatches: 'No types in this filter range.',
      reasonSharedDom: 'Shares the same dominant function',
      reasonMirror: 'Mirror pair across all four function families',
      relationMirror: 'Mirror',
      relationShared: 'Shared',
      relationDifferent: 'Contrast',
      tableRole: 'Position',
      tableRelation: 'Relation',
    },
  },
} as const;

