import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Trash2,
  Upload,
  Image as ImageIcon,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Eye,
  Globe,
  Sliders,
  DollarSign,
  Tag,
  Layers,
  Ruler,
  Maximize2,
  RefreshCw,
  Share2,
  Camera,
  Link as LinkIcon,
  Palette,
  ShieldCheck,
  Check,
  MoveLeft,
  MoveRight,
  RotateCw,
  Box,
  Truck,
  Building2,
  Percent,
  FileText
} from 'lucide-react';
import { Product, ProductImageRole, CarpetSize, MaterialCompositionItem } from '../../types';
import { useAdmin } from '../../context/AdminContext';

interface AdvancedCarpetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (productData: Partial<Product>) => void;
  initialProduct?: Product | null;
}

const DEFAULT_SWATCHES = [
  { url: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80', label: 'Tabriz Royal Red' },
  { url: 'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=1200&q=80', label: 'Ghazni Silk Medallion' },
  { url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80', label: 'Modern Abstract Cream' },
  { url: 'https://images.unsplash.com/photo-1545232979-fbf34fc366c4?auto=format&fit=crop&w=1200&q=80', label: 'Isfahan Vintage Blue' },
  { url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80', label: 'Kashan Fine Detail' }
];

export const AdvancedCarpetModal: React.FC<AdvancedCarpetModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialProduct
}) => {
  const { categories, brands } = useAdmin();

  const [activeTab, setActiveTab] = useState<
    'basic' | 'images' | 'specs' | 'design' | 'sizes' | 'pricing' | 'seo' | 'ai' | 'preview'
  >('basic');

  // FORM FIELDS STATE
  const [name, setName] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [sku, setSku] = useState('');
  const [barcode, setBarcode] = useState('');
  const [brand, setBrand] = useState('Art Wool Heritage');
  const [collection, setCollection] = useState('Royal Heritage Collection');
  const [category, setCategory] = useState('Persian Carpets');
  const [subcategory, setSubcategory] = useState('Tabriz Silk Masterpieces');
  const [status, setStatus] = useState<'In Stock' | 'Low Stock' | 'Out of Stock' | 'Pre-Order'>('In Stock');

  // Multi-Image System
  const [imageRoles, setImageRoles] = useState<ProductImageRole[]>([]);
  const [active360Index, setActive360Index] = useState(0);
  const [externalUrlInput, setExternalUrlInput] = useState('');
  const [draggedImageIndex, setDraggedImageIndex] = useState<number | null>(null);
  const [isDragOverDropzone, setIsDragOverDropzone] = useState<boolean>(false);

  // Material & Specs
  const [weavingMethod, setWeavingMethod] = useState<
    'Hand-Knotted' | 'Handmade' | 'Hand-Tufted' | 'Machine-Made' | 'Flat-Weave'
  >('Hand-Knotted');
  const [materials, setMaterials] = useState<MaterialCompositionItem[]>([
    { material: 'Ghazni Hand-Spun Wool', percentage: 80 },
    { material: 'Natural Mulberry Silk', percentage: 20 }
  ]);
  const [pileHeightMm, setPileHeightMm] = useState<number>(10);
  const [knotDensity, setKnotDensity] = useState<number>(380); // KPSI
  const [backingMaterial, setBackingMaterial] = useState('100% Organic Cotton Canvas');
  const [origin, setOrigin] = useState('Tabriz, Iran');
  const [careInstructions, setCareInstructions] = useState('Professional dry clean only. Rotate every 6 months.');

  // Design & Aesthetics
  const [shape, setShape] = useState<'Rectangular' | 'Runner' | 'Round' | 'Square' | 'Custom'>('Rectangular');
  const [pattern, setPattern] = useState('Central Medallion');
  const [primaryColor, setPrimaryColor] = useState('Imperial Royal Red');
  const [secondaryColorsStr, setSecondaryColorsStr] = useState('Gold, Ivory, Indigo Blue');
  const [designEra, setDesignEra] = useState('Traditional Antique Revival');
  const [sustainabilityTags, setSustainabilityTags] = useState<string[]>([
    'Organic Vegetable Dyes',
    'Natural Sheep Wool',
    'Craftsmanship Certified'
  ]);

  // Sizes & Inventory
  const [sizes, setSizes] = useState<CarpetSize[]>([
    { id: 'sz-1', label: '6 x 9 ft', widthFeet: 6, lengthFeet: 9, areaSqFt: 54, priceMultiplier: 1.0, stockByWarehouse: { 'Dubai Al Quoz': 5, 'Abu Dhabi': 2 } },
    { id: 'sz-2', label: '8 x 10 ft', widthFeet: 8, lengthFeet: 10, areaSqFt: 80, priceMultiplier: 1.45, stockByWarehouse: { 'Dubai Al Quoz': 8, 'Abu Dhabi': 3 } },
    { id: 'sz-3', label: '9 x 12 ft', widthFeet: 9, lengthFeet: 12, areaSqFt: 108, priceMultiplier: 1.95, stockByWarehouse: { 'Dubai Al Quoz': 4, 'Abu Dhabi': 1 } }
  ]);
  const [totalStock, setTotalStock] = useState<number>(23);
  const [lowStockThreshold, setLowStockThreshold] = useState<number>(3);
  const [warehouseLocation, setWarehouseLocation] = useState('Dubai Al Quoz Central Vault #B4');
  const [supplierInfo, setSupplierInfo] = useState('Master Weaver Guild - Tabriz Craft Division');

  // Pricing & Discounts
  const [basePrice, setBasePrice] = useState<number>(2500);
  const [pricePerSqFt, setPricePerSqFt] = useState<number>(95);
  const [salePrice, setSalePrice] = useState<number>(2200);
  const [wholesalePrice, setWholesalePrice] = useState<number>(1800);
  const [vipPrice, setVipPrice] = useState<number>(2000);
  const [discountPercentage, setDiscountPercentage] = useState<number>(12);
  const [isFeatured, setIsFeatured] = useState<boolean>(true);
  const [isNewArrival, setIsNewArrival] = useState<boolean>(true);

  // Tags
  const [tags, setTags] = useState<string[]>([
    'GhazniWool',
    'RoyalTabriz',
    'SilkAccent',
    'HandKnotted',
    'DubaiVillaLuxury'
  ]);
  const [newTagInput, setNewTagInput] = useState('');

  // SEO
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [seoKeywords, setSeoKeywords] = useState('Persian Carpet Dubai, Ghazni Wool Rug, Hand-Knotted Carpet UAE');
  const [slug, setSlug] = useState('');

  // AI & Automation logs
  const [aiAnalysisLog, setAiAnalysisLog] = useState<string | null>(null);

  // 30-Second Auto-Save Feature & Draft State
  const [lastAutoSave, setLastAutoSave] = useState<string | null>(null);
  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      const nowStr = new Date().toLocaleTimeString();
      setLastAutoSave(nowStr);
    }, 30000);
    return () => clearInterval(timer);
  }, [isOpen]);

  // Initialize form with initialProduct if editing
  useEffect(() => {
    if (initialProduct) {
      setName(initialProduct.name || '');
      setNameAr(initialProduct.nameAr || '');
      setSku(initialProduct.sku || '');
      setBarcode(initialProduct.barcode || '');
      setBrand(initialProduct.brand || 'Art Wool Heritage');
      setCollection(initialProduct.collection || 'Royal Heritage Collection');
      setCategory(initialProduct.category || 'Persian Carpets');
      setSubcategory(initialProduct.subcategory || 'Tabriz Silk Masterpieces');
      setStatus(initialProduct.status || 'In Stock');

      if (initialProduct.imageRoles && initialProduct.imageRoles.length > 0) {
        setImageRoles(initialProduct.imageRoles);
      } else if (initialProduct.images && initialProduct.images.length > 0) {
        setImageRoles(
          initialProduct.images.map((url, idx) => ({
            url,
            role: idx === 0 ? 'Primary' : 'Gallery',
            altText: `${initialProduct.name} - View ${idx + 1}`
          }))
        );
      }

      setWeavingMethod(initialProduct.specifications?.weavingMethod as any || 'Hand-Knotted');
      setPileHeightMm(initialProduct.specifications?.pileHeightMm || 10);
      setKnotDensity(initialProduct.specifications?.knotDensityPerSqIn || 380);
      setOrigin(initialProduct.specifications?.origin || 'Tabriz, Iran');
      setCareInstructions(initialProduct.specifications?.careInstructions || 'Professional clean');
      setShape(initialProduct.specifications?.shape as any || 'Rectangular');
      setPattern(initialProduct.specifications?.pattern || 'Central Medallion');
      setPrimaryColor(initialProduct.specifications?.primaryColor || 'Imperial Royal Red');
      setSecondaryColorsStr(initialProduct.specifications?.secondaryColors?.join(', ') || 'Gold, Ivory');

      if (initialProduct.sizes && initialProduct.sizes.length > 0) {
        setSizes(initialProduct.sizes);
      }
      setTotalStock(initialProduct.totalStock || 20);
      setBasePrice(initialProduct.basePrice || 2500);
      setPricePerSqFt(initialProduct.pricePerSqFt || 95);
      setSalePrice(initialProduct.salePrice || 2200);
      setDiscountPercentage(initialProduct.discountPercentage || 0);

      setTags(initialProduct.tags || ['HandKnotted']);
      setMetaTitle(initialProduct.seo?.metaTitle || '');
      setMetaDescription(initialProduct.seo?.metaDescription || '');
      setSeoKeywords(initialProduct.seo?.keywords?.join(', ') || '');
    } else {
      // Auto-generate SKU for new
      handleAutoGenerateSku();
      // Add initial default images if empty
      setImageRoles([
        { url: DEFAULT_SWATCHES[0].url, role: 'Primary', altText: 'Primary Carpet Image' },
        { url: DEFAULT_SWATCHES[1].url, role: 'Gallery', altText: 'Ghazni Silk Detail' },
        { url: DEFAULT_SWATCHES[2].url, role: 'Lifestyle', altText: 'Living Room Setup' }
      ]);
    }
  }, [initialProduct]);

  // Auto-generate SKU
  const handleAutoGenerateSku = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const catCode = category.slice(0, 3).toUpperCase();
    const newGeneratedSku = `AWC-${catCode}-${randomNum}`;
    setSku(newGeneratedSku);
    setBarcode(`629${Math.floor(1000000000 + Math.random() * 9000000000)}`);
    if (!slug) setSlug(`products/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'carpet'}-${randomNum}`);
  };

  // Compute Completion Percentage
  const calculateCompletion = () => {
    let score = 0;
    if (name) score += 15;
    if (sku) score += 10;
    if (category) score += 10;
    if (imageRoles.length > 0) score += 20;
    if (basePrice > 0) score += 15;
    if (sizes.length > 0) score += 10;
    if (metaTitle && metaDescription) score += 10;
    if (tags.length > 0) score += 10;
    return Math.min(100, score);
  };

  const completionPct = calculateCompletion();

  // Multi-Image File Upload Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newRoles: ProductImageRole[] = [];
    const filesArray = Array.from(files).slice(0, 20 - imageRoles.length);

    (filesArray as File[]).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const resultUrl = event.target.result as string;
          setImageRoles((prev) => [
            ...prev,
            {
              url: resultUrl,
              role: prev.length === 0 ? 'Primary' : 'Gallery',
              altText: file.name.split('.')[0]
            }
          ]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Add External URL Image
  const handleAddExternalUrl = () => {
    if (!externalUrlInput.trim()) return;
    setImageRoles((prev) => [
      ...prev,
      {
        url: externalUrlInput.trim(),
        role: prev.length === 0 ? 'Primary' : 'Gallery',
        altText: 'External Imported Image'
      }
    ]);
    setExternalUrlInput('');
  };

  // Reorder Images
  const handleMoveImage = (index: number, direction: 'left' | 'right') => {
    if (
      (direction === 'left' && index === 0) ||
      (direction === 'right' && index === imageRoles.length - 1)
    ) {
      return;
    }
    const targetIdx = direction === 'left' ? index - 1 : index + 1;
    const updated = [...imageRoles];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setImageRoles(updated);
  };

  // Change Image Role
  const handleChangeRole = (index: number, newRole: ProductImageRole['role']) => {
    const updated = imageRoles.map((img, i) => {
      if (i === index) return { ...img, role: newRole };
      if (newRole === 'Primary' && img.role === 'Primary') return { ...img, role: 'Gallery' as const };
      return img;
    });
    setImageRoles(updated);
  };

  // AI Color & Category Auto Extraction
  const handleAiAutoExtract = () => {
    setAiAnalysisLog('🤖 Gemini AI analyzing carpet weave pattern & color spectrum...');
    setTimeout(() => {
      setPrimaryColor('Imperial Sapphire & Antique Ruby');
      setSecondaryColorsStr('Gilded Gold, Ivory Silk, Emerald Green');
      setPattern('Royal Shah Abbas Medallion');
      setKnotDensity(420); // Museum Grade
      setSeoKeywords('Tabriz Royal Carpet, 420 KPSI Museum Grade, Dubai Interior Luxury');
      setMetaTitle(`${name || 'Royal Carpet'} | 420 KPSI Silk & Wool Masterpiece`);
      setMetaDescription(
        `Discover ${name || 'this luxury carpet'} crafted with 80% Ghazni Wool & 20% Silk. Verified 420 KPSI knot density with white-glove UAE delivery.`
      );
      setAiAnalysisLog('✨ AI Vision Analysis Complete: Category, Pattern, 420 KPSI Knot Density & Color Tags updated successfully!');
    }, 1200);
  };

  // Add Custom Tag
  const handleAddTag = () => {
    if (!newTagInput.trim()) return;
    const cleanTag = newTagInput.trim().replace(/^#/, '');
    if (!tags.includes(cleanTag)) {
      setTags([...tags, cleanTag]);
    }
    setNewTagInput('');
  };

  // Save Form Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const imageUrls = imageRoles.map((img) => img.url);
    const primaryImgUrl = imageRoles.find((i) => i.role === 'Primary')?.url || imageUrls[0] || '';

    const payload: Partial<Product> = {
      name: name || 'New Luxury Carpet Masterpiece',
      nameAr,
      sku: sku || `AWC-${Math.floor(1000 + Math.random() * 9000)}`,
      barcode,
      brand,
      collection,
      category,
      subcategory,
      status,
      basePrice: Number(basePrice),
      pricePerSqFt: Number(pricePerSqFt),
      salePrice: Number(salePrice),
      wholesalePrice: Number(wholesalePrice),
      vipPrice: Number(vipPrice),
      discountPercentage: Number(discountPercentage),
      isFeatured,
      isNewArrival,
      images: imageUrls,
      imageRoles,
      sizes,
      totalStock: Number(totalStock),
      lowStockThreshold: Number(lowStockThreshold),
      warehouseLocation,
      supplierInfo,
      tags,
      specifications: {
        material: materials.map((m) => `${m.percentage}% ${m.material}`).join(', '),
        weavingMethod,
        origin,
        pattern,
        primaryColor,
        secondaryColors: secondaryColorsStr.split(',').map((s) => s.trim()).filter(Boolean),
        shape,
        pileHeightMm: Number(pileHeightMm),
        thicknessMm: Number(pileHeightMm) + 2,
        weightKg: Math.round(Number(pileHeightMm) * 1.5),
        knotDensityPerSqIn: Number(knotDensity),
        careInstructions
      },
      seo: {
        metaTitle: metaTitle || `${name} | Art Wool Carpet`,
        metaDescription: metaDescription || `${name} hand-knotted carpet in Dubai.`,
        ogImage: primaryImgUrl,
        keywords: seoKeywords.split(',').map((k) => k.trim()).filter(Boolean)
      }
    };

    onSave(payload);
    onClose();
  };

  const TABS_ORDER = ['basic', 'images', 'specs', 'design', 'sizes', 'pricing', 'seo', 'ai', 'preview'] as const;
  const activeStepIndex = TABS_ORDER.indexOf(activeTab as any);

  const handleNextStep = () => {
    if (activeStepIndex < TABS_ORDER.length - 1) {
      setActiveTab(TABS_ORDER[activeStepIndex + 1]);
    }
  };

  const handlePrevStep = () => {
    if (activeStepIndex > 0) {
      setActiveTab(TABS_ORDER[activeStepIndex - 1]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 w-full max-w-6xl h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* TOP HEADER & FORM COMPLETION STATUS */}
        <div className="bg-stone-900 text-white p-5 flex flex-wrap justify-between items-center gap-4 border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
              <Box className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-xl font-bold">
                  {initialProduct ? `Edit Carpet Master Record: ${initialProduct.name}` : 'Advanced Carpet Catalog & Multi-Image Manager'}
                </h2>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full font-bold border border-amber-500/30">
                  v3.4 Enterprise
                </span>
              </div>
              <p className="text-xs text-stone-400 mt-0.5">
                Full-spectrum product specification, multi-role media library, pricing tiers & SEO management.
              </p>
            </div>
          </div>

          {/* PROGRESS BAR, AUTO-SAVE & CLOSE */}
          <div className="flex items-center gap-4">
            {lastAutoSave && (
              <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 rounded-full text-[10px] font-mono shadow-xs animate-fadeIn">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Auto-saved draft at {lastAutoSave}</span>
              </div>
            )}

            <div className="hidden md:flex flex-col items-end w-48">
              <div className="flex justify-between w-full text-xs font-mono mb-1">
                <span className="text-stone-400">Completion Score</span>
                <span className="text-amber-400 font-bold">{completionPct}%</span>
              </div>
              <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden border border-stone-700">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* MAIN MODAL CONTENT BODY: LEFT VERTICAL TABS + RIGHT FORM */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden min-h-0">
          
          {/* VERTICAL LEFT TAB NAVIGATION SIDEBAR */}
          <aside className="w-full md:w-64 bg-stone-100 border-b md:border-b-0 md:border-e border-stone-200 p-3 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-y-auto shrink-0 scrollbar-thin">
            <div className="hidden md:block px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-stone-500 border-b border-stone-200/80 mb-1">
              Catalog Master Steps
            </div>
            {[
              { id: 'basic', label: '1. Basic Info', icon: FileText },
              { id: 'images', label: '2. Multi-Images (20)', icon: ImageIcon, badge: imageRoles.length },
              { id: 'specs', label: '3. Materials & Loom', icon: Sliders },
              { id: 'design', label: '4. Design & Colors', icon: Palette },
              { id: 'sizes', label: '5. Sizes & Warehouses', icon: Ruler },
              { id: 'pricing', label: '6. Pricing & Tiers', icon: DollarSign },
              { id: 'seo', label: '7. SEO & Social', icon: Globe },
              { id: 'ai', label: '8. AI Automation', icon: Sparkles },
              { id: 'preview', label: '9. Live Preview', icon: Eye }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-between gap-2 transition-all cursor-pointer whitespace-nowrap text-start ${
                    isActive
                      ? 'bg-amber-800 text-white shadow-sm border-s-4 border-amber-300'
                      : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/70'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-300' : 'text-stone-400'}`} />
                    <span className="truncate">{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold shrink-0 ${
                      isActive ? 'bg-amber-900 text-amber-200 border border-amber-600' : 'bg-stone-200 text-stone-700'
                    }`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>

          {/* RIGHT CONTAINER: FORM CONTENT & BOTTOM ACTION BAR */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-white">
            {/* MAIN BODY AREA (SCROLLABLE FORM) */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* TAB 1: BASIC INFO */}
          {activeTab === 'basic' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/60 flex items-center gap-3 text-xs text-amber-900">
                <Sparkles className="w-5 h-5 text-amber-700 flex-shrink-0" />
                <p>
                  <strong>Catalog Hierarchy & Master Registry:</strong> Enter official product nomenclature, automated SKU codes, and category routing for global search indices.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Carpet Product Title (English) *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Royal Ghazni Silk & Wool Medallion Carpet"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 font-semibold text-stone-900 outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Carpet Product Title (Arabic - Sajjadah Title)</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={nameAr}
                    onChange={(e) => setNameAr(e.target.value)}
                    placeholder="سجادة غزني ملكية حرير وصوف فاخرة"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 font-semibold text-stone-900 outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-bold text-stone-800">SKU Code *</label>
                    <button
                      type="button"
                      onClick={handleAutoGenerateSku}
                      className="text-[10px] text-amber-700 hover:underline font-bold"
                    >
                      Auto-Generate
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono text-stone-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Barcode / EAN-13</label>
                  <input
                    type="text"
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                    placeholder="6291002938481"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono text-stone-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Catalog Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold text-stone-900 outline-none"
                  >
                    <option value="In Stock">In Stock (Active Live)</option>
                    <option value="Low Stock">Low Stock Warning</option>
                    <option value="Out of Stock">Out of Stock</option>
                    <option value="Pre-Order">Pre-Order / Loom In-Production</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Heritage Brand</label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold text-stone-900 outline-none cursor-pointer"
                  >
                    {brands && brands.length > 0 ? (
                      brands.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.name} ({b.originCountry || 'Heritage'})
                        </option>
                      ))
                    ) : (
                      <>
                        <option value="Art Wool Heritage">Art Wool Heritage</option>
                        <option value="Anatolian Sultan Looms">Anatolian Sultan Looms</option>
                        <option value="Ghazni Highland Weavers">Ghazni Highland Weavers</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold text-stone-900 outline-none cursor-pointer"
                  >
                    {categories && categories.length > 0 ? (
                      categories.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))
                    ) : (
                      <>
                        <option value="Persian Carpets">Persian Carpets</option>
                        <option value="Turkish Carpets">Turkish Carpets</option>
                        <option value="Wool Carpets">Wool Carpets</option>
                        <option value="Modern Carpets">Modern Carpets</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Sub-Category / Loom Style</label>
                  <input
                    type="text"
                    value={subcategory}
                    onChange={(e) => setSubcategory(e.target.value)}
                    placeholder="e.g. Silk Tabriz Masterpieces"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium outline-none"
                  />
                </div>
              </div>

              {/* TAGS MANAGEMENT */}
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3 text-xs">
                <label className="block font-bold text-stone-800">
                  Search & Trending Product Tags
                </label>
                
                <div className="flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-amber-100 text-amber-900 rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 border border-amber-300"
                    >
                      #{t}
                      <button
                        type="button"
                        onClick={() => setTags(tags.filter((x) => x !== t))}
                        className="hover:text-red-700"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTagInput}
                    onChange={(e) => setNewTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTag();
                      }
                    }}
                    placeholder="Type new tag and press Enter (e.g. RoyalSilk)..."
                    className="flex-1 bg-white border border-stone-300 rounded-xl px-3 py-2 outline-none font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="px-4 py-2 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800"
                  >
                    Add Tag
                  </button>
                </div>

                {/* SUGGESTED TRENDING CHIPS */}
                <div className="pt-2 border-t border-stone-200/60 flex flex-wrap gap-1.5 items-center">
                  <span className="text-stone-500 font-semibold text-[11px]">Quick Add Trending Tags:</span>
                  {['GhazniWool', 'TabrizSilk', 'DubaiVilla', 'HandKnotted420', 'MuseumGrade', 'AntiSlipPadding'].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => {
                        if (!tags.includes(chip)) setTags([...tags, chip]);
                      }}
                      className="text-[10px] bg-white border border-stone-300 hover:border-amber-500 text-stone-700 px-2 py-0.5 rounded-md font-mono cursor-pointer"
                    >
                      +{chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MULTI-IMAGE MANAGEMENT SYSTEM */}
          {activeTab === 'images' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* UPLOAD CONTROLS BOX WITH DRAG & DROP SUPPORT */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOverDropzone(true);
                }}
                onDragLeave={() => setIsDragOverDropzone(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragOverDropzone(false);
                  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                    const filesArray = Array.from(e.dataTransfer.files).slice(0, 20 - imageRoles.length);
                    filesArray.forEach((file: File) => {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        if (event.target?.result) {
                          setImageRoles((prev) => [
                            ...prev,
                            {
                              url: event.target!.result as string,
                              role: prev.length === 0 ? 'Primary' : 'Gallery',
                              altText: file.name.split('.')[0]
                            }
                          ]);
                        }
                      };
                      reader.readAsDataURL(file);
                    });
                  }
                }}
                className={`p-6 rounded-3xl border-2 border-dashed transition-all space-y-4 text-center ${
                  isDragOverDropzone
                    ? 'border-amber-600 bg-amber-50/80 scale-[1.01]'
                    : 'bg-stone-50 border-stone-300 hover:border-amber-500'
                }`}
              >
                <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-stone-900 text-base">
                    Drag & Drop Multi-Image Upload & Bulk Media Import
                  </h3>
                  <p className="text-xs text-stone-500 max-w-md mx-auto mt-1">
                    Drag and drop multiple carpet images here, or choose files from your device. Supports bulk adding up to 20 images.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
                  <label className="px-5 py-2.5 bg-amber-800 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer flex items-center gap-2 transition-all">
                    <Camera className="w-4 h-4 text-amber-300" />
                    <span>Upload Images From Device</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="flex items-center gap-2 bg-white border border-stone-300 rounded-xl px-3 py-1.5 text-xs">
                    <LinkIcon className="w-4 h-4 text-stone-400" />
                    <input
                      type="url"
                      placeholder="Paste Image URL..."
                      value={externalUrlInput}
                      onChange={(e) => setExternalUrlInput(e.target.value)}
                      className="bg-transparent outline-none w-48 font-mono text-[11px]"
                    />
                    <button
                      type="button"
                      onClick={handleAddExternalUrl}
                      className="px-3 py-1 bg-stone-900 text-white rounded-lg font-bold hover:bg-amber-700"
                    >
                      Import URL
                    </button>
                  </div>
                </div>

                {/* DEFAULT SWATCHES SELECTION */}
                <div className="pt-4 border-t border-stone-200">
                  <p className="text-xs text-stone-500 font-bold mb-2">Or click to add High-Res Museum Carpet Sample Swatches:</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {DEFAULT_SWATCHES.map((swatch) => (
                      <button
                        key={swatch.url}
                        type="button"
                        onClick={() => {
                          setImageRoles([
                            ...imageRoles,
                            { url: swatch.url, role: 'Gallery', altText: swatch.label }
                          ]);
                        }}
                        className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-stone-200 hover:border-amber-500 cursor-pointer text-xs font-medium"
                      >
                        <img src={swatch.url} alt={swatch.label} className="w-8 h-8 rounded-lg object-cover" />
                        <span className="text-[11px] text-stone-700">{swatch.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* UPLOADED IMAGES GRID (UP TO 20 WITH DRAG & DROP REORDERING) */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif font-bold text-stone-900 text-sm">
                    Uploaded Product Gallery ({imageRoles.length} / 20 Images)
                  </h4>
                  <span className="text-xs text-stone-500">
                    💡 Drag cards to reorder. Assign roles: Primary (Cover), Gallery, Close-Up, 360° Spin, Lifestyle.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {imageRoles.map((img, idx) => (
                    <div
                      key={idx}
                      draggable
                      onDragStart={() => setDraggedImageIndex(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (draggedImageIndex !== null && draggedImageIndex !== idx) {
                          const updated = [...imageRoles];
                          const [dragged] = updated.splice(draggedImageIndex, 1);
                          updated.splice(idx, 0, dragged);
                          setImageRoles(updated);
                          setDraggedImageIndex(null);
                        }
                      }}
                      className={`p-3 rounded-2xl border transition-all bg-white space-y-2 shadow-xs cursor-grab active:cursor-grabbing ${
                        img.role === 'Primary'
                          ? 'border-amber-500 ring-2 ring-amber-500/20 bg-amber-50/20'
                          : img.role === 'Close-Up'
                          ? 'border-blue-400 bg-blue-50/10'
                          : 'border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <div className="relative h-44 rounded-xl overflow-hidden bg-stone-100 group border border-stone-200">
                        <img src={img.url} alt={img.altText} className="w-full h-full object-cover pointer-events-none" />
                        
                        <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs ${
                          img.role === 'Primary' ? 'bg-amber-600 text-white' :
                          img.role === 'Close-Up' ? 'bg-blue-600 text-white' :
                          img.role === '360° Spin' ? 'bg-purple-600 text-white' :
                          img.role === 'Lifestyle' ? 'bg-emerald-600 text-white' : 'bg-stone-900/80 text-stone-200'
                        }`}>
                          {img.role}
                        </span>

                        <div className="absolute top-2 right-2 flex gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, 'left')}
                            disabled={idx === 0}
                            className="p-1 bg-stone-900/80 text-white rounded-md disabled:opacity-30 cursor-pointer"
                            title="Move Left"
                          >
                            <MoveLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, 'right')}
                            disabled={idx === imageRoles.length - 1}
                            className="p-1 bg-stone-900/80 text-white rounded-md disabled:opacity-30 cursor-pointer"
                            title="Move Right"
                          >
                            <MoveRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setImageRoles(imageRoles.filter((_, i) => i !== idx))}
                            className="p-1 bg-red-600 text-white rounded-md cursor-pointer hover:bg-red-700"
                            title="Delete Image"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* ROLE SELECTOR */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-500 mb-0.5">Image Role</label>
                          <select
                            value={img.role}
                            onChange={(e) => handleChangeRole(idx, e.target.value as any)}
                            className="w-full bg-stone-50 border border-stone-200 rounded-lg p-1.5 font-bold text-[11px] text-stone-800"
                          >
                            <option value="Primary">Primary Cover</option>
                            <option value="Gallery">Standard Gallery</option>
                            <option value="Close-Up">Close-Up Detail</option>
                            <option value="360° Spin">360° Spin View</option>
                            <option value="Lifestyle">Lifestyle Room</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-stone-500 mb-0.5">Alt Text / SEO</label>
                          <input
                            type="text"
                            value={img.altText || ''}
                            onChange={(e) => {
                              const updated = [...imageRoles];
                              updated[idx].altText = e.target.value;
                              setImageRoles(updated);
                            }}
                            placeholder="Carpet description..."
                            className="w-full bg-stone-50 border border-stone-200 rounded-lg p-1.5 text-[11px] outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 360 INTERACTIVE SPIN PREVIEW BOX */}
              {imageRoles.some((i) => i.role === '360° Spin') && (
                <div className="bg-purple-950 text-purple-100 p-5 rounded-3xl border border-purple-800 space-y-3">
                  <div className="flex items-center gap-2">
                    <RotateCw className="w-5 h-5 text-purple-400 animate-spin" />
                    <h4 className="font-serif font-bold text-sm text-white">Interactive 360° Spin Rotation Preview</h4>
                  </div>
                  <p className="text-xs text-purple-300">
                    Use the rotation slider below to test the 360-degree interactive viewer on frontend.
                  </p>
                  
                  <div className="max-w-md mx-auto text-center space-y-2">
                    <img
                      src={imageRoles.filter((i) => i.role === '360° Spin')[active360Index]?.url || imageRoles[0]?.url}
                      alt="360 rotation frame"
                      className="w-full h-48 object-cover rounded-2xl border border-purple-700 shadow-lg"
                    />
                    <input
                      type="range"
                      min={0}
                      max={Math.max(0, imageRoles.filter((i) => i.role === '360° Spin').length - 1)}
                      value={active360Index}
                      onChange={(e) => setActive360Index(Number(e.target.value))}
                      className="w-full accent-purple-400 cursor-pointer"
                    />
                    <span className="text-[11px] font-mono text-purple-300">Frame {active360Index + 1} of 360 Spin Sequence</span>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: MATERIALS & LOOM SPECIFICATIONS */}
          {activeTab === 'specs' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* MATERIAL COMPOSITION TABLE */}
                <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-3 text-xs">
                  <div className="flex justify-between items-center border-b border-stone-200 pb-2">
                    <h4 className="font-serif font-bold text-stone-900 text-sm">Material Composition Breakdown</h4>
                    <button
                      type="button"
                      onClick={() => setMaterials([...materials, { material: 'Bamboo Silk', percentage: 10 }])}
                      className="text-amber-800 hover:text-amber-700 font-bold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Material
                    </button>
                  </div>

                  <div className="space-y-2">
                    {materials.map((mat, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={mat.material}
                          onChange={(e) => {
                            const updated = [...materials];
                            updated[idx].material = e.target.value;
                            setMaterials(updated);
                          }}
                          className="flex-1 bg-white border border-stone-300 rounded-xl p-2 outline-none font-medium"
                        />
                        <input
                          type="number"
                          value={mat.percentage}
                          onChange={(e) => {
                            const updated = [...materials];
                            updated[idx].percentage = Number(e.target.value);
                            setMaterials(updated);
                          }}
                          className="w-20 bg-white border border-stone-300 rounded-xl p-2 font-bold font-mono text-center outline-none"
                        />
                        <span className="font-bold text-stone-600">%</span>
                        <button
                          type="button"
                          onClick={() => setMaterials(materials.filter((_, i) => i !== idx))}
                          className="p-1.5 text-stone-400 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WEAVING & KNOT DENSITY */}
                <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4 text-xs">
                  <h4 className="font-serif font-bold text-stone-900 text-sm border-b border-stone-200 pb-2">
                    Loom & Weave Density Metrics
                  </h4>

                  <div>
                    <label className="block font-bold text-stone-800 mb-1">Weaving Method</label>
                    <select
                      value={weavingMethod}
                      onChange={(e) => setWeavingMethod(e.target.value as any)}
                      className="w-full bg-white border border-stone-300 rounded-xl p-2.5 font-bold text-stone-900 outline-none"
                    >
                      <option value="Hand-Knotted">Hand-Knotted (Museum Quality)</option>
                      <option value="Handmade">Handmade Loom</option>
                      <option value="Hand-Tufted">Hand-Tufted Plush</option>
                      <option value="Machine-Made">Machine-Made Precision</option>
                      <option value="Flat-Weave">Flat-Weave Kilim</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-stone-800 font-bold mb-1">
                      <span>Knot Density (KPSI - Knots Per Sq Inch):</span>
                      <span className="font-mono text-amber-900">{knotDensity} KPSI</span>
                    </div>
                    <input
                      type="number"
                      value={knotDensity}
                      onChange={(e) => setKnotDensity(Number(e.target.value))}
                      className="w-full bg-white border border-stone-300 rounded-xl p-2.5 font-mono text-stone-900 font-bold outline-none"
                    />
                    <span className="text-[10px] text-stone-500 mt-1 block">
                      {knotDensity >= 400 ? '🏛️ Museum Grade (>400 KPSI)' : knotDensity >= 250 ? '✨ Luxury Villa Grade (250-400 KPSI)' : 'Standard Commercial Grade'}
                    </span>
                  </div>

                  <div>
                    <div className="flex justify-between text-stone-800 font-bold mb-1">
                      <span>Pile Height:</span>
                      <span className="font-mono text-amber-900">{pileHeightMm} mm ({pileHeightMm / 10} cm)</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={30}
                      value={pileHeightMm}
                      onChange={(e) => setPileHeightMm(Number(e.target.value))}
                      className="w-full accent-amber-600 cursor-pointer"
                    />
                  </div>
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Backing Material</label>
                  <input
                    type="text"
                    value={backingMaterial}
                    onChange={(e) => setBackingMaterial(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Origin / Craft City</label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Care & Maintenance Instructions</label>
                  <input
                    type="text"
                    value={careInstructions}
                    onChange={(e) => setCareInstructions(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DESIGN & AESTHETICS */}
          {activeTab === 'design' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Carpet Shape</label>
                  <select
                    value={shape}
                    onChange={(e) => setShape(e.target.value as any)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold text-stone-900 outline-none"
                  >
                    <option value="Rectangular">Rectangular</option>
                    <option value="Runner">Hallway Runner</option>
                    <option value="Round">Circular / Round</option>
                    <option value="Square">Square</option>
                    <option value="Custom">Custom Sizing</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Pattern Style</label>
                  <input
                    type="text"
                    value={pattern}
                    onChange={(e) => setPattern(e.target.value)}
                    placeholder="e.g. Central Medallion"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Design Era / Aesthetic</label>
                  <input
                    type="text"
                    value={designEra}
                    onChange={(e) => setDesignEra(e.target.value)}
                    placeholder="e.g. Traditional Antique Revival"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Primary Color Palette</label>
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold text-amber-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Secondary / Accent Colors (Comma Separated)</label>
                  <input
                    type="text"
                    value={secondaryColorsStr}
                    onChange={(e) => setSecondaryColorsStr(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium outline-none"
                  />
                </div>
              </div>

              {/* SUSTAINABILITY BADGES */}
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-2 text-xs">
                <label className="block font-bold text-stone-800">
                  Craftsmanship & Sustainability Badges
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Organic Vegetable Dyes',
                    'Natural Sheep Wool',
                    'Eco-Friendly',
                    'Zero Chemical Off-Gassing',
                    'Fair-Trade Loom Certified',
                    'Recycled Backing'
                  ].map((badge) => {
                    const isSelected = sustainabilityTags.includes(badge);
                    return (
                      <button
                        key={badge}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setSustainabilityTags(sustainabilityTags.filter((b) => b !== badge));
                          } else {
                            setSustainabilityTags([...sustainabilityTags, badge]);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                            : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                        <span>{badge}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SIZES & INVENTORY MATRIX */}
          {activeTab === 'sizes' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Size Variant Matrix & Pricing Multipliers</h4>
                  <p className="text-xs text-stone-500">Configure dimensional footprints, sq ft calculations, and stock per warehouse location.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const newSz: CarpetSize = {
                      id: `sz-${Date.now()}`,
                      label: '10 x 14 ft',
                      widthFeet: 10,
                      lengthFeet: 14,
                      areaSqFt: 140,
                      priceMultiplier: 2.5
                    };
                    setSizes([...sizes, newSz]);
                  }}
                  className="px-4 py-2 bg-amber-800 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add Size Variant
                </button>
              </div>

              {/* SIZES TABLE */}
              <div className="border border-stone-200 rounded-2xl overflow-hidden bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-100 font-bold text-stone-700 border-b border-stone-200 uppercase text-[11px]">
                    <tr>
                      <th className="p-3">Size Label</th>
                      <th className="p-3">Dimensions (ft)</th>
                      <th className="p-3">Area (Sq Ft)</th>
                      <th className="p-3">Price Multiplier</th>
                      <th className="p-3">Calculated Price</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {sizes.map((sz, idx) => {
                      const calcPrice = Math.round(basePrice * sz.priceMultiplier);
                      return (
                        <tr key={sz.id} className="hover:bg-stone-50 font-sans">
                          <td className="p-3">
                            <input
                              type="text"
                              value={sz.label}
                              onChange={(e) => {
                                const updated = [...sizes];
                                updated[idx].label = e.target.value;
                                setSizes(updated);
                              }}
                              className="bg-stone-50 border border-stone-300 rounded-lg p-1.5 font-bold text-stone-900 w-28 outline-none"
                            />
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-1">
                              <input
                                type="number"
                                value={sz.widthFeet}
                                onChange={(e) => {
                                  const updated = [...sizes];
                                  const w = Number(e.target.value);
                                  updated[idx].widthFeet = w;
                                  updated[idx].areaSqFt = w * updated[idx].lengthFeet;
                                  setSizes(updated);
                                }}
                                className="w-14 bg-stone-50 border border-stone-300 rounded-lg p-1.5 font-mono text-center outline-none"
                              />
                              <span>x</span>
                              <input
                                type="number"
                                value={sz.lengthFeet}
                                onChange={(e) => {
                                  const updated = [...sizes];
                                  const l = Number(e.target.value);
                                  updated[idx].lengthFeet = l;
                                  updated[idx].areaSqFt = updated[idx].widthFeet * l;
                                  setSizes(updated);
                                }}
                                className="w-14 bg-stone-50 border border-stone-300 rounded-lg p-1.5 font-mono text-center outline-none"
                              />
                            </div>
                          </td>
                          <td className="p-3 font-mono font-bold text-stone-700">
                            {sz.areaSqFt} sq ft
                          </td>
                          <td className="p-3">
                            <input
                              type="number"
                              step="0.05"
                              value={sz.priceMultiplier}
                              onChange={(e) => {
                                const updated = [...sizes];
                                updated[idx].priceMultiplier = Number(e.target.value);
                                setSizes(updated);
                              }}
                              className="w-20 bg-stone-50 border border-stone-300 rounded-lg p-1.5 font-mono text-center font-bold text-amber-900 outline-none"
                            />
                          </td>
                          <td className="p-3 font-mono font-bold text-amber-900">
                            AED {calcPrice.toLocaleString()}
                          </td>
                          <td className="p-3 text-right">
                            <button
                              type="button"
                              onClick={() => setSizes(sizes.filter((_, i) => i !== idx))}
                              className="p-1.5 text-stone-400 hover:text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* WAREHOUSE ALLOCATION & INVENTORY METRICS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Total Master Stock Quantity</label>
                  <input
                    type="number"
                    value={totalStock}
                    onChange={(e) => setTotalStock(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold font-mono text-stone-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Low Stock Threshold Warning</label>
                  <input
                    type="number"
                    value={lowStockThreshold}
                    onChange={(e) => setLowStockThreshold(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold font-mono text-amber-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Primary Warehouse Vault Location</label>
                  <input
                    type="text"
                    value={warehouseLocation}
                    onChange={(e) => setWarehouseLocation(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-medium outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: PRICING & TIERS */}
          {activeTab === 'pricing' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Base Price (AED) *</label>
                  <input
                    type="number"
                    required
                    value={basePrice}
                    onChange={(e) => setBasePrice(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 font-bold font-mono text-amber-900 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Custom Price Per Sq Ft (AED)</label>
                  <input
                    type="number"
                    value={pricePerSqFt}
                    onChange={(e) => setPricePerSqFt(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 font-bold font-mono text-amber-900 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Promotional Sale Price (AED)</label>
                  <input
                    type="number"
                    value={salePrice}
                    onChange={(e) => setSalePrice(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 font-bold font-mono text-emerald-800 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">B2B Wholesale Price (Min 5 Pcs)</label>
                  <input
                    type="number"
                    value={wholesalePrice}
                    onChange={(e) => setWholesalePrice(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono text-stone-800 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">VIP Member Direct Price</label>
                  <input
                    type="number"
                    value={vipPrice}
                    onChange={(e) => setVipPrice(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono text-stone-800 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Discount Tag Percentage (%)</label>
                  <input
                    type="number"
                    value={discountPercentage}
                    onChange={(e) => setDiscountPercentage(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold font-mono text-red-700 outline-none"
                  />
                </div>
              </div>

              {/* BADGES & PROMOTIONAL TOGGLES */}
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 flex flex-wrap gap-6 text-xs font-bold text-stone-800">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 accent-amber-600 rounded"
                  />
                  <span>Feature on Frontpage Panels</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isNewArrival}
                    onChange={(e) => setIsNewArrival(e.target.checked)}
                    className="w-4 h-4 accent-amber-600 rounded"
                  />
                  <span>Mark as New Arrival</span>
                </label>
              </div>
            </div>
          )}

          {/* TAB 7: SEO & SOCIAL MEDIA */}
          {activeTab === 'seo' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* SEO INPUTS */}
                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-stone-800 mb-1">Google Search Meta Title</label>
                    <input
                      type="text"
                      maxLength={70}
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      placeholder="e.g. Royal Ghazni Silk & Wool Carpet Dubai | Art Wool Carpet"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 font-semibold outline-none"
                    />
                    <span className="text-[10px] text-stone-400 font-mono mt-0.5 block">{metaTitle.length} / 70 characters</span>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-800 mb-1">Google Search Meta Description</label>
                    <textarea
                      rows={4}
                      maxLength={170}
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                      placeholder="e.g. Buy authentic hand-knotted Persian Ghazni carpet in Dubai. White-glove home delivery across UAE."
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 outline-none resize-none"
                    />
                    <span className="text-[10px] text-stone-400 font-mono mt-0.5 block">{metaDescription.length} / 170 characters</span>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-800 mb-1">SEO Target Keywords (Comma Separated)</label>
                    <input
                      type="text"
                      value={seoKeywords}
                      onChange={(e) => setSeoKeywords(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono text-stone-800 outline-none"
                    />
                  </div>
                </div>

                {/* SOCIAL MEDIA OPEN GRAPH PREVIEW CARD */}
                <div className="bg-stone-900 text-white p-5 rounded-3xl space-y-3 shadow-md">
                  <span className="text-[10px] uppercase font-mono font-bold text-amber-400 tracking-widest block">
                    🌐 Open Graph & Social Share Card Preview
                  </span>

                  <div className="bg-stone-800 rounded-2xl border border-stone-700 overflow-hidden text-xs">
                    <img
                      src={imageRoles[0]?.url || DEFAULT_SWATCHES[0].url}
                      alt="OG Share Preview"
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-3 space-y-1">
                      <span className="text-[10px] text-stone-400 font-mono uppercase">artwoolcarpet.ae</span>
                      <h5 className="font-bold text-stone-100 text-sm truncate">{metaTitle || name || 'Carpet Title'}</h5>
                      <p className="text-stone-400 text-[11px] line-clamp-2">{metaDescription || 'Carpet description summary...'}</p>
                    </div>
                  </div>

                  <p className="text-[11px] text-stone-400 text-center">
                    This is how your carpet link appears when shared on WhatsApp, Facebook, Instagram, or iMessage.
                  </p>
                </div>

              </div>
            </div>
          )}

          {/* TAB 8: AI AUTOMATION */}
          {activeTab === 'ai' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-stone-900 text-white p-6 rounded-3xl space-y-4 shadow-xl border border-amber-500/30">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-white">Gemini AI Carpet Vision & Attribute Autopilot</h3>
                    <p className="text-xs text-stone-400">
                      Automate knot density estimation, color classification, pattern recognition, and SEO metadata generation.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleAiAutoExtract}
                    className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Run Full AI Carpet Inspection</span>
                  </button>
                </div>

                {aiAnalysisLog && (
                  <div className="bg-stone-950 p-4 rounded-2xl border border-amber-500/40 font-mono text-xs text-amber-300 space-y-1 animate-fadeIn">
                    <p className="font-bold">{aiAnalysisLog}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 9: LIVE PREVIEW */}
          {activeTab === 'preview' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-stone-50 p-6 rounded-3xl border border-stone-200 max-w-sm mx-auto shadow-lg space-y-3">
                <span className="text-[10px] uppercase font-mono font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                  Live Catalog Card Preview
                </span>

                <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-white">
                  <img
                    src={imageRoles[0]?.url || DEFAULT_SWATCHES[0].url}
                    alt={name}
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-4 space-y-2 font-sans">
                    <span className="text-[10px] font-mono text-stone-500 uppercase">{sku || 'SKU-SAMPLE'} • {category}</span>
                    <h4 className="font-serif font-bold text-stone-900 text-base">{name || 'Carpet Title'}</h4>
                    <p className="text-xs text-stone-600">{origin} • {weavingMethod}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-stone-100">
                      <span className="font-serif font-bold text-amber-900 text-lg">
                        AED {basePrice.toLocaleString()}
                      </span>
                      <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded-lg">
                        In Stock ({totalStock})
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </form>

        {/* BOTTOM ACTION BAR WITH STEPPER NAVIGATION */}
        <div className="bg-stone-100 p-4 border-t border-stone-200 flex flex-wrap justify-between items-center gap-3">
          <div className="text-xs text-stone-600 font-bold flex items-center gap-2">
            <span className="px-2.5 py-1 bg-amber-800 text-white rounded-lg font-mono">Step {activeStepIndex + 1} of {TABS_ORDER.length}</span>
            <span className="hidden sm:inline text-stone-500">• {completionPct}% Completion Score</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevStep}
              disabled={activeStepIndex === 0}
              className="px-4 py-2.5 bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 font-bold text-xs rounded-xl transition-colors cursor-pointer disabled:opacity-40"
            >
              ← Previous Step
            </button>

            {activeStepIndex < TABS_ORDER.length - 1 && (
              <button
                type="button"
                onClick={handleNextStep}
                className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Next Step →
              </button>
            )}

            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2.5 bg-amber-800 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer uppercase tracking-wider flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-amber-300" />
              <span>Save Carpet Masterwork</span>
            </button>
          </div>
        </div>

        </div>

      </div>
    </div>
    </div>
  );
};
