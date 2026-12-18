import { Product, Category, Coupon } from './types';

const RAW = 'https://raw.githubusercontent.com/harby774411-max/-/main';
const image = (file: string) => `${RAW}/${file}`;

export const CATEGORIES: Category[] = [{ id: 'all', nameAr: 'كل المنتجات', nameEn: 'All Products', icon: 'Sparkles', description: 'منتجات وِد المختارة بعناية' }];
export const SKIN_TYPES = [
  { id: 'all', nameAr: 'جميع أنواع البشرة' }, { id: 'dry', nameAr: 'البشرة الجافة' },
  { id: 'oily', nameAr: 'البشرة الدهنية' }, { id: 'combination', nameAr: 'البشرة المختلطة' },
  { id: 'sensitive', nameAr: 'البشرة الحساسة' }, { id: 'normal', nameAr: 'البشرة العادية' },
];
export const SKIN_GOALS = [{ id: 'all', nameAr: 'جميع الأهداف' }, { id: 'glow', nameAr: 'النضارة' }, { id: 'hydration', nameAr: 'الترطيب' }, { id: 'whitening', nameAr: 'توحيد اللون' }, { id: 'cleansing', nameAr: 'التنقية' }];
export const YEMEN_GOVERNORATES = [
  { id: 'sanaa', nameAr: 'صنعاء (أمانة العاصمة)', fee: 0, note: 'توصيل قياسي مجاني خلال 12-24 ساعة', expressAvailable: true },
  { id: 'sanaa_rural', nameAr: 'ضواحي صنعاء', fee: 1500, note: 'خلال 12-24 ساعة', expressAvailable: false },
  { id: 'other', nameAr: 'محافظة أخرى', fee: 3000, note: 'عبر شركات النقل المعتمدة', expressAvailable: false },
];
export const WED_ROUTINES = [];
export const SKIN_ROUTINES = [];
export const FAQS = [];
export const INITIAL_COUPONS: Coupon[] = [];

const product = (p: Omit<Product, 'images' | 'imageUrl' | 'rating' | 'stock' | 'reviewsCount'> & { file: string; available?: boolean }): Product => ({
  ...p,
  imageUrl: image(p.file),
  images: [image(p.file)],
  stock: p.available === false ? 0 : 1,
  published: true,
  rating: 0,
  reviewsCount: 0,
});

