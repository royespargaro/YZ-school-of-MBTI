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
      id: 'Ahli strategi konseptual dan pemikir mandiri yang tertarik pada sistem, prinsip dasar, dan keutuhan gagasan. Mereka menghargai ketepatan logika, penguasaan jangka panjang, dan pemecahan masalah yang mendalam.',
    },
    drive: {
      en: 'Competence, mastery, and coherent models',
      id: 'Kompetensi, penguasaan, dan model yang utuh',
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
      id: 'Pencari makna yang berfokus pada potensi manusia, keautentikan diri, dan bagaimana nilai membentuk relasi serta budaya. Mereka membaca lapisan terdalam untuk memadukan wawasan dengan empati dan tujuan.',
    },
    drive: {
      en: 'Purpose, authenticity, and human growth',
      id: 'Makna, keautentikan, dan pertumbuhan manusia',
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
      id: 'Penjaga yang teguh dan menghargai keandalan, preseden teruji, serta struktur jelas agar komunitas tetap aman dan berjalan baik. Mereka memikul tanggung jawab dengan sungguh-sungguh dan membangun kepercayaan lewat konsistensi.',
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
      id: 'Improvisator praktis yang peka terhadap situasi sekitar, keterampilan langsung, dan sigap bertindak pada momen kini. Mereka belajar lewat praktik nyata dan membawa ketangkasan serta energi ke situasi langsung.',
    },
    drive: {
      en: 'Freedom, craft, and vivid direct experience',
      id: 'Kebebasan, penguasaan karya, dan pengalaman langsung yang hidup',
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
    famous: ['Isaac Newton', 'Nikola Tesla', 'Friedrich Nietzsche', 'Hannibal Barca', 'Christopher Nolan'],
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
    famous: ['Albert Einstein', 'Charles Darwin', 'Socrates', 'René Descartes', 'Bill Gates'],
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
    famous: ['Julius Caesar', 'Napoleon Bonaparte', 'Margaret Thatcher', 'Steve Jobs'],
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
    famous: ['Leonardo da Vinci', 'Benjamin Franklin', 'Thomas Edison', 'Mark Twain', 'Richard Feynman'],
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
    famous: ['Nelson Mandela', 'Martin Luther King Jr.', 'Mahatma Gandhi', 'Joan of Arc', 'Carl Jung'],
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
    famous: ['William Shakespeare', 'J.R.R. Tolkien', 'Vincent van Gogh', 'Princess Diana', 'Hayao Miyazaki'],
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
    famous: ['Barack Obama', 'Oprah Winfrey', 'Maya Angelou', 'Mikhail Gorbachev', 'Pope John Paul II'],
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
    famous: ['Robin Williams', 'Walt Disney', 'Oscar Wilde', 'Anne Frank', 'Quentin Tarantino'],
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
    famous: ['George Washington', 'Queen Elizabeth II', 'Warren Buffett', 'Angela Merkel', 'George Orwell'],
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
    famous: ['Mother Teresa', 'Rosa Parks', 'Queen Victoria', 'Keanu Reeves', 'Audrey Hepburn'],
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
    famous: ['Dwight D. Eisenhower', 'Henry Ford', 'John D. Rockefeller', 'Lyndon B. Johnson', 'Michelle Obama'],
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
    famous: ['Taylor Swift', 'Bill Clinton', 'Jennifer Lopez', 'Desmond Tutu', 'Sam Walton'],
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
    famous: ['Bruce Lee', 'Miyamoto Musashi', 'Amelia Earhart', 'Clint Eastwood', 'Michael Jordan'],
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
    famous: ['Frida Kahlo', 'Michael Jackson', 'Bob Dylan', 'Audrey Hepburn', 'Rihanna'],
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
    famous: ['Theodore Roosevelt', 'Ernest Hemingway', 'Madonna', 'Winston Churchill', 'Genghis Khan', 'Alexander the Great'],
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
    title: { id: 'Pengindraan', en: 'Sensing' },
    pair: ['Si', 'Se'],
    keyDifference: {
      id: 'Si menambatkan persepsi masa kini pada pengalaman yang tersimpan; Se menyelam langsung ke data indrawi dan momentum saat ini.',
      en: 'Si anchors present perception against stored personal precedent; Se immerses directly in live sensory data and immediate physical impact.',
    },
  },
  {
    id: 'thinking',
    category: 'Judging',
    title: { id: 'Pemikiran', en: 'Thinking' },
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

export const OPPOSING_AXIS_PAIRS: readonly {
  pair: readonly [FunctionCode, FunctionCode];
  family: { id: string; en: string };
  note: { id: string; en: string };
}[] = [
  {
    pair: ['Ni', 'Se'],
    family: {
      id: 'Poros Persepsi · Intisari vs Momen Kini',
      en: 'Perception Axis · Convergence vs Live Detail',
    },
    note: {
      id: 'Ni menyaring pola ke depan untuk satu visi jangka panjang, sedangkan Se menyerap fakta indrawi dan aksi langsung di saat ini.',
      en: 'Ni narrows patterns toward one long-range trajectory, while Se gathers immediate sensory reality and live momentum.',
    },
  },
  {
    pair: ['Ne', 'Si'],
    family: {
      id: 'Poros Persepsi · Kemungkinan vs Preseden',
      en: 'Perception Axis · Possibilities vs Precedent',
    },
    note: {
      id: 'Ne memperluas gagasan ke banyak percabangan baru, sedangkan Si menambatkan persepsi pada memori dan pengalaman yang teruji.',
      en: 'Ne branches ideas into new alternatives, while Si anchors perception to stored memory and proven precedent.',
    },
  },
  {
    pair: ['Ti', 'Fe'],
    family: {
      id: 'Poros Penilaian · Logika Batin vs Harmoni Sosial',
      en: 'Judgment Axis · Inner Logic vs Shared Harmony',
    },
    note: {
      id: 'Ti menguji konsistensi prinsip di dalam kepala, sedangkan Fe membaca iklim sosial dan menyelaraskan keputusan dengan kelompok.',
      en: 'Ti tests principles for internal consistency, while Fe reads the social climate and aligns choices with shared cohesion.',
    },
  },
  {
    pair: ['Te', 'Fi'],
    family: {
      id: 'Poros Penilaian · Efektivitas Luar vs Nurani Pribadi',
      en: 'Judgment Axis · External Order vs Personal Values',
    },
    note: {
      id: 'Te menata sistem dan hasil terukur di dunia luar, sedangkan Fi menjaga keselarasan batin dengan nilai pribadi.',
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
      eyebrow: 'Monograf Tipologi Kepribadian',
      title: 'Kenali pola pikirmu dalam 16 pertanyaan',
      lead: 'Tipe empat huruf, rincian tiap huruf, dan susunan fungsi kognitif. Tambah satu pertanyaan hanya kalau ada yang seri.',
      start: 'Mulai tes',
      resume: 'Lanjutkan tes',
      seeResult: 'Lihat hasilmu',
      browse: 'Jelajahi 16 tipe',
      benefitsAria: 'Yang kamu dapatkan',
      benefits: [
        'Tipemu dan seberapa kuat kecenderungannya',
        'Susunan fungsi kognitifmu',
        'Kecocokanmu dengan tipe lain',
      ],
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
      letters: 'Empat hurufmu',
      funcs: 'Susunan fungsi kognitif',
      stackHint: 'Ketuk fungsi untuk ringkasan cepat',
      fnote: 'Diturunkan dari empat hurufmu menurut teori tipe. Tes ini tidak mengukurnya secara langsung.',
      roles: ['Dominan', 'Pendukung', 'Tersier', 'Inferior'],
      lean: {
        close: 'Hampir imbang',
        moderate: 'Cenderung sedang',
        strong: 'Cenderung kuat',
      },
      strengths: 'Kekuatan utama',
      growthEdge: 'Ruang bertumbuh',
      bestMatches: 'Kecocokan terbaikmu',
      bestMatchesHint: 'Peringkat ini bersifat eksploratif, bukan prediksi kualitas hubungan.',
      checkCompatibility: 'Cek kecocokan',
      readFullProfile: 'Baca profil lengkap tipemu',
      famous: 'Tokoh yang sering dikaitkan',
      pnote: 'Perkiraan komunitas berdasarkan jejak publik, bukan hasil tes terverifikasi. Banyak atribusi diperdebatkan; gunakan sebagai ilustrasi, bukan fakta.',
      near: 'Kecenderungan tipis pada sumbu ini. Bandingkan juga dengan tipe terdekat:',
      shareCard: 'Bagikan kartu',
      cardShared: 'Kartu siap dibagikan',
      copyLink: 'Salin tautan',
      linkCopied: 'Tautan tersalin',
      cardDownloaded: 'Kartu tipemu diunduh',
      retake: 'Ulangi tes',
      retakeConfirm: 'Ketuk lagi untuk menghapus hasilmu',
      disclaimer: 'Indikator 16 pertanyaan untuk refleksi diri, bukan asesmen resmi atau klinis.',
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
      subtitle: 'Jelajahi kelompok temperamen berdasarkan kecenderungan berpikir dan mengambil keputusan, atau cari kode, arketipe, tokoh, dan fungsi.',
      all: 'Semua',
      filterGroupAria: 'Saring kelompok temperamen',
      searchPlaceholder: 'Cari kode (INTJ), arketipe, tokoh, atau fungsi (Ni)...',
      clearSearch: 'Hapus pencarian',
      searchResultsLabel: 'Hasil pencarian',
      coreDrive: 'Dorongan inti',
      oftenStrongAt: 'Sering unggul di',
      youBadge: 'Kamu',
      noMatches: 'Tidak ada tipe yang cocok dengan pencarianmu.',
      resetFilters: 'Atur ulang penyaring',
    },
    functions: {
      title: 'Pelajari',
      subtitle: 'Delapan fungsi kognitif Jungian: bagaimana tipe menyerap informasi (persepsi) dan mengambil keputusan (penilaian).',
      parentPerceiving: 'Persepsi',
      parentJudging: 'Penilaian',
      introvertedTag: 'Introvert',
      extravertedTag: 'Ekstrovert',
      asksLabel: 'Pertanyaan inti',
      looksLikeLabel: 'Tampak seperti',
      keyDifferenceLabel: 'Perbedaan utama',
      domIn: 'Dominan pada',
      auxIn: 'Pendukung pada',
      opposingStackHeading: 'Bagaimana fungsi saling berlawanan dalam susunanmu',
      opposingStackIntro: 'Dalam teori tipe, keempat posisi dalam susunan membentuk dua poros berpasangan antara kutub introvert dan ekstrovert.',
    },
    compatibility: {
      title: 'Eksplorasi Kecocokan',
      subtitle: 'Indeks eksploratif berbasis teori tipe untuk membandingkan pola antartipe. Bukan ukuran ilmiah kecocokan atau prediksi keberhasilan hubungan.',
      modeAria: 'Mode tampilan kecocokan',
      modeStudio: 'Studio Pasangan',
      modeMatrix: 'Matriks 16×16',
      primaryType: 'Tipe Utama',
      compareHeading: 'Bandingkan dengan tipe lain',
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
      spectrumHint: 'Ketuk baris untuk membandingkan di atas, atau buka profil lengkapnya.',
      matrixHint: 'Ketuk sel mana saja pada matriks 16×16 untuk membukanya di Studio Pasangan.',
      mirrorPairsHeading: '8 Pasangan Cermin (94%)',
      dimensionsHeading: 'Dimensi & Arsitektur Model',
      levelsHeading: 'Tingkat Kecocokan',
      principlesHeading: 'Prinsip Desain',
      modelDetailsToggle: 'Metodologi & Prinsip Model',
      noMatches: 'Tidak ada tipe di rentang filter ini.',
      reasonSharedDom: 'Berbagi fungsi dominan yang sama',
      reasonMirror: 'Pasangan cermin di keempat keluarga fungsi',
      relationMirror: 'Cermin',
      relationShared: 'Sama',
      relationDifferent: 'Berbeda',
      tableRole: 'Posisi',
      tableRelation: 'Relasi',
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
      axisNotes: 'Pair dichotomy & cognitive stack dynamic',
      same: 'Aligned',
      different: 'Opposite poles',
      spectrumTitle: 'Compatibility Rankings',
      spectrumHint: 'Tap any row to load that pair above, or open its full profile.',
      matrixHint: 'Tap any cell in the 16×16 chart to inspect that pair in Pair Studio.',
      mirrorPairsHeading: '8 Mirror Pairs (94%)',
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

