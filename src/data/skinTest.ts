import { Product, SkinType } from '../types';

export type SkinTestAnswer = string;

export interface SkinTestOption {
  id: string;
  label: string;
  hint?: string;
  scores?: Partial<Record<SkinType, number>>;
  dehydration?: number;
  sensitivity?: number;
}

export interface SkinTestQuestion {
  id: string;
  title: string;
  description?: string;
  options: SkinTestOption[];
}

export const SKIN_TEST_GOVERNORATES = [
  'أبين', 'عدن', 'البيضاء', 'الحديدة', 'الجوف', 'المحويت', 'المهرة', 'عمران', 'ذمار',
  'حضرموت', 'حجة', 'إب', 'لحج', 'مأرب', 'ريمة', 'صعدة', 'صنعاء', 'شبوة', 'سقطرى', 'تعز', 'الضالع',
] as const;

export const SKIN_TEST_QUESTIONS: SkinTestQuestion[] = [
  {
    id: 'after-washing',
    title: 'بعد غسل وجهك بمنتج لطيف وتركه دون كريم، كيف تشعرين؟',
    description: 'اختاري الشعور الأقرب لبشرتك غالباً.',
    options: [
      { id: 'tight', label: 'أشعر بشد أو جفاف واضح', scores: { dry: 3 }, dehydration: 2 },
      { id: 'comfortable', label: 'مريحة ومتوازنة', scores: { normal: 2 } },
      { id: 'shiny', label: 'تبدأ باللمعان أو تبدو دهنية', scores: { oily: 3 } },
      { id: 'mixed', label: 'الخدان مرتاحان لكن منطقة الأنف والجبهة مختلفة', scores: { combination: 3 } },
      { id: 'unknown', label: 'لا أعرف', scores: { normal: 0 } },
    ],
  },
  {
    id: 'day-shine',
    title: 'بعد مرور عدة ساعات من اليوم، ماذا تلاحظين؟',
    options: [
      { id: 'all-shine', label: 'لمعان أو زيوت في معظم الوجه', scores: { oily: 3 } },
      { id: 't-zone-shine', label: 'لمعان في الجبهة والأنف والذقن فقط', scores: { combination: 3 } },
      { id: 'little-shine', label: 'لمعان بسيط ومتوازن', scores: { normal: 2 } },
      { id: 'no-shine', label: 'لا يوجد لمعان وأشعر أحياناً بالجفاف', scores: { dry: 2 }, dehydration: 1 },
      { id: 'unknown', label: 'لا أستطيع التحديد', scores: { normal: 0 } },
    ],
  },
  {
    id: 'face-zones',
    title: 'كيف تختلف مناطق وجهك عن بعضها؟',
    options: [
      { id: 'same-oily', label: 'معظم الوجه دهني أو لامع', scores: { oily: 3 } },
      { id: 't-zone', label: 'الأنف والجبهة دهنيان والخدان أقل دهنية', scores: { combination: 3 } },
      { id: 'cheeks-dry', label: 'الخدان يميلان للجفاف ومعظم الوجه غير لامع', scores: { dry: 2 } },
      { id: 'same-balanced', label: 'معظم الوجه متوازن ومتقارب', scores: { normal: 2 } },
      { id: 'unknown', label: 'لا أعرف', scores: { normal: 0 } },
    ],
  },
  {
    id: 'tightness',
    title: 'كم مرة تشعرين بالشد أو القشور خلال الأسبوع؟',
    options: [
      { id: 'often', label: 'غالباً، خصوصاً بعد الغسل', scores: { dry: 3 }, dehydration: 2 },
      { id: 'sometimes', label: 'أحياناً فقط', scores: { dry: 1, normal: 1 }, dehydration: 1 },
      { id: 'rarely', label: 'نادراً', scores: { normal: 1 } },
      { id: 'never', label: 'لا أشعر بذلك', scores: { oily: 1, combination: 1 } },
    ],
  },
  {
    id: 'sensitivity',
    title: 'كيف تتفاعل بشرتك مع المنتجات الجديدة أو تغيّر الجو؟',
    options: [
      { id: 'frequent', label: 'تحمر أو تلسع أو تتهيج بسهولة', sensitivity: 3 },
      { id: 'occasional', label: 'يحدث ذلك أحياناً', sensitivity: 2 },
      { id: 'rare', label: 'نادراً ما يحدث', sensitivity: 0 },
      { id: 'unknown', label: 'لا أعرف', sensitivity: 0 },
    ],
  },
];

