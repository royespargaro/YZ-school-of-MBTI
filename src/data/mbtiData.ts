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
      id: 'Suka mikir panjang, ngulik cara kerja sistem, dan nyari akar masalah dari suatu ide. Mereka menghargai logika yang jelas, pendalaman ilmu, dan solusi yang beneran masuk akal.',
    },
    drive: {
      en: 'Competence, mastery, and coherent models',
      id: 'Penguasaan ilmu, kompeten, dan paham utuh',
    },
    strong: {
      en: 'Long-range strategy, systems design, and analytical problem solving',
      id: 'Rencana jangka panjang, bikin sistem, dan analisis masalah',
    },
  },
  NF: {
    name: { en: 'Idealists', id: 'Idealis' },
    letters: { en: 'N + F', id: 'N + F' },
    desc: {
      en: 'Meaning-seekers focused on human potential, personal authenticity, and how values shape lives and culture. They look beneath the surface to connect insight with empathy and purpose.',
      id: 'Suka nyari makna di balik pengalaman, peduli sama potensi orang, dan peka soal nilai hidup. Mereka nggak cuma lihat permukaannya aja, tapi nyambungin intuisi dengan empati dan tujuan hidup.',
    },
    drive: {
      en: 'Purpose, authenticity, and human growth',
      id: 'Tujuan hidup, jadi diri sendiri, dan berkembang bareng',
    },
    strong: {
      en: 'Reading unspoken dynamics, inspiring people, and aligning action with values',
      id: 'Baca suasana yang nggak terucap, nyemangatin orang, dan selarasin tindakan sama nilai',
    },
  },
  SJ: {
    name: { en: 'Guardians', id: 'Penjaga' },
    letters: { en: 'S + J', id: 'S + J' },
    desc: {
      en: 'Steady stewards who value reliability, tested precedent, and clear structures that keep communities safe and functional. They take ownership seriously and build trust through consistent follow-through.',
      id: 'Tipe yang bisa diandalin, suka cara yang udah terbukti jalan, dan nyaman sama aturan yang jelas. Mereka serius soal tanggung jawab dan bikin orang percaya lewat tindakan nyata yang konsisten.',
    },
    drive: {
      en: 'Responsibility, continuity, and dependable order',
      id: 'Tanggung jawab, kestabilan, dan keteraturan yang jelas',
    },
    strong: {
      en: 'Execution, operational discipline, and safeguarding shared commitments',
      id: 'Eksekusi rapi, disiplin kerja, dan nepatin komitmen bareng',
    },
  },
  SP: {
    name: { en: 'Artisans', id: 'Perajin' },
    letters: { en: 'S + P', id: 'S + P' },
    desc: {
      en: 'Practical improvisers attuned to the immediate environment, hands-on craft, and responding decisively in real time. They learn through direct action and bring tactile realism and momentum to the moment.',
      id: 'Cepat tanggap baca situasi, suka hal praktis yang langsung dikerjain, dan jago ambil keputusan di tempat. Mereka belajar lewat nyoba langsung dan luwes banget ngadepin perubahan.',
    },
    drive: {
      en: 'Freedom, craft, and vivid direct experience',
      id: 'Kebebasan, keterampilan, dan pengalaman langsung',
    },
    strong: {
      en: 'Real-time adaptability, tactical execution, and tangible craft',
      id: 'Cepat adaptasi, gercep di lapangan, dan bikin karya nyata',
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
      id: 'Cara pikir kalian beneran saling melengkapi.',
      en: 'Strong complementary cognitive architecture.',
    },
  },
  {
    min: 85,
    max: 89,
    label: { id: 'Tinggi', en: 'High' },
    description: {
      id: 'Banyak cocoknya, bedanya juga gampang dijalanin bareng.',
      en: 'Strong alignment with manageable differences.',
    },
  },
  {
    min: 80,
    max: 84,
    label: { id: 'Kuat', en: 'Strong' },
    description: {
      id: 'Pas banget—ada persamaan sekaligus sisi yang saling nutupin.',
      en: 'Good balance of shared and complementary functions.',
    },
  },
  {
    min: 75,
    max: 79,
    label: { id: 'Lumayan', en: 'Moderate' },
    description: {
      id: 'Cara mikirnya terasa akrab, walau beberapa kekuatannya mirip banget.',
      en: 'Familiar cognitive dynamics with potentially redundant strengths.',
    },
  },
  {
    min: 65,
    max: 74,
    label: { id: 'Perlu adaptasi', en: 'Developmental' },
    description: {
      id: 'Butuh lebih banyak ngobrol, saling ngerti, dan penyesuaian.',
      en: 'Requires greater mutual understanding and adjustment.',
    },
  },
  {
    min: 0,
    max: 64,
    label: { id: 'Menantang', en: 'Challenging' },
    description: {
      id: 'Beda cara pikirnya cukup jauh, jadi rawan salah paham kalau nggak hati-hati.',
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
    name: { id: 'Kemiripan Cara Pikir', en: 'Cognitive Similarity' },
    description: {
      id: 'Ngukur seberapa banyak kesamaan fungsi kognitif, sudut pandang, dan prioritas kalian.',
      en: 'Measures shared cognitive functions, orientations, and psychological priorities.',
    },
    interpretation: {
      id: 'Makin banyak kesamaan, biasanya makin gampang nyambung dan saling ngerti.',
      en: 'Higher similarity indicates greater familiarity and potential mutual understanding.',
    },
  },
  {
    key: 'complementarity',
    weight: '50%',
    name: { id: 'Saling Melengkapi', en: 'Cognitive Complementarity' },
    description: {
      id: 'Ngukur seberapa bagus perbedaan fungsi kalian bisa saling nutupin dan menyeimbangkan.',
      en: 'Measures how opposing function orientations and different cognitive strengths balance one another.',
    },
    interpretation: {
      id: 'Makin saling melengkapi, makin besar peluang kalian belajar dan tumbuh bareng.',
      en: 'Higher complementarity indicates greater potential for mutual development and psychological balance.',
    },
  },
  {
    key: 'friction',
    weight: '25%',
    name: { id: 'Potensi Gesekan', en: 'Cognitive Friction' },
    description: {
      id: 'Ngukur potensi beda paham yang muncul dari urutan fungsi, prioritas, dan titik lemah masing-masing.',
      en: 'Measures potential tension arising from differences in cognitive hierarchy, priorities, and inferior-function vulnerabilities.',
    },
    interpretation: {
      id: 'Makin tinggi potensi gesekan, makin perlu usaha ekstra buat saling dengerin.',
      en: 'Higher friction indicates greater potential for misunderstanding and adjustment.',
    },
  },
] as const;

export const SCORING_MODEL = {
  version: '2.0',
  modelName: 'YZ School MBTI Cognitive Compatibility',
  formula: 'Overall = 60 + (0.16 * Similarity) + (0.34 * Complementarity) - (0.18 * Friction)',
  note: {
    id: 'Skor di tabel ini cuma perkiraan buat seru-seruan eksplorasi, bukan ukuran ilmiah. Bobot dan rumus di bawah nunjukin arah perhitungan yang lagi disusun, jadi belum semua angka dihitung langsung dari rumus itu.',
    en: 'The compatibility matrix contains provisional heuristic scores. The dimension weights and formula define the intended future scoring architecture; individual dimension values must be calibrated before claiming that every matrix score is calculated by the formula.',
  },
} as const;