export const PRODUCTS: Product[] = [
  product({
    id: 'laroche-effaclar', productId: 'laroche-effaclar', slug: 'laroche-effaclar', sku: 'WAD-001',
    nameAr: 'غسول لاروش بوزيه إيفاكلار المنقي للوجه', nameEn: 'La Roche-Posay Effaclar Purifying Foaming Gel',
    shortDescriptionAr: 'غسول لطيف للبشرة الدهنية والمختلطة والحساسة المعرضة للحبوب.',
    descriptionAr: 'ينظف الشوائب واللمعان الدهني الزائد بلطف دون تجفيف البشرة أو التسبب بتهيجها.',
    usageAr: 'رغّمي كمية صغيرة بالماء بين اليدين، دلكي الوجه برفق صباحاً ومساءً ثم اشطفيه جيداً.',
    skinTypes: ['oily', 'combination', 'sensitive'], skinType: 'oily', concern: 'الزيوت والحبوب والمسام', goal: 'cleansing', step: 'cleanser', category: 'cleansers', price: 12900, priceBefore: null, file: 'laroche-effaclar.webp',
    benefits: ['تنظيف الشوائب', 'تقليل مظهر اللمعان الدهني'], ingredientsAr: 'زنك PCA المنقي ومياه لاروش بوزيه الحرارية المهدئة، وخالٍ من الصابون والكحول.', ingredientsEn: 'AQUA / WATER • SODIUM LAURETH SULFATE • DECYL GLUCOSIDE • GLYCERIN • SODIUM CHLORIDE • COCO-BETAINE • SALICYLIC ACID • PEG-150 PENTAERYTHRITYL TETRASTEARATE • PEG-6 CAPRYLIC/CAPRIC GLYCERIDES • ZINC GLUCONATE • SODIUM HYDROXIDE • CAPRYLOYL SALICYLIC ACID • TETRASODIUM EDTA • CITRIC ACID • MENTHOL • POLYQUATERNIUM-47 • HEXYLENE GLYCOL • SODIUM BENZOATE', precautionsAr: 'للاستخدام الخارجي فقط، وأوقفي الاستخدام عند التهيج.'
  }),
  product({
    id: 'snow-white-spot-gel', productId: 'snow-white-spot-gel', slug: 'snow-white-spot-gel', sku: 'WAD-002',
    nameAr: 'جل سنو وايت سبوت غلو للتفتيح', nameEn: 'Secret Key Snow White Spot Gel',
    shortDescriptionAr: 'جل خفيف للعناية بمظهر التصبغات وآثار البقع.',
    descriptionAr: 'يساعد على تفتيح التصبغات الداكنة وآثار البقع وتوحيد لون الوجه والرقبة والركب والأكواع والمناطق الحساسة الخارجية بأمان دون كورتيزون.',
    usageAr: 'ضعي كمية مناسبة صباحاً ومساءً على بشرة نظيفة وجافة ودلكي حتى الامتصاص. يُنصح باختبار الحساسية واستخدام واقي الشمس نهاراً.',
    skinTypes: ['all'], skinType: 'all', concern: 'التصبغات وآثار البقع وتفاوت اللون', goal: 'whitening', step: 'treatment', category: 'serums', price: 11900, priceBefore: null, file: 'snow-white-spot-gel.webp',
    benefits: ['العناية بمظهر التصبغات', 'توحيد مظهر اللون'], ingredientsAr: 'النياسيناميد (فيتامين B3)، مستخلصات نباتية مهدئة، وعوامل ترطيب وتفتيح لطيفة.', precautionsAr: 'للاستخدام الخارجي فقط، وتجنبي ملامسة العينين.'
  }),
  product({
    id: 'anua-77-toner', productId: 'anua-77-toner', slug: 'anua-77-toner', sku: 'WAD-003',
    nameAr: 'تونر أنوا 77% بخلاصة الهارت ليف المهدئ', nameEn: 'Anua Heartleaf 77% Soothing Toner',
    shortDescriptionAr: 'تونر مهدئ للبشرة الحساسة والمتهيجة والدهنية والمختلطة.',
    descriptionAr: 'يخفف الشعور بالشد والوخز بعد الغسول، ويهدئ الاحمرار والحبوب الصغيرة ويساعد على إعادة التوازن المائي للبشرة.',
    usageAr: 'وزعيه باليد بلطف على الوجه والرقبة صباحاً ومساءً بعد الغسول مباشرة قبل السيروم أو المرطب.',
    skinTypes: ['sensitive', 'oily', 'combination'], skinType: 'sensitive', concern: 'الاحمرار والتهيج والحبوب الصغيرة', goal: 'hydration', step: 'treatment', category: 'serums', price: 13600, priceBefore: null, file: 'anua-77-toner.webp',
    benefits: ['تهدئة البشرة', 'دعم التوازن المائي'], ingredientsAr: 'مستخلص أوراق القلب (Heartleaf) بتركيز 77%، البانثينول، ومستخلص السنتيلا.', ingredientsEn: 'Houttuynia Cordata Flower/Leaf/Stem Water • Water • 1,2-Hexanediol • Glycerin • Betaine • Butylene Glycol • Isopentyldiol • Panthenol • Acrylates/C10-30 Alkyl Acrylate Crosspolymer • Disodium EDTA • Tromethamine • Centella Asiatica Extract • Arctium Lappa Root Extract • Phellinus Linteus Extract • Portulaca Oleracea Extract • Chamomilla Recutita (Matricaria) Flower Extract • Vitex Agnus-Castus Extract • Sodium Hyaluronate • Hydroxypropyltrimonium Hyaluronate • Hydrolyzed Hyaluronic Acid • Sodium Acetylated Hyaluronate • Hyaluronic Acid • Sodium Hyaluronate Crosspolymer • Potassium Hyaluronate', precautionsAr: 'اختبري الحساسية قبل الاستخدام الأول.'
  }),
  product({
    id: 'anua-80-ampoule', productId: 'anua-80-ampoule', slug: 'anua-80-ampoule', sku: 'WAD-004',
    nameAr: 'أمبولة أنوا 80% المهدئة والمرممة', nameEn: 'Anua Heartleaf 80% Moisture Soothing Ampoule',
    shortDescriptionAr: 'أمبولة مهدئة لجميع أنواع البشرة، خاصة الحساسة والمتهيجة.',
    descriptionAr: 'تهدئ الاحمرار والتهيج الفوري، وترمم حاجز البشرة الضعيف وتعيد توازن الترطيب العميق دون ثقل دهني.',
    usageAr: 'ضعي 3 قطرات صباحاً ومساءً على بشرة نظيفة بعد الغسول أو التونر، ووزعيها بالطبطبة ثم ضعي المرطب.',
    skinTypes: ['all'], skinType: 'all', concern: 'الاحمرار والتهيج وضعف حاجز البشرة', goal: 'barrier_repair', step: 'serum', category: 'serums', price: 14900, priceBefore: null, file: 'anua-80-ampoule.webp',
    benefits: ['تهدئة الاحمرار', 'دعم ترميم الحاجز'], ingredientsAr: 'مستخلص أوراق القلب (Heartleaf) بتركيز 80%، البانثينول، وحمض الهيالورونيك.', ingredientsEn: 'Houttuynia Cordata Flower/Leaf/Stem Water (80%) • Butylene Glycol • Glycerin • 1,2-Hexanediol • Sodium Hyaluronate • Bifida Ferment Lysate • Cocoa Extract • Poria Cocos Extract • Water • Betaine • Panthenol • Hydroxyethylcellulose • Ethylhexylglycerin • Tromethamine • Dextrin • Beta-Glucan • Tocopherol • Carbomer', precautionsAr: 'للاستخدام الخارجي فقط.'
  }),
  product({
    id: 'medicube-zero-pore', productId: 'medicube-zero-pore', slug: 'medicube-zero-pore', sku: 'WAD-005',
    nameAr: 'مسحات ميديكوب زيرو بور باد 2.0 لتنظيف وشد المسام', nameEn: 'Medicube Zero Pore Pad 2.0',
    shortDescriptionAr: 'مسحات لتنقية مظهر المسام والرؤوس السوداء وتنعيم الملمس.',
    descriptionAr: 'تذيب الدهون المتراكمة داخل المسام وتنظف الرؤوس السوداء وتقلل مظهر المسام الواسعة بوضوح مع الاستخدام المنتظم.',
    usageAr: 'مرري الجهة البارزة أولاً ثم الجهة الناعمة على بشرة نظيفة 2 إلى 3 مرات أسبوعياً مساءً فقط، ثم اتبعيها بمرطب.',
    skinTypes: ['oily', 'combination'], skinType: 'oily', concern: 'المسام والرؤوس السوداء والدهون', goal: 'cleansing', step: 'treatment', category: 'masks', price: 15800, priceBefore: null, file: 'medicube-zero-pore.webp',
    benefits: ['تنظيف مظهر المسام', 'تنعيم الملمس'], ingredientsAr: 'حمض الساليسيليك (BHA)، أحماض الفواكه اللطيفة (AHA)، ومستخلصات نباتية قابضة للمسام.', ingredientsEn: 'Water • Methylpropanediol • Trometamin • Lactic Acid • Alcohol Denat. • 1,2-Hexanediol • Panthenol • Glycereth-26 • Salicylic Acid • Ammonium Acryloyldimethyltaurate/VP Copolymer • Betaine • Trehalose • Polyglyceryl-10 Laurate • Ethylhexylglycerin • Glycerin • Allantoin • Polyglyceryl-10 Myristate • Disodium EDTA • Butylene Glycol • Sodium Hyaluronate • Betaine Salicylate • Citrus Aurantium Dulcis (Orange) Peel Oil • Citrus Limon (Lemon) Peel Oil • Citrus Grandis (Grapefruit) Peel Oil • Citrus Aurantium Bergamia (Bergamot) Fruit Oil • Rosmarinus Officinalis (Rosemary) Leaf Oil • Eucalyptus Globulus Leaf Oil • Lavandula Angustifolia (Lavender) Oil • Vitis Vinifera (Grape) Fruit Extract • Citrus Aurantifolia (Lime) Fruit Extract • Citrus Limon (Lemon) Fruit Extract • Pyrus Malus (Apple) Fruit Extract • Citrus Aurantium Dulcis (Orange) Fruit Extract • Ethyl Hexanediol • Centella Asiatica Extract • Salix Alba (Willow) Bark Extract • Origanum Vulgare Leaf Extract • Chamaecyparis Obtusa Leaf Extract • Lactobacillus/Soybean Ferment Extract • Cinnamomum Cassia Bark Extract • Scutellaria Baicalensis Root Extract • Portulaca Oleracea Extract • Oenothera Biennis (Evening Primrose) Flower Extract • Pinus Palustris Leaf Extract • Ulmus Davidiana Root Extract • Pueraria Lobata Root Extract • Limonene', precautionsAr: 'يُمنع الاستخدام اليومي لتجنب الجفاف والتهيج.'
  }),
  product({
    id: 'cerave-hydrating-cleanser', productId: 'cerave-hydrating-cleanser', slug: 'cerave-hydrating-cleanser', sku: 'WAD-006',
    nameAr: 'غسول سيرافي المرطب للوجه', nameEn: 'CeraVe Hydrating Facial Cleanser',
    shortDescriptionAr: 'غسول كريمي لطيف للبشرة العادية إلى الجافة.',
    descriptionAr: 'ينظف البشرة بلطف دون جفاف أو شد، ويحافظ على رطوبة الجلد وحاجزه الواقي من أول غسلة.',
    usageAr: 'دلكيه على بشرة مبللة بالماء الفاتر صباحاً ومساءً ثم اشطفيه جيداً. تركيبته كريمية غير رغوية.',
    skinTypes: ['normal', 'dry'], skinType: 'dry', concern: 'الجفاف والشد وضعف الحاجز', goal: 'hydration', step: 'cleanser', category: 'cleansers', price: 12900, priceBefore: null, file: 'cerave-hydrating-cleanser.webp',
    benefits: ['تنظيف لطيف', 'دعم حاجز البشرة'], ingredientsAr: '3 سيراميدات أساسية وحمض الهيالورونيك بتقنية MVE للترطيب المستمر.', ingredientsEn: 'Aqua / Water / Eau • Glycerin • Cetearyl Alcohol • PEG-40 Stearate • Stearyl Alcohol • Potassium Phosphate • Ceramide NP • Ceramide AP • Ceramide EOP • Carbomer • Glyceryl Stearate • Behentrimonium Methosulfate • Sodium Lauroyl Lactylate • Sodium Hyaluronate • Cholesterol • Phenoxyethanol • Disodium EDTA • Dipotassium Phosphate • Tocopherol • Phytosphingosine • Xanthan Gum • Cetyl Alcohol • Polysorbate 20 • Ethylhexylglycerin', precautionsAr: 'للاستخدام الخارجي فقط.'
  }),
  product({
    id: 'the-ordinary-glycolic', productId: 'the-ordinary-glycolic', slug: 'the-ordinary-glycolic', sku: 'WAD-007',
    nameAr: 'محلول ذا أورديناري بحمض الجليكوليك 7% للتقشير وتوحيد اللون', nameEn: 'The Ordinary Glycolic Acid 7% Exfoliating Toner',
    shortDescriptionAr: 'تقشير كيميائي للبشرة العادية والدهنية والمختلطة لتحسين الملمس وتفاوت اللون.',
    descriptionAr: 'يزيل خلايا الجلد الميتة والقشرة السطحية من رابع استخدام بحد أقصى، ويجدد ملمس البشرة ويوحد لون الوجه والمفاصل تدريجياً.',
    usageAr: 'يُمسح بقطنة مساءً 3 مرات أسبوعياً فقط على بشرة نظيفة وجافة. يُمنع حول العين أو على البشرة الحساسة والمتهيجة، مع استخدام مرطب وواقي شمس نهاراً.',
    skinTypes: ['normal', 'oily', 'combination'], skinType: 'normal', concern: 'التصبغات والملمس والبهتان', goal: 'whitening', step: 'treatment', category: 'serums', price: 14900, priceBefore: null, file: 'the-ordinary-glycolic.webp',
    benefits: ['إزالة القشرة السطحية', 'دعم توحيد اللون'], ingredientsAr: 'حمض الجليكوليك 7% (AHA)، مستخلص فلفل تسمانيا لتقليل التهيج، وأحماض أمينية.', ingredientsEn: 'Aqua (Water) • Glycolic Acid • Rosa Damascena Flower Water • Centaurea Cyanus Flower Water • Aloe Barbadensis Leaf Water • Propanediol • Glycerin • Triethanolamine • Aminomethyl Propanol • Panax Ginseng Root Extract • Tasmannia Lanceolata Fruit/Leaf Extract • Aspartic Acid • Alanine • Glycine • Serine • Valine • Isoleucine • Proline • Threonine • Histidine • Phenylalanine • Glutamic Acid • Arginine • PCA • Sodium PCA • Sodium Lactate • Fructose • Glucose • Sucrose • Urea • Hexyl Nicotinate • Dextrin • Citric Acid • Polysorbate 20 • Gellan Gum • Trisodium Ethylenediamine Disuccinate • Sodium Chloride • Hexylene Glycol • Potassium Sorbate • Sodium Benzoate • 1,2-Hexanediol • Caprylyl Glycol', precautionsAr: 'ممنوع للبشرة الحساسة أو المتهيجة، ويُستخدم معه واقي شمس نهاراً.'
  }),
  product({
    id: 'eucerin-roughness-relief', productId: 'eucerin-roughness-relief', slug: 'eucerin-roughness-relief', sku: 'WAD-008',
    nameAr: 'لوشن يوسيرين باليوريا لتنعيم جلد الوزة والجفاف الشديد', nameEn: 'Eucerin Roughness Relief Lotion',
    shortDescriptionAr: 'لوشن طبي للبشرة الجافة والخشنة، مناسب للوجه والجسم.',
    descriptionAr: 'ينعم نتوءات جلد الوزة (التقرن الشعري) والخشونة والجفاف الشديد، ويدعم ترميم حاجز البشرة بتركيبة خالية من العطور دون انسداد المسام.',
    usageAr: 'ادهنيه يومياً على بشرة نظيفة وجافة أو رطبة قليلاً بعد الاستحمام أو الغسول، مع التدليك بلطف حتى الامتصاص.',
    skinTypes: ['dry'], skinType: 'dry', concern: 'جلد الوزة والخشونة والجفاف الشديد', goal: 'barrier_repair', step: 'moisturizer', category: 'moisturizers', price: 15400, priceBefore: null, file: 'eucerin-roughness-relief.webp',
    benefits: ['تنعيم الخشونة', 'دعم حاجز البشرة'], ingredientsAr: 'اليوريا (Urea)، السيراميدات (Ceramides)، وعوامل الترطيب الطبيعية (NMF).', ingredientsEn: 'Water • Alcohol Denat. • Butylene Glycol Dicaprylate/Dicaprate • C12-15 Alkyl Benzoate • Butyl Methoxydibenzoylmethane • Dibutyl Adipate • Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine • Silica • Ethylhexyl Triazone • Phenylbenzimidazole Sulfonic Acid • Diethylamino Hydroxybenzoyl Hexyl Benzoate • Cetearyl Alcohol • Behenyl Alcohol • Silica Dimethyl Silylate • Copernicia Cerifera Cera • Glycyrrhetinic Acid • Glycyrrhiza Inflata Root Extract • Carnitine • Glycerin • Dimethicone • Xanthan Gum • Carrageenan • Sodium Chloride • Sodium Stearoyl Glutamate • Hydroxypropyl Methylcellulose • Sodium Hydroxide • Trisodium EDTA • Phenoxyethanol • Decylene Glycol • Ethylhexylglycerin • Hydroxyacetophenone', precautionsAr: 'للاستخدام الخارجي فقط.'
  }),
  product({
    id: 'acm-depiwhite-mask', productId: 'acm-depiwhite-mask', slug: 'acm-depiwhite-mask', sku: 'WAD-009',
    nameAr: 'ماسك إيه سي إم ديبيوايت للتفتيح والتقشير', nameEn: 'ACM Dépiwhite Peel-Off Mask',
    shortDescriptionAr: 'ماسك عناية بمظهر التصبغات وتفاوت اللون لجميع أنواع البشرة.',
    descriptionAr: 'يكون طبقة عازلة تساعد على تعزيز امتصاص مواد التفتيح، وإزالة الخلايا المتصبغة وتوحيد مظهر الكلف وبقع الشمس وآثار الحبوب تدريجياً.',
    usageAr: 'افردي طبقة رقيقة على البقع أو الوجه مساءً 2 إلى 3 مرات أسبوعياً، اتركيه ليجف حوالي 30 دقيقة ثم انزعيه بلطف كقناع واحد.',
    skinTypes: ['all'], skinType: 'all', concern: 'الكلف وبقع الشمس وآثار الحبوب', goal: 'whitening', step: 'mask', category: 'masks', price: 15400, priceBefore: null, file: 'acm-depiwhite-mask.webp',
    benefits: ['دعم توحيد اللون', 'العناية بمظهر البقع'], ingredientsAr: 'مركب تفتيح نشط حاصل على براءة اختراع، حمض الكوجيك، ومستخلصات نباتية مثبطة للميلانين.', ingredientsEn: 'Aqua (Water) • Vitis Vinifera (Grape) Seed Oil • Propanediol • Glycerin • Behenyl Alcohol • C12-13 Alkyl Lactate • Hydrogenated Coconut Acid • Propylene Glycol • Glyceryl Stearate SE • Kojic Acid • Potassium Cetyl Phosphate • Magnesium Sulfate • Manganese Sulfate • Lactic Acid • Aluminum Silicate • Ascorbyl Methylsilanol Pectinate • Niacinamide • Reseda Luteola Extract • Arctostaphylos Uva Ursi Leaf Extract • Carum Petroselinum Herb Extract • Tocopherol • Polyacrylate Crosspolymer-6 • 1,2-Hexanediol • Pentylene Glycol • Coco-Caprylate/Caprate • Sodium Acrylate/Sodium Acryloyldimethyl Taurate Copolymer • Isohexadecane • Disodium EDTA • Methylpropanediol • O-Cymen-5-Ol • Hexamidine Diisethionate • Sodium Metabisulfite • Polysorbate 80 • T-Butyl Alcohol • Sorbitan Oleate', precautionsAr: 'يُمنع على الحبوب الملتهبة المفتوحة، ويُلزم واقي الشمس نهاراً.'
  }),
  product({
    id: 'bioderma-sebium', productId: 'bioderma-sebium', slug: 'bioderma-sebium', sku: 'WAD-010',
    nameAr: 'غسول بيوديرما سيبيوم الجل الرغوي المنقي', nameEn: 'Bioderma Sébium Gel Moussant',
    shortDescriptionAr: 'غسول منقٍ للبشرة الدهنية والمختلطة.',
    descriptionAr: 'ينظف المسام بعمق وينظم جودة الإفرازات الدهنية ليساعد على تقليل انسداد المسام وظهور الحبوب والرؤوس السوداء.',
    usageAr: 'طبقيه على بشرة مبللة صباحاً ومساءً، رغّميه بلطف ثم اشطفيه بالماء جيداً.',
    skinTypes: ['oily', 'combination'], skinType: 'oily', concern: 'الزيوت والمسام والحبوب والرؤوس السوداء', goal: 'cleansing', step: 'cleanser', category: 'cleansers', price: 14400, priceBefore: null, file: 'bioderma-sebium.webp',
    benefits: ['تنقية المسام', 'المساعدة على توازن الإفرازات الدهنية'], ingredientsAr: 'مركب Fluidactiv الحصري، كبريتات الزنك، وكبريتات النحاس.', ingredientsEn: 'AQUA/WATER/EAU • SODIUM COCOAMPHOACETATE • SODIUM LAURETH SULFATE • METHYLPROPANEDIOL • DISODIUM EDTA • MANNITOL • XYLITOL • RHAMNOSE • FRUCTOOLIGOSACCHARIDES • ZINC SULFATE • COPPER SULFATE • GINKGO BILOBA LEAF EXTRACT • PEG-90 GLYCERYL ISOSTEARATE • LACTIC ACID • LAURETH-2 • POTASSIUM SORBATE • SODIUM CHLORIDE • PROPYLENE GLYCOL • SODIUM HYDROXIDE • FRAGRANCE (PARFUM)', precautionsAr: 'أوقفي الاستخدام عند التهيج.'
  }),
  product({
    id: 'bundle-bride-brightening', productId: 'bundle-bride-brightening', slug: 'bundle-bride-brightening', sku: 'WAD-B01',
    nameAr: 'باقة التفتيح الشامل وتوحيد اللون (باقة العروس)', nameEn: 'Complete Brightening & Even Tone Bundle',
    shortDescriptionAr: 'ماسك ACM Dépiwhite مع جل Secret Key Snow White.',
    descriptionAr: 'روتين متكامل يجمع العناية بمظهر التصبغات مع التفتيح اليومي لتوحيد لون الوجه والرقبة والمفاصل والمناطق الحساسة الخارجية تدريجياً.',
    usageAr: 'طبقي ماسك ACM مساءً 2–3 مرات أسبوعياً واتركيه 30 دقيقة حتى يجف ثم انزعيه. ضعي جل Snow White يومياً صباحاً ومساءً على المناطق الداكنة مع واقي الشمس نهاراً.',
    skinTypes: ['all'], skinType: 'all', concern: 'التصبغات وتفاوت اللون', goal: 'whitening', step: 'treatment', category: 'bundles', price: 24500, priceBefore: 27300, file: 'bundle-bride-brightening.webp',
    benefits: ['روتين متكامل لتوحيد اللون', 'توفير 2800 ر.ي مقارنة بالشراء المنفصل'], ingredientsAr: 'تجمع مكونات ماسك ACM Dépiwhite وجل Secret Key Snow White.', precautionsAr: 'اختبري الحساسية والتزمي بواقي الشمس نهاراً.'
  }),
  product({
    id: 'bundle-skin-renewal', productId: 'bundle-skin-renewal', slug: 'bundle-skin-renewal', sku: 'WAD-B02',
    nameAr: 'باقة تجديد البشرة وإزالة القشرة والبهتان', nameEn: 'Skin Renewal & Radiance Bundle',
    shortDescriptionAr: 'محلول The Ordinary Glycolic Acid 7% مع أمبولة Anua Heartleaf 80%.',
    descriptionAr: 'تقشير وإزالة القشرة السطحية من رابع استخدام بحد أقصى مع تهدئة وترميم فوري لحاجز البشرة لتخفيف آثار الحبوب والبهتان.',
    usageAr: 'امسحي الوجه بمحلول ذا أورديناري 3 مرات أسبوعياً مساءً بعيداً عن العين، وضعي 3 قطرات من أمبولة أنوا 80% يومياً صباحاً ومساءً مع واقي شمس نهاراً.',
    skinTypes: ['normal', 'oily', 'combination'], skinType: 'normal', concern: 'القشرة والبهتان وآثار الحبوب', goal: 'glow', step: 'treatment', category: 'bundles', price: 26500, priceBefore: 29800, file: 'bundle-skin-renewal.webp',
    benefits: ['تجديد الملمس', 'تهدئة وترطيب الحاجز'], ingredientsAr: 'حمض الجليكوليك 7% مع مستخلص الهارت ليف والبانثينول والهيالورونيك.', precautionsAr: 'ممنوعة للبشرة الحساسة أو المتهيجة، مع الالتزام بواقي الشمس.'
  }),
  product({
    id: 'bundle-pores-oily-skin', productId: 'bundle-pores-oily-skin', slug: 'bundle-pores-oily-skin', sku: 'WAD-B03',
    nameAr: 'باقة المسام الواسعة والبشرة الدهنية', nameEn: 'Pores & Oily Skin Bundle',
    shortDescriptionAr: 'مسحات Medicube Zero Pore Pad 2.0 مع تونر Anua Heartleaf 77%.',
    descriptionAr: 'تنظيف عميق للمسام وإذابة الدهون والرؤوس السوداء مع تهدئة يومية للاحمرار والحبوب الصغيرة دون جفاف.',
    usageAr: 'استخدمي مسحة ميديكوب 2 إلى 3 مرات أسبوعياً فقط مساءً بعد الغسول، وطبقي تونر أنوا 77% يومياً صباحاً ومساءً قبل المرطب.',
    skinTypes: ['oily', 'combination'], skinType: 'oily', concern: 'المسام الواسعة والدهون والرؤوس السوداء', goal: 'cleansing', step: 'treatment', category: 'bundles', price: 25900, priceBefore: 29400, file: 'bundle-pores-oily-skin.webp',
    benefits: ['تنظيف عميق للمسام', 'تهدئة يومية دون جفاف'], ingredientsAr: 'حمض الساليسيليك وأحماض الفواكه اللطيفة مع مستخلص الهارت ليف والبانثينول.', precautionsAr: 'لا تستخدمي المسحات يومياً أو على بشرة متهيجة.'
  }),
];

export const MOCK_PRODUCTS_LIST = PRODUCTS;
export function getCustomProducts(): Product[] { return []; }
export function getPublishedProducts(): Product[] { return PRODUCTS; }
export function findProduct(idOrSlug: string): Product | undefined { return PRODUCTS.find(p => p.id === idOrSlug || p.slug === idOrSlug || p.productId === idOrSlug); }
