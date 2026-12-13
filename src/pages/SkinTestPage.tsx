import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Droplets, HeartPulse, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { SKIN_TEST_DISCLAIMER, SKIN_TEST_GOVERNORATES, SKIN_TEST_QUESTIONS, SKIN_TYPE_DESCRIPTIONS, SKIN_TYPE_LABELS, formatPhone, getNextQuestion, isValidLeadName, isValidPhone } from '../data/skinTest';
import { calculateSkinTestResult } from '../lib/skinTestScoring';
import { getSkinRecommendations } from '../lib/skinTestRecommendations';

const API_ERROR = 'تعذر تسجيل بياناتك الآن. تحققي من الاتصال وحاولي مرة أخرى.';
const PRIMARY_TYPE_LABELS: Record<string, string> = { normal: 'عادية', oily: 'دهنية', dry: 'جافة', combination: 'مختلطة' };

export const SkinTestPage: React.FC = () => {
  const [step, setStep] = useState<'lead' | 'quiz' | 'result'>('lead');
  const [lead, setLead] = useState({ name: '', whatsapp: '+967', governorate: '' });
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [questionId, setQuestionId] = useState('after-washing');
  const [history, setHistory] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [leadReference, setLeadReference] = useState<{ leadId: string; rowNumber: number } | null>(null);
  const sentResultRef = useRef<string | null>(null);
  const result = useMemo(() => calculateSkinTestResult(answers), [answers]);
  const recommendations = useMemo(() => getSkinRecommendations(PRODUCTS, result), [result]);
  const question = SKIN_TEST_QUESTIONS.find((item) => item.id === questionId) || SKIN_TEST_QUESTIONS[0];

  const updateLead = (key: keyof typeof lead, value: string) => setLead((current) => ({ ...current, [key]: value }));

  async function registerLead(event: React.FormEvent) {
    event.preventDefault();
    setError('');
    if (!isValidLeadName(lead.name)) return setError('اكتبي اسمك بشكل صحيح، ويمكنك كتابة الاسم الأول فقط.');
    if (!isValidPhone(lead.whatsapp)) return setError('أدخلي رقم واتساب صحيحاً مع رمز الدولة.');
    if (!lead.governorate) return setError('اختاري المحافظة للمتابعة.');
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/skin-test/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: lead.name.trim(), whatsapp: formatPhone(lead.whatsapp), governorate: lead.governorate }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.success) throw new Error(body.error || API_ERROR);
      if (typeof body.leadId !== 'string' || !Number.isInteger(body.rowNumber) || body.rowNumber <= 1) throw new Error(API_ERROR);
      setLeadReference({ leadId: body.leadId, rowNumber: body.rowNumber });
      setStep('quiz');
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : API_ERROR);
    } finally { setIsSubmitting(false); }
  }

  function chooseAnswer(optionId: string) {
    const nextAnswers = { ...answers, [question.id]: optionId };
    setAnswers(nextAnswers);
    const next = getNextQuestion(Object.keys(nextAnswers), calculateSkinTestResult(nextAnswers).scores);
    if (next) { setHistory((current) => [...current, question.id]); setQuestionId(next.id); }
    else setStep('result');
  }

  function goBack() {
    const previous = history[history.length - 1];
    if (!previous) return;
    setHistory((current) => current.slice(0, -1));
    setQuestionId(previous);
  }

  useEffect(() => {
    if (step !== 'result' || !leadReference || sentResultRef.current === leadReference.leadId) return;
    const resultLabel = PRIMARY_TYPE_LABELS[result.primaryType];
    if (!resultLabel) return;
    sentResultRef.current = leadReference.leadId;
    void fetch('/api/skin-test/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update', leadId: leadReference.leadId, rowNumber: leadReference.rowNumber, result: resultLabel }),
    }).then(async (response) => {
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.success) throw new Error(body.error || 'تعذر حفظ النتيجة في بيانات وِد.');
    }).catch((updateError) => {
      sentResultRef.current = null;
      setError(updateError instanceof Error ? updateError.message : 'تعذر حفظ النتيجة في بيانات وِد.');
    });
  }, [leadReference, result.primaryType, step]);

  if (step === 'lead') return (
    <section className="min-h-screen bg-brand-cream px-4 py-10 sm:py-16" dir="rtl">
      <div className="mx-auto max-w-xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-brand-text-muted hover:text-brand-blue"><ArrowRight size={17} /> العودة إلى متجر وِد</Link>
        <div className="mt-6 overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-brand-border">
          <div className="bg-brand-blue px-6 py-8 text-white sm:px-10"><Sparkles className="mb-3" size={30} /><h1 className="text-2xl font-black sm:text-3xl">اكتشفي نوع بشرتك مع وِد</h1><p className="mt-3 text-sm leading-7 text-white/90">أجيبي عن مجموعة أسئلة بسيطة، واكتشفي نوع بشرتك وخصائصها واحتياجاتها، وتعرّفي على المنتجات المناسبة لها.</p></div>
          <form onSubmit={registerLead} className="space-y-5 p-6 sm:p-10">
            <div><label className="mb-2 block text-sm font-bold">أدخلي اسمك واللقب</label><input value={lead.name} onChange={(e) => updateLead('name', e.target.value)} className="w-full rounded-2xl border border-brand-border bg-brand-bg px-4 py-3 outline-none focus:border-brand-blue" placeholder="مثال: سارة محمد" /></div>
            <div><label className="mb-2 block text-sm font-bold">رقم واتساب مع رمز الدولة</label><input dir="ltr" inputMode="tel" value={lead.whatsapp} onChange={(e) => updateLead('whatsapp', e.target.value)} className="w-full rounded-2xl border border-brand-border bg-brand-bg px-4 py-3 text-left outline-none focus:border-brand-blue" placeholder="+9677XXXXXXXX" /></div>
            <div><label className="mb-2 block text-sm font-bold">المحافظة</label><select value={lead.governorate} onChange={(e) => updateLead('governorate', e.target.value)} className="w-full rounded-2xl border border-brand-border bg-brand-bg px-4 py-3 outline-none focus:border-brand-blue"><option value="">اختاري المحافظة</option>{SKIN_TEST_GOVERNORATES.map((governorate) => <option key={governorate}>{governorate}</option>)}</select><p className="mt-2 text-xs text-brand-text-muted">صنعاء تشمل أمانة العاصمة وضواحي صنعاء.</p></div>
            <p className="text-xs leading-6 text-brand-text-muted">نستخدم بياناتك لإدارة الاختبار وتمكين فريق وِد من التواصل معك بخصوص نتيجتك والعناية المناسبة.</p>
            {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p>}
            <button disabled={isSubmitting} className="w-full rounded-2xl bg-brand-blue px-5 py-4 font-black text-white transition hover:bg-brand-blue-dark disabled:cursor-wait disabled:opacity-60">{isSubmitting ? 'جارٍ تسجيل بياناتك…' : 'ابدئي اختبار بشرتك مجاناً'}</button>
          </form>
        </div>
      </div>
    </section>
  );

  if (step === 'quiz') return (
    <section className="min-h-screen bg-brand-cream px-4 py-10" dir="rtl"><div className="mx-auto max-w-xl"><div className="mb-6 flex items-center justify-between"><span className="text-sm font-black text-brand-text">اختبار وِد</span><span className="text-xs font-bold text-brand-text-muted">السؤال {Object.keys(answers).length + 1} من 5 كحد أقصى</span></div><div className="mb-6 h-2 overflow-hidden rounded-full bg-brand-gray-light"><div className="h-full rounded-full bg-brand-blue transition-all" style={{ width: `${Math.min(100, ((Object.keys(answers).length + 1) / 5) * 100)}%` }} /></div><div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-brand-border sm:p-10"><p className="mb-3 text-sm font-bold text-brand-blue">اختاري إجابة واحدة</p><h1 className="text-xl font-black leading-9 sm:text-2xl">{question.title}</h1>{question.description && <p className="mt-2 text-sm text-brand-text-muted">{question.description}</p>}<div className="mt-7 space-y-3">{question.options.map((option) => <button key={option.id} onClick={() => chooseAnswer(option.id)} className="flex w-full items-center justify-between rounded-2xl border border-brand-border bg-brand-bg px-4 py-4 text-right text-sm font-bold transition hover:border-brand-blue hover:bg-brand-blue/10"><span>{option.label}</span><ArrowLeft size={17} className="shrink-0 text-brand-blue" /></button>)}</div><div className="mt-6 flex justify-between"><button disabled={!history.length} onClick={goBack} className="inline-flex items-center gap-2 text-sm font-bold text-brand-text-muted disabled:opacity-40"><ArrowRight size={16} /> السابق</button><button onClick={() => { setStep('result'); }} className="text-sm font-bold text-brand-text-muted">عرض تقدير أولي</button></div></div></div></section>
  );

  const label = SKIN_TYPE_LABELS[result.primaryType];
  return <section className="min-h-screen bg-brand-cream px-4 py-10" dir="rtl"><div className="mx-auto max-w-4xl"><div className="mb-6 flex items-center justify-between"><Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-brand-text-muted"><ArrowRight size={17} /> متجر وِد</Link><span className="rounded-full bg-brand-blue/15 px-3 py-1 text-xs font-black text-brand-text">نتيجة إرشادية</span></div><div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-brand-border sm:p-10"><div className="flex flex-col gap-5 sm:flex-row sm:items-center"><div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-blue text-white"><Droplets size={30} /></div><div><p className="text-sm font-bold text-brand-text-muted">نتيجتك الأولية</p><h1 className="mt-1 text-2xl font-black sm:text-3xl">بشرتك {label}</h1><p className="mt-2 leading-7 text-brand-text-muted">{SKIN_TYPE_DESCRIPTIONS[result.primaryType]}</p></div></div>{(result.sensitivity || result.dehydration) && <div className="mt-6 grid gap-3 sm:grid-cols-2">{result.sensitivity && <div className="rounded-2xl bg-brand-pink-light p-4"><p className="font-black">قابلية للتهيج</p><p className="mt-1 text-sm leading-6 text-brand-text-muted">قد تستفيد بشرتك من إدخال المنتجات تدريجياً واختبارها على مساحة صغيرة.</p></div>}{result.dehydration && <div className="rounded-2xl bg-brand-bg p-4"><p className="font-black">احتياج للترطيب</p><p className="mt-1 text-sm leading-6 text-brand-text-muted">ركزي على الترطيب اللطيف ودعم حاجز البشرة، خصوصاً بعد التنظيف.</p></div>}</div>}<div className="mt-7 grid gap-4 sm:grid-cols-3"><div className="rounded-2xl bg-brand-bg p-4"><HeartPulse className="mb-2 text-brand-blue" size={20} /><p className="font-black">احتياجات عامة</p><p className="mt-1 text-sm leading-6 text-brand-text-muted">تنظيف لطيف، ترطيب مناسب، ومراقبة استجابة البشرة.</p></div><div className="rounded-2xl bg-brand-bg p-4"><Sparkles className="mb-2 text-brand-blue" size={20} /><p className="font-black">يفضل تجنبه</p><p className="mt-1 text-sm leading-6 text-brand-text-muted">الفرك القاسي وتغيير عدة منتجات دفعة واحدة.</p></div><div className="rounded-2xl bg-brand-bg p-4"><CheckCircle2 className="mb-2 text-brand-blue" size={20} /><p className="font-black">درجة الثقة</p><p className="mt-1 text-sm leading-6 text-brand-text-muted">{result.confidence} — {result.isPreliminary ? 'تقدير أولي بسبب قصر الاختبار.' : 'متسقة مع إجاباتك الحالية.'}</p></div></div></div><h2 className="mt-10 text-xl font-black">منتجات وِد التي قد تناسب إجاباتك</h2>{recommendations.length ? <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{recommendations.map(({ product, reason }) => <Link key={product.id} to={`/products/${product.id}`} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-border transition hover:-translate-y-0.5"><img src={product.images[0]} alt={product.nameAr} className="aspect-square w-full object-cover" /><div className="p-3"><h3 className="line-clamp-2 text-sm font-black">{product.nameAr}</h3><p className="mt-2 line-clamp-3 text-[11px] leading-5 text-brand-text-muted">{reason}</p><p className="mt-2 text-sm font-black text-brand-blue">{product.price.toLocaleString()} ر.ي</p></div></Link>)}</div> : <p className="mt-4 rounded-2xl bg-white p-5 text-sm text-brand-text-muted">لم نجد ترشيحات موثوقة وفق التصنيف الحالي للكتالوج.</p>}<p className="mt-8 text-xs leading-6 text-brand-text-muted">{SKIN_TEST_DISCLAIMER}</p><Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-brand-blue px-5 py-3 text-sm font-black text-white"><ArrowRight size={17} /> العودة إلى متجر وِد</Link></div></section>;
};
