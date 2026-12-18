import React, { useEffect, useMemo, useState } from 'react';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data';
import { fetchProductAvailability } from '../lib/productAvailability';
import { useNavigate } from 'react-router-dom';

const RAW = 'https://raw.githubusercontent.com/harby774411-max/-/main/';

export const Home: React.FC = () => {
  const [availability, setAvailability] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  useEffect(() => { fetchProductAvailability(PRODUCTS.map(p => p.id)).then(setAvailability); }, []);
  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? PRODUCTS.filter(p => `${p.nameAr} ${p.nameEn} ${p.descriptionAr}`.toLowerCase().includes(q)) : PRODUCTS;
  }, [query]);
  const featuredBundles = useMemo(() => PRODUCTS.filter(product => product.category === 'bundles'), []);
  const remainingProducts = useMemo(() => filteredProducts.filter(product => product.category !== 'bundles'), [filteredProducts]);
  const handleSearch = (value: string) => { setQuery(value); if (value.trim() === '8899') navigate('/admin/login'); };
  useEffect(() => { const onSearch = (event: Event) => handleSearch((event as CustomEvent<string>).detail || ''); window.addEventListener('wad:search', onSearch); return () => window.removeEventListener('wad:search', onSearch); }, []);
  return <div className="bg-brand-cream min-h-screen pt-20" dir="rtl">
    <header className="max-w-6xl mx-auto px-4 pt-4">
      <div className="overflow-hidden rounded-3xl border border-brand-border bg-white shadow-sm">
        <img src={`${RAW}banner.webp.webp`} alt="وِد — قـد الثقة" className="w-full h-auto object-contain" />
      </div>
    </header>
    <main id="products-section" className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-7 rounded-3xl border border-brand-border bg-white p-5 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6"><div><p className="text-sm font-black text-brand-blue">WUD Free Skin Type Test</p><h2 className="mt-1 text-xl font-black">محتارة أي منتج يناسب بشرتك؟</h2><p className="mt-1 text-sm leading-6 text-brand-text-muted">اختبري نوع بشرتك مجاناً في دقائق، واحصلي على ترشيحات من منتجات وِد الفعلية.</p></div><button onClick={() => navigate('/skin-test')} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-blue px-5 py-3 text-sm font-black text-white hover:bg-brand-blue-dark sm:mt-0 sm:w-auto"><Sparkles size={17} /> اختبري نوع بشرتك مجاناً</button></div>
      {!query.trim() && <section className="mb-10" aria-labelledby="featured-bundles-title">
        <div className="mb-5"><p className="text-brand-blue font-bold text-sm">اختيارات وِد المتكاملة</p><h1 id="featured-bundles-title" className="text-2xl sm:text-3xl font-black text-brand-text">الباقات الثلاث</h1><p className="mt-1 text-sm text-brand-text-muted">شاهدي سعر كل باقة واختاري روتينك المتكامل قبل بقية المنتجات.</p></div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">{featuredBundles.map(product => <ProductCard key={product.id} product={product} isAvailable={availability[product.id] ?? product.stock > 0} />)}</div>
      </section>}
      <div className="mb-5"><p className="text-brand-blue font-bold text-sm">مختارات وِد</p><h2 className="text-2xl sm:text-3xl font-black text-brand-text">بقية المنتجات</h2></div>
      <p className="text-xs font-bold text-brand-text-muted mb-3">{remainingProducts.length} منتجات</p>
      <div className="grid grid-cols-2 gap-3 sm:gap-5">{remainingProducts.map(product => <ProductCard key={product.id} product={product} isAvailable={availability[product.id] ?? product.stock > 0} />)}</div>
      {remainingProducts.length === 0 && <div className="bg-white rounded-2xl p-8 text-center font-bold">لا توجد منتجات مطابقة للبحث.</div>}
    </main>
    <section className="max-w-6xl mx-auto px-4 pb-10"><div className="rounded-3xl bg-brand-blue text-white p-6 sm:p-8 flex flex-col sm:flex-row gap-4 items-center justify-between text-center sm:text-right"><div><h2 className="text-xl font-black">تحتاجين مساعدة في اختيار المنتج؟</h2><p className="text-white/80 text-sm mt-1">فريق وِد جاهز لمساعدتك عبر واتساب.</p></div><a href="https://wa.me/967781272125" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white text-brand-blue rounded-2xl px-5 py-3 font-black text-sm"><MessageCircle size={18} /> تواصلي معنا</a></div><a href="tel:+967781272125" className="flex items-center justify-center gap-2 mt-4 text-brand-text font-bold text-sm"><Phone size={16} /> +967781272125</a></section>
  </div>;
};
