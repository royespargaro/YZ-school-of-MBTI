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
  studyNote: { id: string; en: string };
}

export const PAIRS: DichotomyPair[] = ['EI', 'SN', 'TF', 'JP'];

export const TEMPERAMENTS: {
  id: Temperament;
  codes: MbtiCode[];
}[] = [
  { id: 'NT', codes: ['INTJ', 'INTP', 'ENTJ', 'ENTP'] },
  { id: 'NF', codes: ['INFJ', 'INFP', 'ENFJ', 'ENFP'] },
  { id: 'SJ', codes: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'] },
  { id: 'SP', codes: ['ISTP', 'ISFP', 'ESTP', 'ESFP'] },
];

export const COMPAT_ORDER: MbtiCode[] = [
  'ENFJ', 'ENFP', 'ENTJ', 'ENTP',
  'ESFJ', 'ESFP', 'ESTJ', 'ESTP',
  'INFJ', 'INFP', 'INTJ', 'INTP',
  'ISFJ', 'ISFP', 'ISTJ', 'ISTP',
];

export const COMPAT_MATRIX: readonly (readonly number[])[] = [
  [76,88,76,76,82,76,82,64,70,94,76,76,76,82,82,64],
  [88,76,76,82,76,76,64,82,94,70,82,76,76,76,64,82],
  [76,76,76,88,82,64,82,76,76,76,70,94,82,64,76,82],
  [76,82,88,76,64,82,76,76,82,76,94,70,64,82,76,76],
  [82,76,82,64,76,88,76,76,76,82,82,64,70,94,76,76],
  [76,76,64,82,88,76,76,82,76,76,64,82,94,70,82,76],
  [82,64,82,76,76,76,76,88,82,64,76,82,76,76,70,94],
  [64,82,76,76,76,82,88,76,64,82,76,76,82,76,94,70],

  [70,94,76,82,76,76,82,64,76,88,82,76,76,76,82,64],
  [94,70,76,76,82,76,64,82,88,76,76,82,76,82,64,82],
  [76,82,70,94,82,64,76,76,82,76,76,88,82,64,76,76],
  [76,76,94,70,64,82,76,82,76,82,88,76,64,82,76,82],
  [76,76,82,64,70,94,82,76,76,76,82,64,76,88,82,76],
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
      id: 'Arsitektur kognitif yang saling melengkapi dengan kuat.',
      en: 'Strong complementary cognitive architecture.',
    },
  },
  {
    min: 85,
    max: 89,
    label: { id: 'Tinggi', en: 'High' },
    description: {
      id: 'Keselarasan kuat dengan perbedaan yang mudah dikelola.',
      en: 'Strong alignment with manageable differences.',
    },
  },
  {
    min: 80,
    max: 84,
    label: { id: 'Kuat', en: 'Strong' },
    description: {
      id: 'Keseimbangan yang baik antara fungsi bersama dan fungsi pelengkap.',
      en: 'Good balance of shared and complementary functions.',
    },
  },
  {
    min: 75,
    max: 79,
    label: { id: 'Sedang', en: 'Moderate' },
    description: {
      id: 'Dinamika kognitif yang akrab dengan kekuatan yang berpotensi tumpang tindih.',
      en: 'Familiar cognitive dynamics with potentially redundant strengths.',
    },
  },
  {
    min: 65,
    max: 74,
    label: { id: 'Perkembangan', en: 'Developmental' },
    description: {
      id: 'Membutuhkan pemahaman bersama dan penyesuaian yang lebih besar.',
      en: 'Requires greater mutual understanding and adjustment.',
    },
  },
  {
    min: 0,
    max: 64,
    label: { id: 'Menantang', en: 'Challenging' },
    description: {
      id: 'Potensi gesekan kognitif yang lebih besar.',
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
      id: 'Mengukur kesamaan fungsi kognitif, orientasi, dan prioritas psikologis.',
      en: 'Measures shared cognitive functions, orientations, and psychological priorities.',
    },
    interpretation: {
      id: 'Kesamaan yang lebih tinggi menunjukkan keakraban dan potensi saling memahami yang lebih besar.',
      en: 'Higher similarity indicates greater familiarity and potential mutual understanding.',
    },
  },
  {
    key: 'complementarity',
    weight: '50%',
    name: { id: 'Komplementaritas Kognitif', en: 'Cognitive Complementarity' },
    description: {
      id: 'Mengukur bagaimana orientasi fungsi yang berlawanan dan kekuatan kognitif yang berbeda saling menyeimbangkan.',
      en: 'Measures how opposing function orientations and different cognitive strengths balance one another.',
    },
    interpretation: {
      id: 'Komplementaritas yang lebih tinggi menunjukkan potensi perkembangan bersama dan keseimbangan psikologis yang lebih besar.',
      en: 'Higher complementarity indicates greater potential for mutual development and psychological balance.',
    },
  },
  {
    key: 'friction',
    weight: '25%',
    name: { id: 'Gesekan Kognitif', en: 'Cognitive Friction' },
    description: {
      id: 'Mengukur potensi ketegangan akibat perbedaan hierarki kognitif, prioritas, dan kerentanan fungsi inferior.',
      en: 'Measures potential tension arising from differences in cognitive hierarchy, priorities, and inferior-function vulnerabilities.',
    },
    interpretation: {
      id: 'Gesekan yang lebih tinggi menunjukkan potensi salah paham dan kebutuhan penyesuaian yang lebih besar.',
      en: 'Higher friction indicates greater potential for misunderstanding and adjustment.',
    },
  },
] as const;

