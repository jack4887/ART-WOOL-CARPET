import React from 'react';
import { Flame, Sparkles, Compass, ArrowRight, Award, Star, Layers } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from './ProductCard';
import { RugAreasSection } from './RugAreasSection';
import { RugColorsSection } from './RugColorsSection';
import { BlogsSection } from './BlogsSection';
import { GoogleReviewsSection } from './GoogleReviewsSection';

export const FrontPageFeaturedPanels: React.FC = () => {
  const adminCtx = useAdmin();
  const { products } = adminCtx;
  const { setFilterState, setActiveView, setSelectedProductDetail, language } = useStore();

  const bestSellers = products.filter((p) => p.isBestSeller || p.rating >= 4.8).slice(0, 3);
  const newArrivals = products.filter((p) => p.isNewArrival || p.isFeatured).slice(0, 3);

  // Curated collections directly from artwoolcarpet.com/collections (4 rows of 4 = 16 collection items)
  const artWoolCollections = [
    // Line 1
    {
      id: 'mamluk-blue',
      name: language === 'ar' ? 'سجادة مملوك أزرق أورينتال' : 'Mamluk Blue Oriental Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة سجاد مملوكي' : 'Mamluk Collection',
      image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'عقدة يدوية صبغ نباتي' : 'Afghan Hand Knotted • Veg Dye Wool',
      price: '$1,850',
      dimensions: '200 × 300 cm',
      category: 'Persian Carpets',
      query: 'Mamluk'
    },
    {
      id: 'tree-gabbeh',
      name: language === 'ar' ? 'سجادة شجرة غبة الأفقية' : 'Tree Gabbeh Oriental Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة غبة القبلية' : 'Gabbeh Collection',
      image: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'صوف غزني طبيعي' : 'Afghan Hand Knotted • Natural Wool',
      price: '$1,420',
      dimensions: '180 × 270 cm',
      category: 'Wool Carpets',
      query: 'Gabbeh'
    },
    {
      id: 'oriental-tiger',
      name: language === 'ar' ? 'سجادة النمر الأورينتال الفاخرة' : 'Oriental Tiger Animal Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة أورينتال أنيمال' : 'Oriental Animal Collection',
      image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'نقوش النمر والحيوانات' : 'Hand Knotted • Veg Dye Wool',
      price: '$2,100',
      dimensions: '250 × 300 cm',
      category: 'Modern Carpets',
      query: 'Tiger'
    },
    {
      id: 'afghan-kilim',
      name: language === 'ar' ? 'سجادة الكليم الأفغاني التقليدي' : 'Afghan Wool Kilim Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة الكليم الأفغاني' : 'Kilim Collection',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'نسيج كليم مسطح 100%' : '100% Hand-Woven • Traditional Kilim',
      price: '$980',
      dimensions: '150 × 200 cm',
      category: 'Turkish Carpets',
      query: 'Kilim'
    },

    // Line 2
    {
      id: 'khamiyab-runner',
      name: language === 'ar' ? 'مشاية خمياب أفغانية للممرات' : 'Khamiyab Runner Oriental Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة المشايات' : 'All Size Runners Collection',
      image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'مشاية ممرات صوف' : 'Corridor Runner • Veg Dye Wool',
      price: '$1,150',
      dimensions: '80 × 300 cm',
      category: 'Wool Carpets',
      query: 'Runner'
    },
    {
      id: 'chobi-ziegler',
      name: language === 'ar' ? 'سجادة زيلر شوبي النباتية' : 'Chobi Ziegler Floral Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة شوبي زيلر' : 'Chobi Ziegler Collection',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'ألوان نباتية هادئة' : 'Soft Veg Dye • Muted Earth Tones',
      price: '$2,350',
      dimensions: '270 × 360 cm',
      category: 'Persian Carpets',
      query: 'Ziegler'
    },
    {
      id: 'gold-silk-runner',
      name: language === 'ar' ? 'مشاية الحرير والذهب الفاخرة' : 'Gold Silk & Wool Runner Rug',
      collectionName: language === 'ar' ? 'تشكيلة الحرير الفاخر' : 'Luxury Silk Collection',
      image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'حرير طبيعي وصوف' : 'Pure Silk Highlights • High Knot Count',
      price: '$1,780',
      dimensions: '100 × 350 cm',
      category: 'Silk Carpets',
      query: 'Silk'
    },
    {
      id: 'birds-green',
      name: language === 'ar' ? 'سجادة الطيور الخضراء الأورينتال' : 'Birds Green Oriental Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة النباتات والطيور' : 'Birds & Flora Collection',
      image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'نقش نباتي ملكي' : 'Royal Botanical • Hand Knotted',
      price: '$1,920',
      dimensions: '200 × 300 cm',
      category: 'Persian Carpets',
      query: 'Birds'
    },

    // Line 3
    {
      id: 'vintage-herat',
      name: language === 'ar' ? 'سجادة هراة الأفغانية العتيقة' : 'Vintage Afghan Herat Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة هراة التراثية' : 'Herat Heritage Collection',
      image: 'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'صوف عتيق محبوك' : 'Authentic Vintage • Heritage Weave',
      price: '$2,600',
      dimensions: '250 × 350 cm',
      category: 'Vintage Carpets',
      query: 'Herat'
    },
    {
      id: 'antique-kazak',
      name: language === 'ar' ? 'سجادة قزاق الهندسية التراثية' : 'Antique Kazak Geometric Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة قزاق القبلية' : 'Kazak Tribal Collection',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'نقوش قوقازية هندسية' : 'Bold Geometric • Caucasian Motif',
      price: '$1,650',
      dimensions: '170 × 240 cm',
      category: 'Turkish Carpets',
      query: 'Kazak'
    },
    {
      id: 'sultanabad-royal',
      name: language === 'ar' ? 'سجادة سلطان آباد الملكية' : 'Royal Sultanabad Floral Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة سلطان آباد' : 'Sultanabad Royal Collection',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'نقش قصري فاخر' : 'Palace Scale Motif • Veg Dye Wool',
      price: '$3,100',
      dimensions: '300 × 400 cm',
      category: 'Persian Carpets',
      query: 'Sultanabad'
    },
    {
      id: 'tribal-balouch',
      name: language === 'ar' ? 'سجادة البلوش القبلية اليدوية' : 'Afghan Tribal Balouch Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة البلوش القبلية' : 'Balouch Nomad Collection',
      image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'نسيج بدوي أصيل' : 'Authentic Nomad Weave • Natural Dyes',
      price: '$1,290',
      dimensions: '150 × 220 cm',
      category: 'Wool Carpets',
      query: 'Balouch'
    },

    // Line 4
    {
      id: 'round-medallion',
      name: language === 'ar' ? 'سجادة الميدالية الدائرية' : 'Round & Square Medallion Rug',
      collectionName: language === 'ar' ? 'تشكيلة السجاد الدائري والمربع' : 'Square & Round Collection',
      image: 'https://images.unsplash.com/photo-1545232979-fbf5d96a60e4?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'تصميم دائري فاخر' : 'Circular Masterpiece • Hand Knotted',
      price: '$1,550',
      dimensions: '200 × 200 cm',
      category: 'Modern Carpets',
      query: 'Round'
    },
    {
      id: 'large-hall-carpet',
      name: language === 'ar' ? 'سجادة القاعات والمجالس الكبيرة' : 'Large Hall & Dining Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة السجاد الكبير' : 'Large Carpets Collection',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'مقاسات ضخمة للمجالس' : 'Grand Dimensions • Palace Quality',
      price: '$4,200',
      dimensions: '300 × 450 cm',
      category: 'Persian Carpets',
      query: 'Large'
    },
    {
      id: 'veg-dye-ghazni',
      name: language === 'ar' ? 'سجادة صوف غزني الطبيعي' : 'Natural Veg-Dye Ghazni Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة صوف الغزني' : 'Ghazni Wool Collection',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'صوف غزني مغزول يدوياً' : 'Hand-Spun Ghazni Wool • Organic Dyes',
      price: '$1,890',
      dimensions: '200 × 300 cm',
      category: 'Wool Carpets',
      query: 'Ghazni'
    },
    {
      id: 'nomad-flatweave',
      name: language === 'ar' ? 'سجادة الكليم الرحالي الوجهين' : 'Nomad Flatweave Kilim Area Rug',
      collectionName: language === 'ar' ? 'تشكيلة الكليم البدوي' : 'Nomad Flatweave Collection',
      image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'قابل للاستعمال على الوجهين' : 'Double-Sided Reversible • Hand Woven',
      price: '$890',
      dimensions: '160 × 230 cm',
      category: 'Turkish Carpets',
      query: 'Flatweave'
    }
  ];

  const carpetStyles = [
    {
      id: 'persian',
      title: language === 'ar' ? 'السجاد الإيراني الملكي' : 'Persian Imperial',
      subtitle: language === 'ar' ? 'تحف الحرير وصوف الغزني' : 'Silk & Ghazni Wool Masterpieces',
      category: 'Persian Carpets',
      image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'تراث ملكي' : 'Royal Heritage'
    },
    {
      id: 'turkish',
      title: language === 'ar' ? 'سجاد الأناضول العتيق' : 'Anatolian Vintage',
      subtitle: language === 'ar' ? 'سجاد تركي محبوك يدوياً' : 'Turkish Hand-Knotted Traditions',
      category: 'Turkish Carpets',
      image: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'نسيج كلاسيكي' : 'Classic Weave'
    },
    {
      id: 'modern',
      title: language === 'ar' ? 'سجاد مودرن تجريدي' : 'Modern Abstract',
      subtitle: language === 'ar' ? 'فخامة عصرية وملمس ناعم' : 'Contemporary Luxury & Textures',
      category: 'Modern Carpets',
      image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'تصميم عصري' : 'Contemporary'
    },
    {
      id: 'wool',
      title: language === 'ar' ? 'سجاد الصوف الطبيعي' : 'Pure Wool Flooring',
      subtitle: language === 'ar' ? 'راحة فائقة وصوف نيوزيلندي' : 'High-Pile Natural Comfort',
      category: 'Wool Carpets',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      badge: language === 'ar' ? 'صوف طبيعي' : 'Eco Natural'
    }
  ];

  return (
    <div className="space-y-12 my-8 font-sans">
      
      {/* 0. TOP "COLLECTIONS PANEL" - Clean layout, Official Logo, No heavy bg color, No external links, 4 Lines of cards */}
      <section className="bg-stone-50/60 border border-stone-200/90 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden transition-all">
        <div className="space-y-6">
          
          {/* Header Row with Section Title */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
            <div className="flex items-center gap-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                {language === 'ar' ? 'المجموعات' : 'Collections'}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-sky-50 border border-sky-200 text-[#1b4f80] font-extrabold text-[11px] uppercase tracking-wider rounded-full shadow-2xs">
                <Layers className="w-3.5 h-3.5 text-[#1b4f80]" />
                {language === 'ar' ? 'تشكيلات السجاد الحصرية' : 'Exclusive Collections'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveView('storefront');
                  setSelectedProductDetail(null);
                  setFilterState((prev) => ({
                    ...prev,
                    category: 'All',
                    subcategory: 'All',
                    searchQuery: ''
                  }));
                  setTimeout(() => {
                    const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="px-4 py-2 bg-[#1b4f80] hover:bg-[#153e66] text-white text-xs font-bold rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer"
              >
                {language === 'ar' ? 'عرض جميع السجاد' : 'Browse All Carpets'}
              </button>
            </div>
          </div>

          {/* 4 LINES OF CARDS (16 CARDS IN A 4-COLUMN RESPONSIVE GRID) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {artWoolCollections.map((col) => (
              <div
                key={col.id}
                onClick={() => {
                  setActiveView('storefront');
                  setSelectedProductDetail(null);
                  setFilterState((prev) => ({
                    ...prev,
                    searchQuery: col.query,
                    category: 'All',
                    subcategory: 'All'
                  }));
                  setTimeout(() => {
                    const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="group bg-white border border-stone-200/90 rounded-2xl overflow-hidden hover:border-[#1b4f80] transition-all duration-300 shadow-2xs hover:shadow-lg hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-stone-100">
                    <img
                      src={col.image}
                      alt={col.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-transparent to-transparent" />

                    <span className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-md text-[#1b4f80] border border-stone-200 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-2xs">
                      {col.collectionName}
                    </span>

                    <span className="absolute bottom-2.5 left-2.5 right-2.5 bg-stone-900/85 backdrop-blur-sm text-stone-100 text-[10px] font-medium px-2.5 py-1 rounded-md truncate">
                      {col.badge}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <h3 className="font-serif font-bold text-sm text-stone-900 group-hover:text-[#1b4f80] transition-colors line-clamp-1">
                      {col.name}
                    </h3>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[#1b4f80] font-extrabold text-sm">{col.price}</span>
                      <span className="text-[11px] font-mono bg-stone-100 text-stone-700 px-2 py-0.5 rounded border border-stone-200">
                        {col.dimensions}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button className="w-full py-2 px-3 bg-stone-100 hover:bg-[#1b4f80] text-stone-800 hover:text-white border border-stone-200 hover:border-[#1b4f80] text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer">
                    <span>{language === 'ar' ? 'تصفح المجموعة' : 'Explore Collection'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1. TOP "BEST SELLERS" PANEL */}
      <section className="bg-gradient-to-r from-amber-500/10 via-amber-100/60 to-amber-50/80 text-stone-900 rounded-3xl p-6 sm:p-8 shadow-md border border-amber-300/80 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-amber-300/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap justify-between items-end gap-4 border-b border-amber-200 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-200/80 border border-amber-300 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full mb-2">
                <Flame className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
                {language === 'ar' ? 'الأكثر طلباً واختياراً' : 'Most Popular Selection'}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-wide">
                {language === 'ar' ? 'السجاد الأكثر مبيعاً' : 'Best Sellers Top Panel'}
              </h2>
              <p className="text-xs text-stone-600 mt-1">
                {language === 'ar'
                  ? 'أرقى تشكيلة من السجاد الإيراني والأناضولي المشغول يدوياً والحاصل على أعلى التقييمات من مهندسي الديكور والمشاريع الملكية.'
                  : 'Our highest-rated hand-knotted Persian & Anatolian carpets chosen by interior architects and royal residences.'}
              </p>
            </div>

            <button
              onClick={() => {
                setActiveView('storefront');
                setSelectedProductDetail(null);
                setFilterState((prev) => ({ ...prev, category: 'All', subcategory: 'All', searchQuery: '', sortBy: 'rating' }));
                setTimeout(() => {
                  const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-xs font-bold text-amber-900 hover:text-amber-700 flex items-center gap-1 group transition-colors cursor-pointer"
            >
              <span>{language === 'ar' ? 'عرض جميع الأكثر مبيعاً' : 'Explore All Best Sellers'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
            </button>

          </div>

          {/* 3D CARDS GRID FOR BEST SELLERS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestSellers.map((prod) => (
              <ProductCard key={`bestseller-${prod.id}`} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. "NEW ARRIVALS" PANEL */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-end gap-4 border-b border-stone-100 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              {language === 'ar' ? 'وصل حديثاً من المنسج' : 'Fresh From Looms'}
            </span>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              {language === 'ar' ? 'تشكيلة السجاد الجديدة 2026' : 'New Arrivals Collection 2026'}
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              {language === 'ar'
                ? 'منسوجات فريدة فاخرة مستوردة مباشرة من تباريز، أصفهان، غزني والأناضول.'
                : 'Exquisite new weaves imported directly from Tabriz, Isfahan, Ghazni, and Anatolia.'}
            </p>
          </div>

          <button
            onClick={() => {
              setActiveView('storefront');
              setSelectedProductDetail(null);
              setFilterState((prev) => ({ ...prev, category: 'All', subcategory: 'All', searchQuery: '', sortBy: 'newest' }));
              setTimeout(() => {
                const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="text-xs font-bold text-stone-900 hover:text-amber-700 flex items-center gap-1 group transition-colors cursor-pointer"
          >
            <span>{language === 'ar' ? 'عرض جميع المنتجات الجديدة' : 'View All New Additions'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
          </button>

        </div>

        {/* 3D CARDS GRID FOR NEW ARRIVALS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newArrivals.map((prod) => (
            <ProductCard key={`new-${prod.id}`} product={prod} />
          ))}
        </div>
      </section>

      {/* 3. "CARPETS BY STYLE" PANEL */}
      <section className="bg-stone-100/80 rounded-3xl p-6 sm:p-8 border border-stone-200/80 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-stone-900 text-stone-200 font-bold text-[10px] uppercase tracking-wider rounded-full">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            {language === 'ar' ? 'أنماط وتصاميم مختارة' : 'Curated Aesthetics'}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            {language === 'ar' ? 'السجاد حسب الطراز والتراث' : 'Carpets by Style & Weaving Heritage'}
          </h2>
          <p className="text-xs text-stone-600">
            {language === 'ar'
              ? 'اكتشف أنماط السجاد المصممة لتناسب الفخامة الكلاسيكية أو الديكورات المودرن العصرية.'
              : 'Discover carpet styles crafted to complement traditional Arabesque grandeur or modern minimalist interiors.'}
          </p>
        </div>

        {/* INTERACTIVE STYLE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {carpetStyles.map((style) => (
            <div
              key={style.id}
              onClick={() => {
                setActiveView('storefront');
                setSelectedProductDetail(null);
                setFilterState((prev) => ({ ...prev, category: style.category, subcategory: 'All', searchQuery: '' }));
                setTimeout(() => {
                  const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 border border-stone-300/60"
            >

              <img
                src={style.image}
                alt={style.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent" />

              <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3">
                <span className="bg-amber-500/90 text-stone-950 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow">
                  {style.badge}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <h3 className="font-serif font-bold text-lg text-amber-200 group-hover:text-amber-400 transition-colors">
                  {style.title}
                </h3>
                <p className="text-xs text-stone-300">{style.subtitle}</p>
                <div className="pt-1 flex items-center gap-1 text-[11px] font-bold text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>{language === 'ar' ? 'تصفح الفئة' : 'Browse Category'}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2.5. PERFECT RUGS FOR EACH AREA SECTION */}
      <RugAreasSection />

      {/* 2.6. PERFECT COLORS FOR CARPETS & RUGS SECTION */}
      <RugColorsSection />

      {/* 4. DYNAMIC CMS BOTTOM PROMOTIONAL BANNERS PANEL */}
      {adminCtx?.siteSettings?.bottomBanners && adminCtx.siteSettings.bottomBanners.filter((b) => b.isActive !== false).length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full mb-1">
                <Award className="w-3.5 h-3.5 text-amber-700" />
                {language === 'ar' ? 'عروض وخدمات خاصة' : 'Exclusive Showcase'}
              </span>
              <h2 className="font-serif text-2xl font-bold text-stone-900">
                {language === 'ar' ? 'خدمات المشاريع والفلل وتوريد B2B' : 'Heritage Services & B2B Villa Direct'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {adminCtx.siteSettings.bottomBanners
              .filter((banner) => banner.isActive !== false)
              .map((banner) => (
                <div
                  key={banner.id}
                  className="rounded-3xl border border-stone-200/90 overflow-hidden shadow-md bg-white flex flex-col md:flex-row group transition-all duration-300 hover:shadow-xl hover:border-amber-400/80"
                  style={{ backgroundColor: banner.bgColor || '#EFECE6' }}
                >
                  <div className="relative md:w-1/2 h-56 md:h-auto overflow-hidden bg-stone-200">
                    <img
                      src={banner.imageUrl}
                      alt={banner.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {banner.badge && (
                      <span className="absolute top-3 left-3 bg-amber-800 text-white font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">
                        {banner.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-6 md:w-1/2 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      {banner.subtitle && (
                        <p className="text-[11px] font-extrabold tracking-widest text-amber-800 uppercase">
                          {banner.subtitle}
                        </p>
                      )}
                      <h3 className="font-serif font-bold text-xl text-stone-900 leading-snug">
                        {banner.title}
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed font-medium">
                        {banner.description}
                      </p>
                    </div>

                    <div>
                      <a
                        href={banner.buttonLink || '#custom-quote'}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-800 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all hover:scale-102 cursor-pointer"
                      >
                        <span>{banner.buttonText || 'Learn More'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* 5. ARTISAN BLOGS & CARPET GUIDES SECTION */}
      <BlogsSection />

      {/* 6. GOOGLE REVIEWS & CUSTOMER TESTIMONIALS SECTION */}
      <GoogleReviewsSection />

    </div>
  );
};