export const SKIN_TYPE_LABELS: Record<Exclude<SkinType, 'sensitive' | 'all'>, string> = {
  normal: 'العادية',
  oily: 'الدهنية',
  dry: 'الجافة',
  combination: 'المختلطة',
};

export const SKIN_TYPE_DESCRIPTIONS: Record<Exclude<SkinType, 'sensitive' | 'all'>, string> = {
  normal: 'تبدو متوازنة غالباً من حيث الدهون والراحة بعد التنظيف.',
  oily: 'تميل لإفراز الدهون واللمعان في مناطق واسعة من الوجه.',
  dry: 'تميل للشعور بالشد أو الجفاف وتحتاج دعماً مستمراً للحاجز.',
  combination: 'تجمع بين لمعان أو دهون في منطقة الوسط وجفاف أو توازن أكبر في الخدين.',
};

export const SKIN_TEST_DISCLAIMER = 'هذه نتيجة إرشادية أولية وليست تشخيصاً طبياً، وقد تتغير حالة البشرة مع الطقس والعناية والمنتجات.';

export function getQuestion(id: string): SkinTestQuestion | undefined {
  return SKIN_TEST_QUESTIONS.find((question) => question.id === id);
}

export function getNextQuestion(answeredIds: string[], scores: Record<string, number>): SkinTestQuestion | undefined {
  const remaining = SKIN_TEST_QUESTIONS.filter((question) => !answeredIds.includes(question.id));
  if (!remaining.length || answeredIds.length >= 5) return undefined;
  if (answeredIds.length === 0) return getQuestion('after-washing');

  const currentBest = Object.entries(scores)
    .filter(([key]) => ['dry', 'oily', 'combination', 'normal'].includes(key))
    .sort((a, b) => b[1] - a[1])[0]?.[0];
  const preferred = currentBest === 'oily' ? ['day-shine', 'face-zones']
    : currentBest === 'dry' ? ['tightness', 'face-zones']
      : currentBest === 'combination' ? ['face-zones', 'day-shine']
        : ['day-shine', 'face-zones'];

  const nextPreferred = preferred.map(getQuestion).find((question) => question && !answeredIds.includes(question.id));
  if (nextPreferred) return nextPreferred;
  if (!answeredIds.includes('sensitivity')) return getQuestion('sensitivity');
  return remaining[0];
}

export function formatPhone(input: string): string {
  const digits = input.replace(/[^\d]/g, '');
  return `+${digits}`;
}

export function isValidPhone(input: string): boolean {
  const digits = input.replace(/[^\d]/g, '');
  return /^[1-9]\d{7,14}$/.test(digits);
}

export function isValidLeadName(name: string): boolean {
  return name.trim().length >= 2 && /\p{L}/u.test(name);
}

export function getInitialScores(): Record<string, number> {
  return { dry: 0, oily: 0, combination: 0, normal: 0 };
}

export function applyAnswer(scores: Record<string, number>, question: SkinTestQuestion, optionId: string) {
  const option = question.options.find((candidate) => candidate.id === optionId);
  if (!option) return { scores, sensitivity: 0, dehydration: 0 };
  const next = { ...scores };
  Object.entries(option.scores || {}).forEach(([type, value]) => { next[type] = (next[type] || 0) + (value || 0); });
  return { scores: next, sensitivity: option.sensitivity || 0, dehydration: option.dehydration || 0 };
}