export const SCORING_MODEL = {
  version: '2.0',
  modelName: 'YZ School MBTI Cognitive Compatibility',
  formula: 'Overall = 60 + (0.16 * Similarity) + (0.34 * Complementarity) - (0.18 * Friction)',
  note: {
    id: 'Matriks kecocokan di atas berisi skor heuristik sementara. Bobot dimensi dan rumus di bawah mendefinisikan arsitektur penilaian lanjutan; nilai tiap dimensi perlu dikalibrasi sebelum mengklaim bahwa setiap skor matriks dihitung langsung oleh rumus.',
    en: 'The compatibility matrix contains provisional heuristic scores. The dimension weights and formula define the intended future scoring architecture; individual dimension values must be calibrated before claiming that every matrix score is calculated by the formula.',
  },
} as const;

export const DESIGN_PRINCIPLES: readonly { id: string; en: string }[] = [
  {
    id: 'Kesamaan menciptakan pengenalan dan saling pengertian.',
    en: 'Similarity creates recognition and mutual understanding.',
  },
  {
    id: 'Komplementaritas menciptakan keseimbangan dan perkembangan bersama.',
    en: 'Complementarity creates balance and mutual development.',
  },
  {
    id: 'Gesekan menentukan usaha yang diperlukan untuk menjaga pemahaman.',
    en: 'Friction determines the effort required to maintain understanding.',
  },
  {
    id: 'Susunan kognitif yang identik memberi keakraban tetapi bisa berbagi titik buta yang sama.',
    en: 'Identical cognitive stacks can provide familiarity but may share blind spots.',
  },
  {
    id: 'Tipe cermin menawarkan orientasi saling melengkapi di keempat keluarga fungsi kognitif.',
    en: 'Mirror types offer complementary orientations across all four cognitive-function families.',
  },
  {
    id: 'Fungsi dominan yang sama dapat memberi fondasi kuat meski fungsi lainnya berbeda.',
    en: 'Shared dominant functions can provide a strong foundation even when the remaining functions differ.',
  },
  {
    id: 'Tidak ada pasangan yang menjamin keberhasilan hubungan.',
    en: 'No pairing guarantees relationship success.',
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
    firstPole: { id: 'Mengobrol dengan orang membuatku segar', en: 'Talking with people recharges me' },
    secondPole: { id: 'Waktu sendirian membuatku segar', en: 'Time alone recharges me' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku belajar dari contoh nyata', en: 'I learn from real examples' },
    secondPole: { id: 'Aku belajar dari konsep besar', en: 'I learn from the big concept' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Aku memutuskan dengan logika', en: 'I decide by logic' },
    secondPole: { id: 'Aku memutuskan dengan nilai dan perasaan', en: 'I decide by values and feelings' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Liburan kurencanakan dulu', en: 'I plan trips ahead' },
    secondPole: { id: 'Liburan kujalani spontan', en: 'I improvise trips' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku berpikir sambil bicara', en: 'I think by talking' },
    secondPole: { id: 'Aku berpikir dulu baru bicara', en: 'I think before I talk' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku lebih dulu melihat detail', en: 'I notice details first' },
    secondPole: { id: 'Aku lebih dulu melihat pola', en: 'I notice patterns first' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Saat teman salah, aku langsung bilang', en: 'When a friend is wrong, I say so directly' },
    secondPole: { id: 'Saat teman salah, aku jaga perasaannya', en: 'When a friend is wrong, I protect their feelings' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Tugas kuselesaikan jauh sebelum tenggat', en: 'I finish well before deadlines' },
    secondPole: { id: 'Aku ngebut menjelang tenggat', en: 'I sprint near deadlines' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku biasa memulai obrolan', en: 'I usually start conversations' },
    secondPole: { id: 'Aku biasa menunggu diajak', en: 'I usually wait to be approached' },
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
    firstPole: { id: 'Aku ingin keputusan cepat tuntas', en: 'I like decisions settled' },
    secondPole: { id: 'Aku ingin pilihan tetap terbuka', en: 'I like keeping options open' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku suka punya banyak kenalan', en: 'I like knowing many people' },
    secondPole: { id: 'Aku suka sedikit teman dekat', en: 'I like a few close friends' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku fokus pada kondisi sekarang', en: 'I focus on what is' },
    secondPole: { id: 'Aku fokus pada kemungkinan', en: 'I focus on what could be' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Dalam konflik, aku cari yang benar', en: "In conflict, I look for what's correct" },
    secondPole: { id: 'Dalam konflik, aku cari kedamaian', en: 'In conflict, I look for harmony' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku nyaman dengan jadwal', en: "I'm comfortable with a schedule" },
    secondPole: { id: 'Aku nyaman mengikuti situasi', en: "I'm comfortable going with the flow" },
  },
  // Tiebreaker questions (index >= 16)
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku semangat di acara ramai', en: 'Busy events energize me' },
    secondPole: { id: 'Aku lebih nyaman di suasana tenang', en: "I'm more at ease in quiet places" },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Kalau ada kabar, aku ingin langsung cerita', en: 'I share news right away' },
    secondPole: { id: 'Kalau ada kabar, aku simpan dulu', en: 'I keep news to myself for a while' },
  },
  {
    pairFirst: 'E',
    firstPole: { id: 'Aku suka kerja bareng orang lain', en: 'I like working alongside others' },
    secondPole: { id: 'Aku suka kerja sendiri', en: 'I like working on my own' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku suka instruksi yang jelas dan rinci', en: 'I like clear, detailed instructions' },
    secondPole: { id: 'Aku suka gambaran umum lalu cari cara sendiri', en: 'I like the big picture and finding my own way' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Ceritaku biasanya runtut dan faktual', en: 'I describe things step by step with facts' },
    secondPole: { id: 'Ceritaku sering pakai perumpamaan', en: 'I often describe things with metaphors' },
  },
  {
    pairFirst: 'S',
    firstPole: { id: 'Aku tertarik pada kegunaan praktisnya', en: 'I care about practical use' },
    secondPole: { id: 'Aku tertarik pada makna di baliknya', en: 'I care about the meaning behind it' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Masukanku fokus pada apa yang perlu diperbaiki', en: 'My feedback focuses on what to fix' },
    secondPole: { id: 'Masukanku mulai dari apresiasi', en: 'My feedback starts with appreciation' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Argumen yang kuat paling meyakinkanku', en: 'A strong argument convinces me most' },
    secondPole: { id: 'Dampak pada orang paling meyakinkanku', en: 'The effect on people convinces me most' },
  },
  {
    pairFirst: 'T',
    firstPole: { id: 'Teman curhat, aku bantu cari solusi', en: 'When a friend vents, I look for solutions' },
    secondPole: { id: 'Teman curhat, aku temani perasaannya', en: 'When a friend vents, I stay with their feelings' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku membuat daftar tugas', en: 'I make to-do lists' },
    secondPole: { id: 'Aku mengerjakan yang terasa pas saat itu', en: 'I do what feels right at the moment' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Perubahan rencana mendadak menggangguku', en: 'Sudden plan changes bother me' },
    secondPole: { id: 'Perubahan rencana mendadak terasa seru', en: 'Sudden plan changes feel fun' },
  },
  {
    pairFirst: 'J',
    firstPole: { id: 'Aku menuntaskan satu hal sebelum mulai yang lain', en: 'I finish one thing before starting another' },
    secondPole: { id: 'Aku menjalankan banyak hal sekaligus', en: 'I run several things at once' },
  },
];

export const TYPES: Record<MbtiCode, TypeInfo> = {
  INTJ: {
    code: 'INTJ',
    temperament: 'NT',
    title: { id: 'Pemrakira Strategis', en: 'Strategic Forecaster' },
    summary: {
      id: 'Menyusun rencana jangka panjang dan suka memperbaiki sistem.',
      en: 'Builds long-range plans and likes improving systems.',
    },
    strengths: {
      id: 'Mandiri dalam berpikir, cepat melihat titik lemah rancangan, dan konsisten mengeksekusi visi.',
      en: 'Independent in thought, quick to spot structural flaws, and persistent in executing a long-term vision.',
    },
    growthEdge: {
      id: 'Melatih kesabaran terhadap langkah praktis harian dan membuka ruang bagi masukan emosional orang lain.',
      en: 'Practicing patience with day-to-day practical details and leaving room for others’ emotional perspectives.',
    },
    famous: ['Jane Austen', 'Isaac Newton', 'Nikola Tesla'],
  },
  INTP: {
    code: 'INTP',
    temperament: 'NT',
    title: { id: 'Analis Konseptual', en: 'Conceptual Analyst' },
    summary: {
      id: 'Menikmati membongkar konsep sampai logikanya jelas.',
      en: 'Enjoys taking concepts apart until the logic is clear.',
    },
    strengths: {
      id: 'Objektif, mampu menemukan kontradiksi tersembunyi, dan lihai merumuskan kerangka teoretis.',
      en: 'Objective, skilled at spotting hidden contradictions, and adept at building clean theoretical frameworks.',
    },
    growthEdge: {
      id: 'Mengubah gagasan yang matang menjadi langkah nyata dan menuntaskan urusan rutin sebelum beralih topik.',
      en: 'Translating well-formed ideas into concrete follow-through and closing routine tasks before moving on.',
    },
    famous: ['Albert Einstein', 'Marie Curie', 'Alan Turing'],
  },
  ENTJ: {
    code: 'ENTJ',
    temperament: 'NT',
    title: { id: 'Direktur Sistem', en: 'System Director' },
    summary: {
      id: 'Cepat mengatur orang dan sumber daya menuju target.',
      en: 'Quick to organise people and resources toward a goal.',
    },
    strengths: {
      id: 'Tegas, berorientasi hasil, dan piawai menyederhanakan kompleksitas menjadi rencana kerja.',
      en: 'Decisive, outcome-oriented, and adept at turning complex problems into clear action plans.',
    },
    growthEdge: {
      id: 'Melambat sejenak untuk mendengarkan kekhawatiran personal tim sebelum memutuskan arah.',
      en: 'Slowing down to hear personal concerns and nuance before locking in a direction.',
    },
    famous: ['Steve Jobs', 'Gordon Ramsay'],
  },
  ENTP: {
    code: 'ENTP',
    temperament: 'NT',
    title: { id: 'Penjelajah Kemungkinan', en: 'Possibility Explorer' },
    summary: {
      id: 'Senang menguji gagasan dan mencari sudut baru.',
      en: 'Likes testing ideas and finding new angles.',
    },
    strengths: {
      id: 'Cepat menghubungkan ide lintas bidang, tangkas berargumen, dan lincah melihat peluang tersembunyi.',
      en: 'Quick to connect ideas across domains, nimble in debate, and alert to overlooked opportunities.',
    },
    growthEdge: {
      id: 'Menjaga fokus pada satu proyek prioritas hingga tuntas alih-alih terus mengejar percabangan baru.',
      en: 'Sustaining focus on one priority through completion rather than chasing every fresh tangent.',
    },
    famous: ['Leonardo da Vinci', 'Richard Feynman', 'Thomas Edison'],
  },
  INFJ: {
    code: 'INFJ',
    temperament: 'NF',
    title: { id: 'Pembaca Makna', en: 'Meaning Reader' },
    summary: {
      id: 'Mencari makna dan memikirkan arah hidup orang lain.',
      en: 'Looks for meaning and thinks about where people are heading.',
    },
    strengths: {
      id: 'Berwawasan jauh ke depan, peka pada dinamika batin orang lain, dan berdedikasi pada prinsip.',
      en: 'Foresighted, perceptive of unspoken human dynamics, and deeply committed to guiding principles.',
    },
    growthEdge: {
      id: 'Menetapkan batas energi yang realistis dan menguji firasat terhadap fakta lapangan yang konkret.',
      en: 'Setting realistic personal boundaries and grounding intuitive impressions in concrete reality.',
    },
    famous: ['Nelson Mandela', 'Martin Luther King Jr.', 'Eleanor Roosevelt'],
  },
  INFP: {
    code: 'INFP',
    temperament: 'NF',
    title: { id: 'Penjaga Nilai', en: 'Value Keeper' },
    summary: {
      id: 'Berpegang pada nilai pribadi dan kaya imajinasi.',
      en: 'Holds to personal values and has a rich imagination.',
    },
    strengths: {
      id: 'Autentik, empatik secara mendalam, dan mampu mengungkapkan nuansa batin secara kreatif.',
      en: 'Authentic, deeply empathetic, and gifted at expressing subtle human experience creatively.',
    },
    growthEdge: {
      id: 'Tidak menghindari keputusan praktis atau umpan balik tegas demi menjaga ketenangan batin semata.',
      en: 'Engaging with practical structure and candid critique rather than retreating when conflict arises.',
    },
    famous: ['Vincent van Gogh', 'J.R.R. Tolkien', 'Virginia Woolf'],
  },
  ENFJ: {
    code: 'ENFJ',
    temperament: 'NF',
    title: { id: 'Pengembang Manusia', en: 'People Developer' },
    summary: {
      id: 'Peka pada suasana dan mendorong orang berkembang.',
      en: 'Reads the room and helps people grow.',
    },
    strengths: {
      id: 'Komunikatif, mampu menyatukan kelompok yang beragam, dan antusias mengangkat potensi orang lain.',
      en: 'Articulate, able to unite diverse groups, and energised by helping others reach their potential.',
    },
    growthEdge: {
      id: 'Memastikan kebutuhan diri sendiri tidak terabaikan saat terlalu sibuk merawat harmoni sekitar.',
      en: 'Making space for personal needs and objective critique alongside caring for group harmony.',
    },
    famous: ['Maya Angelou', 'Oprah Winfrey', 'Abraham Maslow'],
  },
  ENFP: {
    code: 'ENFP',
    temperament: 'NF',
    title: { id: 'Penghubung Kemungkinan', en: 'Possibility Connector' },
    summary: {
      id: 'Antusias pada ide dan orang baru.',
      en: 'Enthusiastic about new ideas and people.',
    },
    strengths: {
      id: 'Hangat, imajinatif, dan mampu menularkan semangat saat memulai inisiatif bersama.',
      en: 'Warm, imaginative, and contagious in rallying people around fresh possibilities.',
    },
    growthEdge: {
      id: 'Membangun rutinitas ringan agar antusiasme awal tetap bertahan sampai tahap penyelesaian.',
      en: 'Building light, steady routines so early enthusiasm carries cleanly into finished work.',
    },
    famous: ['Robin Williams', 'Mark Twain', 'Dr. Seuss'],
  },
  ISTJ: {
    code: 'ISTJ',
    temperament: 'SJ',
    title: { id: 'Penjaga Ketertiban', en: 'Order Keeper' },
    summary: {
      id: 'Teliti, konsisten, dan menepati janji.',
      en: 'Careful, consistent and keeps commitments.',
    },
    strengths: {
      id: 'Andal, cermat menjaga akurasi fakta, dan tenang menghadapi tugas berstandar tinggi.',
      en: 'Dependable, rigorous with factual accuracy, and steady under exacting responsibilities.',
    },
    growthEdge: {
      id: 'Memberi kelonggaran ketika perubahan tak terduga menuntut metode baru di luar prosedur baku.',
      en: 'Staying open to unfamiliar methods when changing circumstances outgrow established rules.',
    },
    famous: ['Denzel Washington', 'Natalie Portman', 'Warren Buffett'],
  },
  ISFJ: {
    code: 'ISFJ',
    temperament: 'SJ',
    title: { id: 'Perawat Setia', en: 'Loyal Carer' },
    summary: {
      id: 'Perhatian pada kebutuhan nyata orang terdekat.',
      en: 'Attentive to the practical needs of people close by.',
    },
    strengths: {
      id: 'Peka pada detail kecil yang membuat orang nyaman, setia, dan bekerja dengan tekun tanpa banyak sorotan.',
      en: 'Attentive to thoughtful practical details, loyal, and quietly tireless in supporting others.',
    },
    growthEdge: {
      id: 'Berani berkata tidak secara lugas ketika beban tanggung jawab sudah melampaui batas wajar.',
      en: 'Speaking up directly when obligations pile up rather than absorbing every burden silently.',
    },
    famous: ['Beyoncé', 'Selena Gomez', 'Rosa Parks'],
  },
  ESTJ: {
    code: 'ESTJ',
    temperament: 'SJ',
    title: { id: 'Manajer Operasional', en: 'Operational Manager' },
    summary: {
      id: 'Menyukai aturan jelas dan pekerjaan yang tuntas.',
      en: 'Likes clear rules and finished work.',
    },
    strengths: {
      id: 'Terorganisir, lugas dalam koordinasi, dan mampu menjaga standar kualitas secara konsisten.',
      en: 'Organised, direct in coordination, and reliable at upholding clear operational standards.',
    },
    growthEdge: {
      id: 'Mengakomodasi cara kerja yang berbeda selama tujuannya tetap tercapai.',
      en: 'Allowing room for differing work styles when they still lead to sound outcomes.',
    },
    famous: ['Frank Sinatra', 'Vince Lombardi', 'Judy Sheindlin'],
  },
  ESFJ: {
    code: 'ESFJ',
    temperament: 'SJ',
    title: { id: 'Tuan Rumah', en: 'Host' },
    summary: {
      id: 'Menjaga kebersamaan dan sigap membantu.',
      en: 'Keeps the group together and is ready to help.',
    },
    strengths: {
      id: 'Ramah, peka terhadap norma sosial dan tradisi, serta aktif memastikan semua orang merasa dilibatkan.',
      en: 'Gracious, attuned to shared traditions and social cues, and proactive in making everyone feel included.',
    },
    growthEdge: {
      id: 'Tidak menilai diri semata dari persetujuan orang lain dan tetap tenang saat konflik tak terhindarkan.',
      en: 'Separating self-worth from universal approval and staying grounded when disagreement is necessary.',
    },
    famous: ['Taylor Swift', 'Jennifer Garner', 'Sally Field'],
  },
  ISTP: {
    code: 'ISTP',
    temperament: 'SP',
    title: { id: 'Pemecah Masalah Tenang', en: 'Calm Troubleshooter' },
    summary: {
      id: 'Praktis, tenang, dan belajar dengan mencoba.',
      en: 'Practical, calm and learns by doing.',
    },
    strengths: {
      id: 'Dingin di situasi mendesak, cekatan memahami cara kerja alat atau sistem, dan hemat kata.',
      en: 'Composed under pressure, intuitive with mechanics and systems, and economical with words.',
    },
    growthEdge: {
      id: 'Mengomunikasikan niat dan rencana lebih sering agar orang terdekat tidak merasa berjarak.',
      en: 'Sharing intentions and plans aloud more often so collaborators are not left guessing.',
    },
    famous: ['Bruce Lee', 'Amelia Earhart', 'Steve McQueen'],
  },
  ISFP: {
    code: 'ISFP',
    temperament: 'SP',
    title: { id: 'Seniman Rasa', en: 'Sensory Artist' },
    summary: {
      id: 'Peka pada keindahan dan mengikuti nilai sendiri.',
      en: 'Sensitive to beauty and follows personal values.',
    },
    strengths: {
      id: 'Hadir penuh di momen kini, memiliki selera estetika alami, dan lembut namun teguh pada prinsip.',
      en: 'Present in the moment, naturally attuned to aesthetics, and gentle yet firm on personal values.',
    },
    growthEdge: {
      id: 'Menyiapkan perencanaan jangka menengah agar ruang ekspresi tetap terlindungi.',
      en: 'Building light long-range planning so creative freedom stays supported.',
    },
    famous: ['David Bowie', 'Frida Kahlo', 'Bob Dylan'],
  },
  ESTP: {
    code: 'ESTP',
    temperament: 'SP',
    title: { id: 'Pelaku Cepat', en: 'Quick Mover' },
    summary: {
      id: 'Tanggap pada situasi dan berani bertindak.',
      en: 'Responds fast to situations and is willing to act.',
    },
    strengths: {
      id: 'Realistis, cepat membaca peluang di lapangan, dan energik memecahkan kebuntuan.',
      en: 'Pragmatic, quick to read live opportunities, and energetic at breaking through deadlocks.',
    },
    growthEdge: {
      id: 'Menimbang dampak jangka panjang sebelum mengambil risiko besar secara spontan.',
      en: 'Pausing to weigh longer-term consequences before leaping into high-stakes action.',
    },
    famous: ['Madonna', 'Ernest Hemingway', 'Eddie Murphy'],
  },
  ESFP: {
    code: 'ESFP',
    temperament: 'SP',
    title: { id: 'Penyemangat', en: 'Energizer' },
    summary: {
      id: 'Hangat, spontan, dan menikmati momen.',
      en: 'Warm, spontaneous and enjoys the moment.',
    },
    strengths: {
      id: 'Menghidupkan suasana, praktis membantu secara langsung, dan mudah membangun keakraban.',
      en: 'Brings warmth to any room, offers immediate practical help, and builds rapport effortlessly.',
    },
    growthEdge: {
      id: 'Menyisihkan waktu untuk refleksi dan komitmen jangka panjang meski terasa kurang seru.',
      en: 'Making time for quiet reflection and long-term commitments even when they feel less immediate.',
    },
    famous: ['Elvis Presley', 'Adele', 'Jamie Oliver'],
  },
};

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
    name: { id: 'Ekstrover', en: 'Extraversion' },
    desc: { id: 'Energi dari luar: orang dan aktivitas.', en: 'Energy from outside: people and activity.' },
  },
  I: {
    name: { id: 'Introver', en: 'Introversion' },
    desc: { id: 'Energi dari dalam: ketenangan dan refleksi.', en: 'Energy from within: quiet and reflection.' },
  },
  S: {
    name: { id: 'Pengindraan', en: 'Sensing' },
    desc: { id: 'Percaya fakta dan detail nyata.', en: 'Trusts facts and concrete detail.' },
  },
  N: {
    name: { id: 'Intuisi', en: 'Intuition' },
    desc: { id: 'Tertarik pada pola dan kemungkinan.', en: 'Drawn to patterns and possibilities.' },
  },
  T: {
    name: { id: 'Pemikiran', en: 'Thinking' },
    desc: { id: 'Memutuskan dengan logika.', en: 'Decides by logic.' },
  },
  F: {
    name: { id: 'Perasaan', en: 'Feeling' },
    desc: { id: 'Memutuskan dengan nilai dan dampak pada orang.', en: 'Decides by values and effect on people.' },
  },
  J: {
    name: { id: 'Terencana', en: 'Judging' },
    desc: { id: 'Menyukai rencana dan kepastian.', en: 'Likes plans and closure.' },
  },
  P: {
    name: { id: 'Fleksibel', en: 'Perceiving' },
    desc: { id: 'Menyukai keluwesan dan pilihan terbuka.', en: 'Likes flexibility and open options.' },
  },
};

export const UI_COPY = {
  id: {
    brandSub: 'Tipe 16',
    nav: {
      home: 'Beranda',
      quiz: 'Tes',
      browse: '16 Tipe',
      functions: 'Fungsi',
      compatibility: 'Kecocokan',
      result: 'Hasilmu',
    },
    home: {
      eyebrow: 'Monograf Tipologi Kepribadian',
      title: 'Kenali pola pikirmu dalam 16 pertanyaan',
      lead: 'Tipe empat huruf, rincian tiap huruf, dan susunan fungsi kognitif. Tambah satu pertanyaan hanya kalau ada yang seri.',
      start: 'Mulai tes',
      resume: 'Lanjutkan tes',
      browse: 'Jelajahi 16 tipe',
      studyNote: 'Jelajahi perkiraan kecocokan antartipe secara interaktif dari matriks 16×16.',
    },
    about: {
      heading: 'Tentang kami',
      p1: 'YZ merujuk pada Yuqa Zette, seorang otodidak dan eksperimentalis tipologi MBTI yang beralih mengajar kelas-kelas kecil dengan metode yang sudah mapan, menghubungkannya dengan keseharian: diri sendiri, hubungan antarmanusia, dan pengambilan keputusan.',
      p2: 'Bersama YZ School of MBTI dan tim, jelajahi optimasi MBTI, mulai dari mengenali tipe orang lain hingga menyelami pencerahan diri.',
      igPrefix: 'Gabung di sini: ',
      igLabel: 'instagram.com/yuqazette',
      email: 'yuqazette@hotmail.com',
      copyEmail: 'Salin surel',
      emailCopied: 'Surel tersalin',
    },
    quiz: {
      up: 'Agak atas',
      eq: 'Seimbang',
      down: 'Agak bawah',
      strongTop: 'Sangat atas',
      strongBottom: 'Sangat bawah',
      back: 'Kembali',
      home: 'Beranda',
      tiebreaker: 'Pertanyaan penentu seri',
      tiebreakerDesc: 'Skor pasangan ini tepat imbang 50 / 50 pada 16 pertanyaan awal. Pilih kecenderungan yang lebih terasa alami.',
      keyboardHint: 'Pintasan papan ketik: angka 1–5 untuk memilih, Backspace untuk kembali.',
    },
    profile: {
      res: 'Tipemu',
      view: 'Profil tipe',
      letters: 'Rincian huruf',
      funcs: 'Fungsi kognitif',
      fnote: 'Susunan ini diturunkan dari empat hurufmu menurut teori tipe, tidak diukur langsung oleh tes.',
      roles: ['Dominan', 'Pendukung', 'Tersier', 'Inferior'],
      strengths: 'Kekuatan utama',
      growthEdge: 'Ruang bertumbuh',
      famous: 'Tokoh yang sering dikaitkan',
      pnote: 'Tebakan komunitas dari wawancara dan biografi, bukan hasil tes mereka. Sering diperdebatkan.',
      near: 'Pasangan huruf yang tipis. Baca juga:',
      copy: 'Salin hasil',
      copied: 'Hasil tersalin',
      copyLink: 'Salin tautan profil',
      linkCopied: 'Tautan tersalin',
      downloadCard: 'Unduh kartu (.png)',
      cardDownloaded: 'Kartu tipemu diunduh',
      print: 'Cetak / PDF',
      retake: 'Ulangi tes',
      checkCompatibility: 'Cek kecocokan tipe ini',
      backResult: 'Kembali ke hasilmu',
      equilibrium: 'Titik imbang 50%',
      dominantVsInferior: 'Sumbu Dominan ↔ Inferior',
      auxiliaryVsTertiary: 'Sumbu Pendukung ↔ Tersier',
    },
    browse: {
      title: 'Jelajahi 16 tipe',
      subtitle: 'Pilih kelompok temperamen, saring fungsi kognitif, atau cari tipe, arketipe, maupun tokoh.',
      all: 'Semua',
      filterByFn: 'Saring fungsi dominan/pendukung:',
      anyFn: 'Semua fungsi',
      searchPlaceholder: 'Cari kode (INTJ), arketipe, atau tokoh...',
      noMatches: 'Tidak ada tipe yang cocok dengan pencarianmu.',
      resetFilters: 'Atur ulang penyaring',
    },
    functions: {
      title: 'Delapan Fungsi Kognitif',
      subtitle: 'Dalam tipologi Jungian, tiap tipe memadukan fungsi persepsi (S/N) dan fungsi penilaian (T/F) dengan arah ekstrovert atau introvert.',
      judging: 'Fungsi Penilaian (Keputusan)',
      perceiving: 'Fungsi Persepsi (Informasi)',
      domIn: 'Dominan pada',
      auxIn: 'Pendukung pada',
      axisPairs: 'Pasangan Sumbu Berlawanan',
      axisPairsNote: 'Setiap fungsi selalu berpasangan dengan kutub lawannya dalam susunan kognitif seseorang.',
    },
    compatibility: {
      title: 'Kecocokan Kognitif',
      subtitle: 'Model kecocokan berbasis fungsi kognitif untuk menimbang kesamaan, komplementaritas, dan potensi gesekan antartipe.',
      modeStudio: 'Studio Pasangan',
      modeMatrix: 'Matriks 16×16',
      primaryType: 'Tipe Utama',
      partnerType: 'Pasangan',
      useMyResult: 'Gunakan hasilku',
      swap: 'Tukar',
      sameType: 'Tipe sama',
      openProfile: 'Buka profil',
      filterAll: 'Semua',
      filterTop: 'Istimewa & Tinggi (85+)',
      filterMid: 'Kuat & Sedang (75–84)',
      filterDev: 'Perkembangan & Menantang (<75)',
      sortHigh: 'Tertinggi dulu',
      sortLow: 'Terendah dulu',
      sortGroup: 'Urut kode',
      sharedLetters: 'Kesamaan huruf',
      sharedFuncs: 'Fungsi bersama',
      mirrorBridges: 'Pasangan fungsi cermin',
      axisNotes: 'Dinamika sumbu & susunan fungsi',
      same: 'Selaras',
      different: 'Berlawanan kutub',
      spectrumTitle: 'Peringkat Kecocokan',
      spectrumHint: 'Ketuk baris untuk menguji pasangan di atas, atau buka profil lengkapnya.',
      matrixHint: 'Ketuk sel mana saja pada matriks 16×16 untuk membukanya di Studio Pasangan.',
      mirrorPairsHeading: '8 Pasangan Cermin (94%)',
      dimensionsHeading: 'Dimensi & Arsitektur Model',
      levelsHeading: 'Tingkat Kecocokan',
      principlesHeading: 'Prinsip Desain',
      modelDetailsToggle: 'Metodologi & Prinsip Model',
      noMatches: 'Tidak ada tipe di rentang filter ini.',
    },
  },
  en: {
    brandSub: '16 Types',
    nav: {
      home: 'Home',
      quiz: 'Assessment',
      browse: '16 Types',
      functions: 'Functions',
      compatibility: 'Compatibility',
      result: 'Your Result',
    },
    home: {
      eyebrow: 'Personality Typology Monograph',
      title: 'See your thinking pattern in 16 questions',
      lead: 'A four-letter type, a breakdown of each letter and your cognitive function stack. One extra question only if something ties.',
      start: 'Start the test',
      resume: 'Resume test',
      browse: 'Explore the 16 types',
      studyNote: 'Test any two types interactively across the 16×16 compatibility matrix.',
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
      letters: 'Letter breakdown',
      funcs: 'Cognitive functions',
      fnote: 'This stack is derived from your four letters using type theory. The test does not measure it directly.',
      roles: ['Dominant', 'Auxiliary', 'Tertiary', 'Inferior'],
      strengths: 'Core strengths',
      growthEdge: 'Growth edge',
      famous: 'People often linked to this type',
      pnote: 'Community guesses from interviews and biographies, not their test results. Often disputed.',
      near: 'A letter pair is close. Also read:',
      copy: 'Copy result',
      copied: 'Result copied',
      copyLink: 'Copy profile link',
      linkCopied: 'Link copied',
      downloadCard: 'Download card (.png)',
      cardDownloaded: 'Type card downloaded',
      print: 'Print / PDF',
      retake: 'Retake test',
      checkCompatibility: 'Explore compatibility',
      backResult: 'Back to your result',
      equilibrium: '50% midpoint',
      dominantVsInferior: 'Dominant ↔ Inferior Axis',
      auxiliaryVsTertiary: 'Auxiliary ↔ Tertiary Axis',
    },
    browse: {
      title: 'Explore the 16 types',
      subtitle: 'Filter by temperament group, cognitive function, or search by code, archetype, or figure.',
      all: 'All',
      filterByFn: 'Filter by dominant or auxiliary function:',
      anyFn: 'All functions',
      searchPlaceholder: 'Search code (INTJ), archetype, or figure...',
      noMatches: 'No types match your current search and filters.',
      resetFilters: 'Reset filters',
    },
    functions: {
      title: 'Eight Cognitive Functions',
      subtitle: 'In Jungian typology, each type pairs a perceiving function (S/N) and a judging function (T/F) oriented either outward or inward.',
      judging: 'Judging Functions (Decision-Making)',
      perceiving: 'Perceiving Functions (Information)',
      domIn: 'Dominant in',
      auxIn: 'Auxiliary in',
      axisPairs: 'Opposing Axis Pairs',
      axisPairsNote: 'Each function always travels alongside its opposite pole inside a person’s cognitive stack.',
    },
    compatibility: {
      title: 'Cognitive Compatibility',
      subtitle: 'A cognitive-function-based compatibility model measuring similarity, complementarity, and potential friction between MBTI types.',
      modeStudio: 'Pair Studio',
      modeMatrix: '16×16 Matrix',
      primaryType: 'Primary Type',
      partnerType: 'Match With',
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
      axisNotes: 'Pair dichotomy & cognitive stack dynamic',
      same: 'Aligned',
      different: 'Opposite poles',
      spectrumTitle: 'Compatibility Spectrum',
      spectrumHint: 'Tap any row to load that pairing above, or jump straight to its full profile.',
      matrixHint: 'Tap any cell in the 16×16 chart to inspect that pair in Pair Studio.',
      mirrorPairsHeading: '8 Mirror Pairs (94%)',
      dimensionsHeading: 'Dimensions & Scoring Model',
      levelsHeading: 'Compatibility Levels',
      principlesHeading: 'Design Principles',
      modelDetailsToggle: 'Model Methodology & Principles',
      noMatches: 'No types in this filter range.',
    },
  },
} as const;