export const DESIGN_PRINCIPLES: readonly { id: string; en: string }[] = [
  {
    id: 'Banyak kesamaan bikin dua orang lebih cepet merasa nyambung.',
    en: 'Similarity creates recognition and mutual understanding.',
  },
  {
    id: 'Beda yang saling melengkapi bikin kalian bisa saling belajar.',
    en: 'Complementarity creates balance and mutual development.',
  },
  {
    id: 'Perbedaan juga butuh usaha lebih buat saling ngerti.',
    en: 'Friction determines the effort required to maintain understanding.',
  },
  {
    id: 'Susunan fungsi yang sama memang terasa akrab, tapi kelemahannya juga sering sama.',
    en: 'Identical cognitive stacks can provide familiarity but may share blind spots.',
  },
  {
    id: 'Pasangan cermin punya kekuatan yang saling menyeimbangkan di keempat sisi fungsi.',
    en: 'Mirror types offer complementary orientations across all four cognitive-function families.',
  },
  {
    id: 'Fungsi utama yang sama udah jadi modal bagus, meski fungsi lainnya beda.',
    en: 'Shared dominant functions can provide a strong foundation even when the remaining functions differ.',
  },
  {
    id: 'Nggak ada pasangan tipe yang otomatis jamin hubungan pasti berhasil.',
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
    everydayTag: { id: 'Mode autopilot', en: 'Default autopilot' },
    everyday: {
      id: 'Cara pikir utama yang langsung nyala tanpa mikir keras pas kamu baca situasi, cari solusi, dan ambil keputusan sehari-hari.',
      en: 'Your most effortless lens on the world—what you rely on automatically when reading situations, solving problems, and making daily choices.',
    },
    balanceNote: {
      id: 'Kerasa paling natural, tapi kadang kelewatan kalau nggak direm.',
      en: 'Feels second nature, though it can overreach when left unchecked.',
    },
  },
  {
    position: '02',
    role: { id: 'Pendukung', en: 'Auxiliary' },
    everydayTag: { id: 'Partner penyeimbang', en: 'Trusted co-pilot' },
    everyday: {
      id: 'Bantu nyeimbangin fungsi utama—mengubah pikiran di kepala jadi tindakan nyata, atau sebaliknya—biar keputusanmu tetap masuk akal di sekitar orang lain.',
      en: 'Balances your dominant focus by turning inward insight into outward action (or vice versa), keeping choices grounded around other people.',
    },
    balanceNote: {
      id: 'Biasanya makin matang seiring banyaknya pengalaman hidup.',
      en: 'Steady support that grows clearer through real-world experience.',
    },
  },
  {
    position: '03',
    role: { id: 'Tersier', en: 'Tertiary' },
    everydayTag: { id: 'Sisi santai & iseng', en: 'Playful relief' },
    everyday: {
      id: 'Sering muncul pas lagi santai, jalanin hobi, atau coba-coba hal baru tanpa beban. Asyik banget buat selingan, walau kurang stabil kalau lagi banyak tekanan.',
      en: 'Shows up in curiosity, hobbies, creative relief, and low-stakes experimentation—refreshing when relaxed, though uneven under heavy pressure.',
    },
    balanceNote: {
      id: 'Lebih enak dipakai buat variasi daripada dipaksa kerja berat terus.',
      en: 'Works better for creative variety than sustained heavy lifting.',
    },
  },
  {
    position: '04',
    role: { id: 'Inferior', en: 'Inferior' },
    everydayTag: { id: 'Titik rawan pas stres', en: 'Blind spot & stress trigger' },
    everyday: {
      id: 'Butuh tenaga ekstra buat dijalanin, sering muncul agak canggung pas capek atau stres—tapi di sinilah ruang bertumbuh buat jangka panjang.',
      en: 'Takes conscious effort in everyday routines, often surfaces awkwardly during fatigue or stress, yet holds quiet potential for long-term balance.',
    },
    balanceNote: {
      id: 'Berkembang pelan-pelan lewat sabar dan istirahat, nggak usah dipaksa.',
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
      id: 'Kenapa tiga angka ini penting dibaca bareng',
      en: 'Why these three metrics matter together',
    },
    body: {
      id: 'Huruf yang sama ngebentuk cara ngobrol awal dan ritme harian (S/N soal nangkap ide, T/F soal ambil keputusan). Fungsi yang sama bikin cepat nyambung, sedangkan fungsi cermin nunjukin seberapa jago kekuatan satu sama lain saling nutupin.',
      en: 'Shared letters shape everyday pace and early communication ease (such as S/N perception or T/F judgment). Shared functions create instant mental recognition, while mirror functions show how well one person’s natural strengths balance the other’s less used orientations.',
    },
  },
  {
    id: 'mirror-axis',
    tag: { id: '02 · Poros cermin (94%)', en: '02 · Mirror axis (94%)' },
    title: {
      id: 'Kenapa pasangan cermin skornya paling tinggi',
      en: 'Why mirror axes work so well',
    },
    body: {
      id: 'Pas dua fungsi satu keluarga tapi beda arah ketemu di posisi sejajar (Ni↔Ne, Te↔Ti, Fi↔Fe, Si↔Se)—misalnya ENTJ × INTP atau ENFP × INFJ—yang satu ngolah ke dalam, yang satu gerak ke luar. Fokusnya tetap searah, tapi celahnya saling ketutup.',
      en: 'When opposite attitudes of the same family meet at aligned slots (Ni↔Ne, Te↔Ti, Fi↔Fe, Si↔Se)—as in ENTJ × INTP or ENFP × INFJ—one partner refines inward while the other explores or acts outward. Both operate on comparable priority levels without duplicating the same blind spots.',
    },
  },
  {
    id: 'same-position-trap',
    tag: { id: '03 · Posisi sama (76%)', en: '03 · Same-position overlap (76%)' },
    title: {
      id: 'Kenapa tipe yang sama persis nggak otomatis 100%',
      en: 'Why shared functions in the same position have a catch',
    },
    body: {
      id: 'Tipe yang sama persis (76%) punya urutan fungsi 4/4 identik. Awalnya emang langsung klik, tapi kebiasaan dan titik rawan stres Inferior-nya juga persis sama—jadi pas lagi ada masalah, nggak ada yang otomatis jadi penyeimbang.',
      en: 'Identical types (76%) share all four functions in the exact same slots. Communication feels immediately familiar, yet both partners rely on the same habits and share the exact same stressed Inferior blind spot—leaving little natural counterweight when pressure rises.',
    },
  },
  {
    id: 'percentage-bands',
    tag: { id: '04 · Cara baca angka (64%–94%)', en: '04 · Behind the percentages' },
    title: {
      id: 'Arti di balik rentang skornya',
      en: 'How the score bands are formed',
    },
    body: {
      id: 'Di kerangka eksplorasi YZ, sifat saling melengkapi bobotnya paling besar (50%) dibanding kemiripan (25%) dan gesekan (25%). Skor 90–94% artinya keempat porosnya bercermin sejajar; 80–89% cukup seimbang meski posisinya geser; 64–74% berarti bedanya cukup kontras dan butuh lebih banyak sabar—bukan penentu hubungan bakal berhasil atau nggak.',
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
    firstPole: { id: 'Ngobrol sama orang bikin energiku nambah', en: 'Talking with people recharges me' },
    secondPole: { id: 'Waktu sendiri bikin energiku balik lagi', en: 'Time alone recharges me' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku belajar dari contoh nyata', en: 'I learn from real examples' },
    secondPole: { id: 'Aku lebih cepet nangkap gambaran besarnya dulu', en: 'I learn from the big concept' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Aku ambil keputusan pakai logika', en: 'I decide by logic' },
    secondPole: { id: 'Aku ambil keputusan pakai nilai dan perasaan orang lain', en: 'I decide by values and feelings' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Liburan selalu aku rencanain dari jauh hari', en: 'I plan trips ahead' },
    secondPole: { id: 'Liburan lebih seru kalau spontan, ngalir aja', en: 'I improvise trips' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku sering baru dapet ide pas lagi ngobrol', en: 'I think by talking' },
    secondPole: { id: 'Aku mikir matang dulu baru ngomong', en: 'I think before I talk' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku duluan ngeh sama detail kecil', en: 'I notice details first' },
    secondPole: { id: 'Aku duluan ngeh sama polanya', en: 'I notice patterns first' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Kalau teman salah, aku bilang terus terang', en: 'When a friend is wrong, I say so directly' },
    secondPole: { id: 'Kalau teman salah, aku jaga perasaannya dulu', en: 'When a friend is wrong, I protect their feelings' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Tugas biasanya udah kelar jauh sebelum deadline', en: 'I finish well before deadlines' },
    secondPole: { id: 'Aku baru ngebut pas udah mepet deadline', en: 'I sprint near deadlines' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku biasanya yang mulai duluan buat ngobrol', en: 'I usually start conversations' },
    secondPole: { id: 'Aku biasanya nunggu diajak ngobrol duluan', en: 'I usually wait to be approached' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku lebih percaya cara yang udah terbukti', en: 'I trust proven methods' },
    secondPole: { id: 'Aku suka nyobain cara baru', en: "I'm drawn to new methods" },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Adil itu aturannya sama buat semua', en: 'Fair means the same rules for all' },
    secondPole: { id: 'Adil itu lihat situasi masing-masing', en: 'Fair means weighing each situation' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku suka kalau keputusan langsung beres dan pasti', en: 'I like decisions settled' },
    secondPole: { id: 'Aku suka biarin pilihan tetap terbuka dulu', en: 'I like keeping options open' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku seneng punya banyak kenalan', en: 'I like knowing many people' },
    secondPole: { id: 'Aku lebih suka dikit teman tapi beneran deket', en: 'I like a few close friends' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku fokus sama apa yang ada sekarang', en: 'I focus on what is' },
    secondPole: { id: 'Aku fokus sama kemungkinan ke depannya', en: 'I focus on what could be' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Kalau lagi beda pendapat, aku cari mana yang bener', en: "In conflict, I look for what's correct" },
    secondPole: { id: 'Kalau lagi beda pendapat, aku jaga biar tetap adem', en: 'In conflict, I look for harmony' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku nyaman kalau ada jadwal jelas', en: "I'm comfortable with a schedule" },
    secondPole: { id: 'Aku nyaman ngalir ikutin keadaan aja', en: "I'm comfortable going with the flow" },
  },
  // Tiebreaker questions (index >= 16)
  {
    pairFirst: 'E',
    firstPole: { id: 'Acara yang ramai bikin aku semangat', en: 'Busy events energize me' },
    secondPole: { id: 'Aku lebih nyaman di tempat yang tenang', en: "I'm more at ease in quiet places" },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Dapet kabar baru, pengennya langsung cerita', en: 'I share news right away' },
    secondPole: { id: 'Dapet kabar baru, aku simpen dulu buat sendiri', en: 'I keep news to myself for a while' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku lebih suka ngerjain bareng orang lain', en: 'I like working alongside others' },
    secondPole: { id: 'Aku lebih suka ngerjain sendiri', en: 'I like working on my own' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku suka arahan yang jelas dan detail', en: 'I like clear, detailed instructions' },
    secondPole: { id: 'Aku suka dikasih tujuan besarnya, caranya bebas aku atur', en: 'I like the big picture and finding my own way' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Kalau cerita, aku urutin sesuai fakta dan kejadiannya', en: 'I describe things step by step with facts' },
    secondPole: { id: 'Kalau cerita, aku sering pakai perumpamaan atau analogi', en: 'I often describe things with metaphors' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku peduli apakah hal itu beneran kepakai secara praktis', en: 'I care about practical use' },
    secondPole: { id: 'Aku lebih penasaran sama makna di baliknya', en: 'I care about the meaning behind it' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Pas ngasih masukan, aku langsung sebut apa yang perlu dibenerin', en: 'My feedback focuses on what to fix' },
    secondPole: { id: 'Pas ngasih masukan, aku mulai dari yang udah bagus dulu', en: 'My feedback starts with appreciation' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Argumen yang kuat paling gampang bikin aku yakin', en: 'A strong argument convinces me most' },
    secondPole: { id: 'Dampaknya ke orang lain paling bikin aku yakin', en: 'The effect on people convinces me most' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Teman curhat, aku langsung bantu cari solusinya', en: 'When a friend vents, I look for solutions' },
    secondPole: { id: 'Teman curhat, aku fokus dengerin perasaannya dulu', en: 'When a friend vents, I stay with their feelings' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku biasa bikin to-do list', en: 'I make to-do lists' },
    secondPole: { id: 'Aku kerjain apa yang lagi kerasa pas saat itu', en: 'I do what feels right at the moment' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Rencana berubah mendadak bikin aku kesel', en: 'Sudden plan changes bother me' },
    secondPole: { id: 'Rencana berubah mendadak malah kerasa seru', en: 'Sudden plan changes feel fun' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku beresin satu hal dulu baru mulai yang lain', en: 'I finish one thing before starting another' },
    secondPole: { id: 'Aku sering ngerjain beberapa hal sekaligus', en: 'I run several things at once' },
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
      id: 'Suka bikin rencana jangka panjang dan nyari cara biar sistem kerja lebih oke.',
      en: 'Builds long-range plans and likes improving systems.',
    },
    strengths: {
      id: 'Mikir mandiri, cepat ngeh kalau ada celah di suatu rencana, dan tahan banting ngejar visi.',
      en: 'Independent in thought, quick to spot structural flaws, and persistent in executing a long-term vision.',
    },
    growthEdge: {
      id: 'Lebih sabar sama urusan kecil sehari-hari dan jangan lupa ngasih ruang buat perasaan orang lain.',
      en: 'Practicing patience with day-to-day practical details and leaving room for others’ emotional perspectives.',
    },
    famous: ['Isaac Newton', 'Nikola Tesla', 'Friedrich Nietzsche', 'Hannibal Barca', 'Christopher Nolan'],
  },
  INTP: {
    code: 'INTP',
    temperament: 'NT',
    title: { id: 'Analis Konseptual', en: 'Conceptual Analyst' },
    summary: {
      id: 'Seneng bongkar suatu konsep sampai logikanya beneran jelas.',
      en: 'Enjoys taking concepts apart until the logic is clear.',
    },
    strengths: {
      id: 'Objektif, jago nemuin bagian yang nggak nyambung, dan enak diajak nyusun kerangka berpikir yang rapi.',
      en: 'Objective, skilled at spotting hidden contradictions, and adept at building clean theoretical frameworks.',
    },
    growthEdge: {
      id: 'Eksekusi ide biar nggak cuma di kepala, dan beresin tugas rutin sebelum pindah ke ide lain.',
      en: 'Translating well-formed ideas into concrete follow-through and closing routine tasks before moving on.',
    },
    famous: ['Albert Einstein', 'Charles Darwin', 'Socrates', 'René Descartes', 'Bill Gates'],
  },
  ENTJ: {
    code: 'ENTJ',
    temperament: 'NT',
    title: { id: 'Direktur Sistem', en: 'System Director' },
    summary: {
      id: 'Gercep ngatur orang dan sumber daya biar target cepat tercapai.',
      en: 'Quick to organise people and resources toward a goal.',
    },
    strengths: {
      id: 'Tegas, fokus ke hasil, dan jago ngubah masalah ribet jadi langkah kerja yang jelas.',
      en: 'Decisive, outcome-oriented, and adept at turning complex problems into clear action plans.',
    },
    growthEdge: {
      id: 'Rem sebentar buat dengerin kekhawatiran tim sebelum ngunci keputusan.',
      en: 'Slowing down to hear personal concerns and nuance before locking in a direction.',
    },
    famous: ['Julius Caesar', 'Napoleon Bonaparte', 'Margaret Thatcher', 'Steve Jobs'],
  },
  ENTP: {
    code: 'ENTP',
    temperament: 'NT',
    title: { id: 'Penjelajah Kemungkinan', en: 'Possibility Explorer' },
    summary: {
      id: 'Suka nguji ide dan nyari sudut pandang baru yang nggak kepikiran.',
      en: 'Likes testing ideas and finding new angles.',
    },
    strengths: {
      id: 'Cepet nyambungin ide dari mana-mana, lincah pas diskusi, dan jeli lihat peluang yang kelewat orang lain.',
      en: 'Quick to connect ideas across domains, nimble in debate, and alert to overlooked opportunities.',
    },
    growthEdge: {
      id: 'Fokus beresin satu proyek utama dulu sebelum loncat ke ide seru berikutnya.',
      en: 'Sustaining focus on one priority through completion rather than chasing every fresh tangent.',
    },
    famous: ['Leonardo da Vinci', 'Benjamin Franklin', 'Thomas Edison', 'Mark Twain', 'Richard Feynman'],
  },
  INFJ: {
    code: 'INFJ',
    temperament: 'NF',
    title: { id: 'Pembaca Makna', en: 'Meaning Reader' },
    summary: {
      id: 'Suka nyari makna mendalam dan mikirin arah hidup orang di sekitarnya.',
      en: 'Looks for meaning and thinks about where people are heading.',
    },
    strengths: {
      id: 'Punya visi jauh ke depan, peka baca perasaan yang nggak diucapin, dan kuat pegang prinsip.',
      en: 'Foresighted, perceptive of unspoken human dynamics, and deeply committed to guiding principles.',
    },
    growthEdge: {
      id: 'Kasih batas biar nggak kewalahan sendiri, dan cek lagi firasat sama fakta nyata.',
      en: 'Setting realistic personal boundaries and grounding intuitive impressions in concrete reality.',
    },
    famous: ['Nelson Mandela', 'Martin Luther King Jr.', 'Mahatma Gandhi', 'Joan of Arc', 'Carl Jung'],
  },
  INFP: {
    code: 'INFP',
    temperament: 'NF',
    title: { id: 'Penjaga Nilai', en: 'Value Keeper' },
    summary: {
      id: 'Pegang kuat nilai pribadi dan punya imajinasi yang kaya banget.',
      en: 'Holds to personal values and has a rich imagination.',
    },
    strengths: {
      id: 'Tulus apa adanya, empatinya dalam, dan jago nuangin isi hati lewat hal-hal kreatif.',
      en: 'Authentic, deeply empathetic, and gifted at expressing subtle human experience creatively.',
    },
    growthEdge: {
      id: 'Tetap berani hadapin hal praktis dan kritik jujur meski rasanya kurang nyaman.',
      en: 'Engaging with practical structure and candid critique rather than retreating when conflict arises.',
    },
    famous: ['William Shakespeare', 'J.R.R. Tolkien', 'Vincent van Gogh', 'Princess Diana', 'Hayao Miyazaki'],
  },
  ENFJ: {
    code: 'ENFJ',
    temperament: 'NF',
    title: { id: 'Pengembang Manusia', en: 'People Developer' },
    summary: {
      id: 'Peka banget baca suasana dan seneng ngebantu orang lain berkembang.',
      en: 'Reads the room and helps people grow.',
    },
    strengths: {
      id: 'Enak diajak ngobrol, bisa nyatuin banyak tipe orang, dan semangat banget dorong potensi orang lain.',
      en: 'Articulate, able to unite diverse groups, and energised by helping others reach their potential.',
    },
    growthEdge: {
      id: 'Jangan lupa mikirin kebutuhan sendiri juga, bukan cuma jaga perasaan semua orang.',
      en: 'Making space for personal needs and objective critique alongside caring for group harmony.',
    },
    famous: ['Barack Obama', 'Oprah Winfrey', 'Maya Angelou', 'Mikhail Gorbachev', 'Pope John Paul II'],
  },
  ENFP: {
    code: 'ENFP',
    temperament: 'NF',
    title: { id: 'Penghubung Kemungkinan', en: 'Possibility Connector' },
    summary: {
      id: 'Selalu antusias sama ide baru dan kenalan baru.',
      en: 'Enthusiastic about new ideas and people.',
    },
    strengths: {
      id: 'Hangat, imajinasinya liar, dan gampang bikin orang lain ikut semangat mulai sesuatu.',
      en: 'Warm, imaginative, and contagious in rallying people around fresh possibilities.',
    },
    growthEdge: {
      id: 'Bikin rutinitas simpel biar semangat di awal nggak ilang di tengah jalan.',
      en: 'Building light, steady routines so early enthusiasm carries cleanly into finished work.',
    },
    famous: ['Robin Williams', 'Walt Disney', 'Oscar Wilde', 'Anne Frank', 'Quentin Tarantino'],
  },
  ISTJ: {
    code: 'ISTJ',
    temperament: 'SJ',
    title: { id: 'Penjaga Ketertiban', en: 'Order Keeper' },
    summary: {
      id: 'Teliti, konsisten, dan paling bisa dipegang omongannya.',
      en: 'Careful, consistent and keeps commitments.',
    },
    strengths: {
      id: 'Bisa diandalin banget, cermat sama fakta, dan tetap tenang ngadepin tanggung jawab berat.',
      en: 'Dependable, rigorous with factual accuracy, and steady under exacting responsibilities.',
    },
    growthEdge: {
      id: 'Lebih terbuka nyoba cara baru pas aturan lama udah nggak cocok lagi.',
      en: 'Staying open to unfamiliar methods when changing circumstances outgrow established rules.',
    },
    famous: ['George Washington', 'Queen Elizabeth II', 'Warren Buffett', 'Angela Merkel', 'George Orwell'],
  },
  ISFJ: {
    code: 'ISFJ',
    temperament: 'SJ',
    title: { id: 'Perawat Setia', en: 'Loyal Carer' },
    summary: {
      id: 'Perhatian banget sama kebutuhan kecil orang-orang terdekatnya.',
      en: 'Attentive to the practical needs of people close by.',
    },
    strengths: {
      id: 'Ngeh sama hal kecil yang bikin orang nyaman, setia, dan ringan tangan tanpa cari panggung.',
      en: 'Attentive to thoughtful practical details, loyal, and quietly tireless in supporting others.',
    },
    growthEdge: {
      id: 'Berani bilang nggak pas beban udah kebanyakan, jangan dipendem terus sendiri.',
      en: 'Speaking up directly when obligations pile up rather than absorbing every burden silently.',
    },
    famous: ['Mother Teresa', 'Rosa Parks', 'Queen Victoria', 'Keanu Reeves', 'Audrey Hepburn'],
  },
  ESTJ: {
    code: 'ESTJ',
    temperament: 'SJ',
    title: { id: 'Manajer Operasional', en: 'Operational Manager' },
    summary: {
      id: 'Suka aturan yang jelas dan kerjaan yang beneran tuntas.',
      en: 'Likes clear rules and finished work.',
    },
    strengths: {
      id: 'Teratur, jelas kalau ngarahin tim, dan konsisten jaga kualitas kerja.',
      en: 'Organised, direct in coordination, and reliable at upholding clear operational standards.',
    },
    growthEdge: {
      id: 'Kasih ruang buat cara kerja orang lain yang beda, asal tujuannya tetap nyampe.',
      en: 'Allowing room for differing work styles when they still lead to sound outcomes.',
    },
    famous: ['Dwight D. Eisenhower', 'Henry Ford', 'John D. Rockefeller', 'Lyndon B. Johnson', 'Michelle Obama'],
  },
  ESFJ: {
    code: 'ESFJ',
    temperament: 'SJ',
    title: { id: 'Tuan Rumah', en: 'Host' },
    summary: {
      id: 'Paling bisa jaga kebersamaan dan gercep bantuin pas dibutuhin.',
      en: 'Keeps the group together and is ready to help.',
    },
    strengths: {
      id: 'Ramah, peka sama suasana sosial, dan selalu bikin semua orang ngerasa diterima.',
      en: 'Gracious, attuned to shared traditions and social cues, and proactive in making everyone feel included.',
    },
    growthEdge: {
      id: 'Jangan gantungin rasa percaya diri dari persetujuan semua orang, tetap tenang pas beda pendapat.',
      en: 'Separating self-worth from universal approval and staying grounded when disagreement is necessary.',
    },
    famous: ['Taylor Swift', 'Bill Clinton', 'Jennifer Lopez', 'Desmond Tutu', 'Sam Walton'],
  },
  ISTP: {
    code: 'ISTP',
    temperament: 'SP',
    title: { id: 'Pemecah Masalah Tenang', en: 'Calm Troubleshooter' },
    summary: {
      id: 'Praktis, kalem, dan lebih cepet ngerti kalau langsung nyoba.',
      en: 'Practical, calm and learns by doing.',
    },
    strengths: {
      id: 'Tetap santai pas kondisi genting, cepet paham cara kerja alat atau sistem, dan nggak banyak basa-basi.',
      en: 'Composed under pressure, intuitive with mechanics and systems, and economical with words.',
    },
    growthEdge: {
      id: 'Lebih sering cerita rencana dan niat biar orang terdekat nggak bingung nebak-nebak.',
      en: 'Sharing intentions and plans aloud more often so collaborators are not left guessing.',
    },
    famous: ['Bruce Lee', 'Miyamoto Musashi', 'Amelia Earhart', 'Clint Eastwood', 'Michael Jordan'],
  },
  ISFP: {
    code: 'ISFP',
    temperament: 'SP',
    title: { id: 'Seniman Rasa', en: 'Sensory Artist' },
    summary: {
      id: 'Peka sama keindahan dan selalu ngikutin nilai yang dipercaya.',
      en: 'Sensitive to beauty and follows personal values.',
    },
    strengths: {
      id: 'Nikmatin momen sekarang, punya selera estetika yang oke, dan lembut tapi tetap punya pendirian.',
      en: 'Present in the moment, naturally attuned to aesthetics, and gentle yet firm on personal values.',
    },
    growthEdge: {
      id: 'Bikin rencana ringan ke depan biar kebebasan berkarya tetap terjaga.',
      en: 'Building light long-range planning so creative freedom stays supported.',
    },
    famous: ['Frida Kahlo', 'Michael Jackson', 'Bob Dylan', 'Audrey Hepburn', 'Rihanna'],
  },
  ESTP: {
    code: 'ESTP',
    temperament: 'SP',
    title: { id: 'Pelaku Cepat', en: 'Quick Mover' },
    summary: {
      id: 'Cepat baca keadaan dan berani langsung gas ambil tindakan.',
      en: 'Responds fast to situations and is willing to act.',
    },
    strengths: {
      id: 'Praktis, jeli nangkep peluang di depan mata, dan semangat banget nyari jalan keluar pas lagi buntu.',
      en: 'Pragmatic, quick to read live opportunities, and energetic at breaking through deadlocks.',
    },
    growthEdge: {
      id: 'Berhenti sebentar mikirin efek jangka panjang sebelum ambil risiko besar.',
      en: 'Pausing to weigh longer-term consequences before leaping into high-stakes action.',
    },
    famous: ['Theodore Roosevelt', 'Ernest Hemingway', 'Madonna', 'Winston Churchill', 'Genghis Khan', 'Alexander the Great'],
  },
  ESFP: {
    code: 'ESFP',
    temperament: 'SP',
    title: { id: 'Penyemangat', en: 'Energizer' },
    summary: {
      id: 'Hangat, spontan, dan jago banget nikmatin momen.',
      en: 'Warm, spontaneous and enjoys the moment.',
    },
    strengths: {
      id: 'Bikin suasana langsung cair, gercep bantu langsung, dan gampang akrab sama siapa aja.',
      en: 'Brings warmth to any room, offers immediate practical help, and builds rapport effortlessly.',
    },
    growthEdge: {
      id: 'Luangin waktu buat mikir tenang dan jaga komitmen jangka panjang meski kadang terasa ngebosenin.',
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
      id: 'Ni nyaring banyak pola jadi satu arah jelas; Ne ngembangin satu ide jadi banyak kemungkinan baru.',
      en: 'Ni narrows scattered patterns inward toward one singular trajectory; Ne branches outward from one spark into many new possibilities.',
    },
  },
  {
    id: 'sensing',
    category: 'Perceiving',
    title: { id: 'Penginderaan', en: 'Sensing' },
    pair: ['Si', 'Se'],
    keyDifference: {
      id: 'Si ngebandingin sekarang sama pengalaman yang udah lalu; Se langsung nangkep apa yang lagi terjadi di depan mata.',
      en: 'Si anchors present perception against stored personal precedent; Se immerses directly in live sensory data and immediate physical impact.',
    },
  },
  {
    id: 'thinking',
    category: 'Judging',
    title: { id: 'Berpikir', en: 'Thinking' },
    pair: ['Ti', 'Te'],
    keyDifference: {
      id: 'Ti ngecek apakah logikanya masuk akal di kepala sendiri; Te ngecek apakah beneran efektif dan ada hasilnya di luar.',
      en: 'Ti judges truth by internal logical coherence regardless of utility; Te judges effectiveness by external evidence, structure, and results.',
    },
  },
  {
    id: 'feeling',
    category: 'Judging',
    title: { id: 'Perasaan', en: 'Feeling' },
    pair: ['Fi', 'Fe'],
    keyDifference: {
      id: 'Fi ngecek apakah cocok sama hati nurani sendiri; Fe jaga biar suasana bareng tetap nyaman dan adem.',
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
      id: 'Ngatur hal-hal di luar biar target tercapai.',
      en: 'Organises the outside world around goals and results.',
    },
    asks: {
      id: 'Langkah paling efektif biar ini cepet beres apa?',
      en: 'What measurable step moves this toward completion?',
    },
    looksLike: {
      id: 'Bikin jadwal kerja, nentuin patokan yang jelas, bagi tugas, dan beresin hal yang bikin macet.',
      en: 'Structuring timelines, defining clear criteria, delegating roles, and clearing bottlenecks in the external workflow.',
    },
    studyNote: {
      id: 'Nilai ide dari seberapa efektif, jelas langkahnya, bisa diukur, dan beneran jalan.',
      en: 'Evaluates ideas by efficiency, measurable criteria, clear delegation, and tangible execution.',
    },
  },
  Ti: {
    code: 'Ti',
    attitude: 'Introverted',
    category: 'Judging',
    name: { id: 'Berpikir introvert', en: 'Introverted Thinking' },
    short: {
      id: 'Nyusun logika sendiri biar konsisten.',
      en: 'Builds a consistent inner logic.',
    },
    asks: {
      id: 'Ini beneran masuk akal dari dasarnya nggak?',
      en: 'Does the underlying logic hold up from first principles?',
    },
    looksLike: {
      id: 'Mikir dalem dalam diam, nyari bagian yang kurang nyambung, lalu ngerapiin cara mikirnya sendiri.',
      en: 'Dissecting terms silently, testing edge cases for contradictions, and rebuilding a cleaner mental model.',
    },
    studyNote: {
      id: 'Suka memperjelas istilah, nyari prinsip dasar, dan pastiin tiap alasan nggak saling bertentangan.',
      en: 'Refines definitions, hunts for first principles, and checks every premise for internal consistency.',
    },
  },
  Fe: {
    code: 'Fe',
    attitude: 'Extraverted',
    category: 'Judging',
    name: { id: 'Perasaan ekstrovert', en: 'Extraverted Feeling' },
    short: {
      id: 'Nyesuaiin diri sama perasaan orang banyak.',
      en: 'Tunes in to the feelings of the group.',
    },
    asks: {
      id: 'Gimana rasanya buat orang lain dan suasana bareng?',
      en: 'How does this land on the group and our shared harmony?',
    },
    looksLike: {
      id: 'Ngatur nada bicara biar semua nyaman, ngingetin etika bareng, dan jaga hubungan tetap hangat.',
      en: 'Adjusting tone to put others at ease, articulating shared expectations, and rallying people around mutual care.',
    },
    studyNote: {
      id: 'Peka baca suasana sosial, jaga etika bareng, dan ngambil keputusan demi kebersamaan.',
      en: 'Reads the emotional climate, honours shared norms, and steers choices toward relational cohesion.',
    },
  },
  Fi: {
    code: 'Fi',
    attitude: 'Introverted',
    category: 'Judging',
    name: { id: 'Perasaan introvert', en: 'Introverted Feeling' },
    short: {
      id: 'Nimbang keputusan pakai nilai pribadi.',
      en: 'Weighs choices against personal values.',
    },
    asks: {
      id: 'Pilihan ini beneran sesuai sama hati nurani aku nggak?',
      en: 'Does this truly ring honest with my core values?',
    },
    looksLike: {
      id: 'Tenang tapi tegas jaga prinsip, cepet kerasa kalau orang nggak tulus, dan nggak mau kompromi kalau terasa salah.',
      en: 'Holding firm quiet boundaries, sensing emotional authenticity immediately, and refusing compromises that feel false.',
    },
    studyNote: {
      id: 'Cek apakah tindakan udah cocok sama hati nurani, ketulusan, dan empati mendalam ke tiap orang.',
      en: 'Tests actions against personal conscience, authenticity, and deep individual resonance.',
    },
  },
  Ne: {
    code: 'Ne',
    attitude: 'Extraverted',
    category: 'Perceiving',
    name: { id: 'Intuisi ekstrovert', en: 'Extraverted Intuition' },
    short: {
      id: 'Lihat banyak kemungkinan dari satu hal.',
      en: 'Sees many possibilities.',
    },
    asks: {
      id: 'Dari sini, bisa berkembang ke ide apa lagi ya?',
      en: 'What else could this connect to or become?',
    },
    looksLike: {
      id: 'Lompat-lompat ide lintas topik pas ngobrol, lihat sudut tak terduga, dan buka banyak opsi baru.',
      en: 'Riffing across unrelated fields in conversation, spotting hidden angles, and keeping several fresh paths open.',
    },
    studyNote: {
      id: 'Jago nyambungin hal yang kelihatannya nggak nyambung, bikin banyak alternatif, dan santai sama hal yang belum pasti.',
      en: 'Sparks connections across distant domains, generates alternatives rapidly, and thrives in open ambiguity.',
    },
  },
  Ni: {
    code: 'Ni',
    attitude: 'Introverted',
    category: 'Perceiving',
    name: { id: 'Intuisi introvert', en: 'Introverted Intuition' },
    short: {
      id: 'Ngerangkai pola jadi satu arah.',
      en: 'Draws patterns into one direction.',
    },
    asks: {
      id: 'Semua petunjuk ini ujung-ujungnya bakal ke arah mana?',
      en: 'Where is this all converging over time?',
    },
    looksLike: {
      id: 'Ambil jarak sebentar sampai potongan info yang tadinya acak tiba-tiba nyatu jadi satu gambaran jelas.',
      en: 'Stepping back quietly until fragmented clues snap into a single long-range forecast or inevitability.',
    },
    studyNote: {
      id: 'Nyaring banyak kesan jadi satu prediksi jangka panjang soal ke mana sesuatu bakal bergerak.',
      en: 'Distills scattered impressions into a single convergent insight about where events are heading.',
    },
  },
  Se: {
    code: 'Se',
    attitude: 'Extraverted',
    category: 'Perceiving',
    name: { id: 'Penginderaan ekstrovert', en: 'Extraverted Sensing' },
    short: {
      id: 'Nangkep apa yang lagi kejadian sekarang.',
      en: 'Takes in what is happening right now.',
    },
    asks: {
      id: 'Apa sih yang beneran lagi terjadi di depan mata?',
      en: 'What is physically happening right here, right now?',
    },
    looksLike: {
      id: 'Peka sama energi ruangan saat itu, respon cepet di tempat, dan langsung terjun ke aksi nyata.',
      en: 'Reading live energy in the room, reacting in real time, and engaging directly with texture, action, and momentum.',
    },
    studyNote: {
      id: 'Tajem baca detail fisik sekitar, suasana saat itu, dan jago improvisasi langsung.',
      en: 'Attuned to immediate sensory detail, physical momentum, and real-time responsiveness.',
    },
  },
  Si: {
    code: 'Si',
    attitude: 'Introverted',
    category: 'Perceiving',
    name: { id: 'Penginderaan introvert', en: 'Introverted Sensing' },
    short: {
      id: 'Ngebandingin sama pengalaman sebelumnya.',
      en: 'Compares with past experience.',
    },
    asks: {
      id: 'Kalau dibandingin sama yang udah pernah berhasil dulu, gimana?',
      en: 'How does this compare with what proved true before?',
    },
    looksLike: {
      id: 'Cepat ngeh kalau ada yang beda dari biasanya, jaga rutinitas yang nyaman, dan inget detail pengalaman lama.',
      en: 'Noticing subtle shifts from baseline, preserving trusted routines, and recalling exact precedent.',
    },
    studyNote: {
      id: 'Nyimpen detail pengalaman nyata buat ngenalin mana yang stabil, aman, dan bisa diandalin.',
      en: 'Catalogues concrete precedent in rich detail to recognise what is steady, reliable, and familiar.',
    },
  },
};

export const LETTER_INFO: Record<
  DichotomyLetter,
  { name: { id: string; en: string }; desc: { id: string; en: string } }
> = {
  E: {
    name: { id: 'Ekstrovert', en: 'Extraversion' },
    desc: { id: 'Energiku nambah dari ngobrol dan aktivitas bareng orang.', en: 'Energy from outside: people and activity.' },
  },
  I: {
    name: { id: 'Introvert', en: 'Introversion' },
    desc: { id: 'Energiku balik lagi lewat waktu sendiri dan suasana tenang.', en: 'Energy from within: quiet and reflection.' },
  },
  S: {
    name: { id: 'Sensing', en: 'Sensing' },
    desc: { id: 'Lebih percaya fakta dan hal nyata di depan mata.', en: 'Trusts facts and concrete detail.' },
  },
  N: {
    name: { id: 'Intuisi', en: 'Intuition' },
    desc: { id: 'Suka lihat pola, hubungan ide, dan kemungkinan ke depan.', en: 'Drawn to patterns and possibilities.' },
  },
  T: {
    name: { id: 'Thinking', en: 'Thinking' },
    desc: { id: 'Ambil keputusan pakai logika.', en: 'Decides by logic.' },
  },
  F: {
    name: { id: 'Feeling', en: 'Feeling' },
    desc: { id: 'Nimbang keputusan dari nilai dan dampaknya ke orang lain.', en: 'Decides by values and effect on people.' },
  },
  J: {
    name: { id: 'Terencana', en: 'Judging' },
    desc: { id: 'Suka rencana yang jelas dan keputusan yang pasti.', en: 'Likes plans and closure.' },
  },
  P: {
    name: { id: 'Fleksibel', en: 'Perceiving' },
    desc: { id: 'Suka santai, gampang adaptasi, dan opsi tetap terbuka.', en: 'Likes flexibility and open options.' },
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
      id: 'Poros Persepsi · Gambaran Besar vs Momen Nyata',
      en: 'Perception Axis · Convergence vs Live Detail',
    },
    note: {
      id: 'Ni ngerangkai petunjuk jadi arah jangka panjang, sementara Se fokus nangkep yang lagi kejadian langsung sekarang.',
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
      id: 'Ne ngembangin satu ide jadi banyak alternatif, sementara Si baca keadaan sekarang pakai patokan pengalaman lama.',
      en: 'Ne branches ideas into new alternatives, while Si anchors perception to stored memory and proven precedent.',
    },
  },
  {
    pair: ['Ti', 'Fe'],
    family: {
      id: 'Poros Penilaian · Logika Sendiri vs Keharmonisan Bareng',
      en: 'Judgment Axis · Inner Logic vs Shared Harmony',
    },
    note: {
      id: 'Ti ngecek konsistensi logika suatu ide, sementara Fe baca suasana dan dampaknya buat orang sekitar.',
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
      id: 'Te beresin kerjaan lewat sistem dan hasil jelas, sementara Fi mastiin pilihan tetap cocok sama kata hati.',
      en: 'Te organises external systems and measurable outcomes, while Fi guards inward alignment with personal conscience.',
    },
  },
];

export const UI_COPY = {
  id: {
    brandName: 'YZ school of MBTI',
    brandSub: '16 Tipe',
    engravedAlt: 'Ilustrasi ukiran profil Carl Jung dengan pipa',
    nav: {
      home: 'Beranda',
      test: 'Tes',
      me: 'Hasil',
      types: 'Tipe',
      matches: 'Cocok',
      learn: 'Belajar',
      primaryAria: 'Navigasi utama',
      mobileAria: 'Navigasi seluler',
      languageAria: 'Bahasa',
    },
    sheet: {
      openInLearn: 'Buka di Belajar',
      close: 'Tutup',
    },
    home: {
      eyebrow: 'Kenali Pola Pikir',
      title: 'Pahami pola pikirmu lewat 16 pertanyaan',
      lead: 'Lihat tipe 4 hurufmu, arti tiap huruf, dan susunan fungsi kognitifnya. Ada 1 pertanyaan tambahan kalau hasilnya seri.',
      start: 'Mulai tes',
      resume: 'Lanjutkan tes',
      seeResult: 'Lihat hasilmu',
      browse: 'Jelajahi 16 tipe',
      benefitsAria: 'Yang kamu dapetin',
      benefits: [
        'Tipemu dan seberapa kuat kecenderungannya',
        'Susunan fungsi kognitifmu',
        'Gimana kecocokanmu sama tipe lain',
      ],
    },
    about: {
      heading: 'Tentang kami',
      p1: 'YZ itu singkatan dari Yuqa Zette. Berawal dari ngulik MBTI sendiri dan coba-coba teori kepribadian, Yuqa akhirnya bikin kelas-kelas kecil buat ngebahas penerapannya di hidup sehari-hari: soal mengenal diri, hubungan sama orang, dan ambil keputusan.',
      p2: 'Bareng YZ School of MBTI, yuk kenali pola kepribadian lebih dalam—mulai dari baca tipe orang lain sampai lebih paham diri sendiri.',
      igPrefix: 'Ikuti kami di sini: ',
      igLabel: 'instagram.com/yuqazette',
      email: 'yuqazette@hotmail.com',
      copyEmail: 'Salin email',
      emailCopied: 'Email disalin',
    },
    quiz: {
      up: 'Agak atas',
      eq: 'Sama kuat',
      down: 'Agak bawah',
      strongTop: 'Banget atas',
      strongBottom: 'Banget bawah',
      back: 'Kembali',
      home: 'Beranda',
      tiebreaker: 'Pertanyaan penentu',
      tiebreakerDesc: 'Di 16 pertanyaan pertama hasilnya seri (50:50). Pilih aja yang paling kerasa cocok buat kamu.',
      keyboardHint: 'Pakai tombol 1–5 buat milih, atau Backspace buat balik.',
    },
    profile: {
      res: 'Tipemu',
      view: 'Profil tipe',
      letters: 'Empat hurufmu',
      funcs: 'Susunan fungsi kognitif',
      stackHint: 'Ketuk fungsi buat lihat ringkasan cepat',
      fnote: 'Diturunin dari 4 hurufmu menurut teori tipe. Tes ini nggak ngukur langsung fungsinya.',
      roles: ['Dominan', 'Pendukung', 'Tersier', 'Inferior'],
      lean: {
        close: 'Hampir seri',
        moderate: 'Lumayan condong',
        strong: 'Condong banget',
      },
      strengths: 'Kekuatan utama',
      growthEdge: 'PR buat berkembang',
      bestMatches: 'Paling cocok sama kamu',
      bestMatchesHint: 'Urutan ini cuma buat bahan eksplorasi, bukan jaminan hubungan bakal sukses atau nggak.',
      checkCompatibility: 'Cek kecocokan',
      readFullProfile: 'Baca profil lengkap tipemu',
      famous: 'Tokoh yang sering dikaitin',
      pnote: 'Ini cuma tebakan komunitas dari info publik, bukan hasil tes asli mereka. Banyak yang masih diperdebatkan, jadi anggap contoh aja ya.',
      near: 'Salah satu hurufmu tipis banget bedanya. Coba intip tipe sebelahnya juga:',
      shareCard: 'Bagikan kartu',
      shareModalTitle: 'Bagikan kartumu',
      shareModalHint: 'Kartu vertikal 9:16 — pas buat Story, Status, atau disimpan.',
      shareAction: 'Bagikan',
      downloadAction: 'Simpan PNG',
      sharePreparing: 'Lagi nyiapin kartu...',
      cardShared: 'Kartu siap dibagikan',
      copyLink: 'Salin link',
      linkCopied: 'Link disalin',
      cardDownloaded: 'Kartu tipemu diunduh',
      retake: 'Ulangi tes',
      retakeConfirm: 'Ketuk lagi buat hapus hasilmu',
      disclaimer: 'Tes singkat 16 pertanyaan buat refleksi diri. Bukan tes psikologi resmi atau klinis.',
      backResult: 'Balik ke hasilmu',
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
      subtitle: 'Jelajahi 16 tipe berdasarkan kelompoknya. Bisa juga cari pakai kode tipe, sifat, tokoh, atau fungsi kognitif.',
      all: 'Semua',
      filterGroupAria: 'Pilih kelompok temperamen',
      searchPlaceholder: 'Cari kode (INTJ), sifat, tokoh, atau fungsi (Ni)...',
      clearSearch: 'Hapus pencarian',
      searchResultsLabel: 'Hasil pencarian',
      coreDrive: 'Dorongan utama',
      oftenStrongAt: 'Jagonya di',
      youBadge: 'Kamu',
      noMatches: 'Nggak ketemu tipe yang cocok sama pencarianmu.',
      resetFilters: 'Reset filter',
    },
    functions: {
      title: 'Belajar',
      subtitle: 'Delapan fungsi kognitif Jung jelasin dua hal: cara kita nangkep informasi (persepsi) dan cara kita ambil keputusan (penilaian).',
      parentPerceiving: 'Persepsi',
      parentJudging: 'Penilaian',
      introvertedTag: 'Introvert',
      extravertedTag: 'Ekstrovert',
      asksLabel: 'Pertanyaan utamanya',
      looksLikeLabel: 'Biasanya kelihatan pas',
      keyDifferenceLabel: 'Bedanya di sini',
      domIn: 'Dominan di',
      auxIn: 'Pendukung di',
      opposingStackHeading: 'Gimana fungsi-fungsi di susunanmu saling berpasangan',
      opposingStackIntro: 'Dalam teori tipe, 4 posisi fungsi ngebentuk dua pasang poros yang nyeimbangin sisi introvert dan ekstrovert.',
      stackRolesHeading: 'Peran 4 posisi fungsi di kehidupan sehari-hari',
      stackRolesSubtitle: 'Urutan 4 fungsi nunjukin seberapa natural dan sering kamu pakai masing-masing dari pagi sampai malam.',
    },
    compatibility: {
      title: 'Cek Kecocokan Tipe',
      subtitle: 'Indeks ini ngebandingin pola antartipe pakai teori kepribadian. Buat seru-seruan eksplorasi aja ya, bukan patokan ilmiah hubungan.',
      modeAria: 'Pilihan tampilan perbandingan',
      modeStudio: 'Bandingin Pasangan',
      modeMatrix: 'Matriks 16×16',
      primaryType: 'Tipe pertama',
      compareHeading: 'Pilih tipe pembanding',
      partnerType: 'Tipe kedua',
      useMyResult: 'Pakai hasilku',
      swap: 'Tukar',
      sameType: 'Tipe sama',
      openProfile: 'Buka profil',
      filterAll: 'Semua',
      filterTop: 'Paling tinggi (85+)',
      filterMid: 'Lumayan (75–84)',
      filterDev: 'Butuh adaptasi (<75)',
      sortHigh: 'Skor tertinggi dulu',
      sortLow: 'Skor terendah dulu',
      sortGroup: 'Urut kode A–Z',
      sharedLetters: 'Huruf yang sama',
      sharedFuncs: 'Fungsi yang sama',
      mirrorBridges: 'Fungsi yang saling cermin',
      mirrorFuncsLabel: 'Fungsi cermin',
      sharedLettersHint: 'Ngebentuk gaya ngobrol awal dan ritme harian.',
      sharedFuncsHint: 'Bikin cepet nyambung—walau kalau posisinya sama, kelemahannya juga sering sama.',
      mirrorFuncsHint: 'Nyeimbangin sisi dalam dan luar di bidang yang sepadan.',
      noneLabel: 'Nggak ada',
      sameSlotNote: 'posisi sama',
      alignedSlotNote: 'posisi sejajar',
      shiftedSlotNote: 'posisi beda',
      pairDynamicHeading: 'Kenapa skor pasangan ini segini',
      whyScoresHeading: 'Kenapa angka & tiga sinyal ini dihitung begini',
      whyScoresSubtitle: 'Singkatnya: kenapa pasangan cermin skornya lebih tinggi daripada yang fungsinya persis sama.',
      whyScoresToggleHint: 'Lihat cara kerja huruf sama, fungsi sama, dan pasangan cermin',
      axisNotes: 'Dinamika sumbu & susunan fungsi',
      same: 'Sama',
      different: 'Beda kutub',
      spectrumTitle: 'Urutan Skor Kecocokan',
      spectrumHint: 'Ketuk salah satu baris buat bandingin di atas, atau buka profil lengkapnya.',
      matrixHint: 'Ketuk kotak mana aja di tabel 16×16 buat lihat detailnya.',
      mirrorPairsHeading: '8 Pasangan Emas · Cermin (94%)',
      mirrorPairsSubtitle: 'Delapan pasangan yang keempat posisi fungsinya saling nyeimbangin sejajar.',
      goldenBadge: 'Pasangan emas',
      dimensionsHeading: 'Cara Hitung & Kerangka Skor',
      levelsHeading: 'Kategori Skor',
      principlesHeading: 'Prinsip Dasar',
      modelDetailsToggle: 'Metodologi & Prinsip Penilaian',
      noMatches: 'Nggak ada tipe di rentang skor ini.',
      reasonSharedDom: 'Punya fungsi utama yang sama',
      reasonMirror: 'Saling cermin di keempat sisi fungsi',
      relationMirror: 'Cermin',
      relationShared: 'Sama',
      relationDifferent: 'Beda',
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
      shareModalTitle: 'Share your card',
      shareModalHint: 'Vertical 9:16 card — made for Stories, Status, or saving.',
      shareAction: 'Share',
      downloadAction: 'Save PNG',
      sharePreparing: 'Preparing card...',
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

