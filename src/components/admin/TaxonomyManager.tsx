import React, { useState } from 'react';
import {
  Database,
  Tag,
  Award,
  Layers,
  Palette,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  X,
  Search,
  Sparkles,
  ExternalLink,
  Code2,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { CategoryEntity, BrandEntity, WeavingTypeEntity, ColorPaletteEntity } from '../../types';

interface TaxonomyManagerProps {
  initialTab?: 'categories' | 'brands' | 'weaving' | 'colors' | 'schema';
}

export const TaxonomyManager: React.FC<TaxonomyManagerProps> = ({ initialTab = 'categories' }) => {
  const {
    products,
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    brands,
    addBrand,
    updateBrand,
    deleteBrand,
    weavingTypes,
    addWeavingType,
    updateWeavingType,
    deleteWeavingType,
    colorPalettes,
    addColorPalette,
    updateColorPalette,
    deleteColorPalette
  } = useAdmin();

  const [activeTab, setActiveTab] = useState<'categories' | 'brands' | 'weaving' | 'colors' | 'schema'>(initialTab);

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal State for CRUD
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Form states
  // Category Form
  const [catName, setCatName] = useState('');
  const [catNameAr, setCatNameAr] = useState('');
  const [catCode, setCatCode] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catImg, setCatImg] = useState('');

  // Brand Form
  const [brandName, setBrandName] = useState('');
  const [brandCountry, setBrandCountry] = useState('');
  const [brandWebsite, setBrandWebsite] = useState('');
  const [brandDesc, setBrandDesc] = useState('');

  // Weaving Form
  const [weavingName, setWeavingName] = useState('');
  const [knotDensity, setKnotDensity] = useState('');
  const [careLevel, setCareLevel] = useState<'Easy' | 'Moderate' | 'Specialist Museum Care'>('Moderate');
  const [weavingDesc, setWeavingDesc] = useState('');

  // Color Form
  const [colorName, setColorName] = useState('');
  const [hexCode, setHexCode] = useState('#1e3a8a');
  const [secondaryHex, setSecondaryHex] = useState('#d97706');
  const [colorFamily, setColorFamily] = useState<'Warm' | 'Cool' | 'Neutral' | 'Jewel' | 'Earth'>('Warm');
  const [colorDesc, setColorDesc] = useState('');

  const openAddModal = () => {
    setEditingItem(null);
    setCatName(''); setCatNameAr(''); setCatCode(''); setCatDesc(''); setCatImg('');
    setBrandName(''); setBrandCountry(''); setBrandWebsite(''); setBrandDesc('');
    setWeavingName(''); setKnotDensity(''); setCareLevel('Moderate'); setWeavingDesc('');
    setColorName(''); setHexCode('#1e3a8a'); setSecondaryHex('#d97706'); setColorFamily('Warm'); setColorDesc('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    if (activeTab === 'categories') {
      setCatName(item.name || '');
      setCatNameAr(item.nameAr || '');
      setCatCode(item.code || '');
      setCatDesc(item.description || '');
      setCatImg(item.imageUrl || '');
    } else if (activeTab === 'brands') {
      setBrandName(item.name || '');
      setBrandCountry(item.originCountry || '');
      setBrandWebsite(item.website || '');
      setBrandDesc(item.description || '');
    } else if (activeTab === 'weaving') {
      setWeavingName(item.name || '');
      setKnotDensity(item.knotDensityRange || '');
      setCareLevel(item.careLevel || 'Moderate');
      setWeavingDesc(item.description || '');
    } else if (activeTab === 'colors') {
      setColorName(item.name || '');
      setHexCode(item.hexCode || '#1e3a8a');
      setSecondaryHex(item.secondaryHex || '#d97706');
      setColorFamily(item.family || 'Warm');
      setColorDesc(item.description || '');
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'categories') {
      if (editingItem) {
        updateCategory(editingItem.id, {
          name: catName,
          nameAr: catNameAr,
          code: catCode,
          description: catDesc,
          imageUrl: catImg
        });
      } else {
        addCategory({
          name: catName,
          nameAr: catNameAr,
          code: catCode,
          description: catDesc,
          imageUrl: catImg
        });
      }
    } else if (activeTab === 'brands') {
      if (editingItem) {
        updateBrand(editingItem.id, {
          name: brandName,
          originCountry: brandCountry,
          website: brandWebsite,
          description: brandDesc
        });
      } else {
        addBrand({
          name: brandName,
          originCountry: brandCountry,
          website: brandWebsite,
          description: brandDesc
        });
      }
    } else if (activeTab === 'weaving') {
      if (editingItem) {
        updateWeavingType(editingItem.id, {
          name: weavingName,
          knotDensityRange: knotDensity,
          careLevel,
          description: weavingDesc
        });
      } else {
        addWeavingType({
          name: weavingName,
          knotDensityRange: knotDensity,
          careLevel,
          description: weavingDesc
        });
      }
    } else if (activeTab === 'colors') {
      if (editingItem) {
        updateColorPalette(editingItem.id, {
          name: colorName,
          hexCode,
          secondaryHex,
          family: colorFamily,
          description: colorDesc
        });
      } else {
        addColorPalette({
          name: colorName,
          hexCode,
          secondaryHex,
          family: colorFamily,
          description: colorDesc
        });
      }
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* HEADER BAR */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-100 text-amber-800 rounded-xl">
              <Database className="w-5 h-5" />
            </span>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              Relational Database & Taxonomy Engine
            </h2>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Manage Categories, Brands, Weaving Methods, and Color Palettes with real foreign-key relational linkage.
          </p>
        </div>

        {activeTab !== 'schema' && (
          <button
            onClick={openAddModal}
            className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New {activeTab === 'categories' ? 'Category' : activeTab === 'brands' ? 'Brand' : activeTab === 'weaving' ? 'Weaving Method' : 'Color Palette'}</span>
          </button>
        )}
      </div>

      {/* TAXONOMY MODULE TABS */}
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-3">
        {[
          { id: 'categories', label: `Categories (${categories.length})`, icon: Tag },
          { id: 'brands', label: `Brands & Looms (${brands.length})`, icon: Award },
          { id: 'weaving', label: `Weaving Craftsmanship (${weavingTypes.length})`, icon: Layers },
          { id: 'colors', label: `Color Palettes (${colorPalettes.length})`, icon: Palette },
          { id: 'schema', label: 'Relational Schema Matrix', icon: Code2 }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-stone-900 text-amber-400 shadow-sm'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SEARCH BAR FOR ENTITIES */}
      {activeTab !== 'schema' && (
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder={`Filter ${activeTab}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-stone-200 rounded-2xl pl-10 pr-4 py-2 text-xs outline-none focus:border-amber-600 font-medium"
          />
        </div>
      )}

      {/* TAB CONTENT 1: CATEGORIES */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories
            .filter((c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.code.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((cat) => {
              const linkedCount = products.filter((p) => p.category === cat.name || p.categoryId === cat.id).length;
              return (
                <div key={cat.id} className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs hover:border-amber-500/50 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        {cat.imageUrl ? (
                          <img src={cat.imageUrl} alt={cat.name} className="w-12 h-12 rounded-2xl object-cover border border-stone-200" />
                        ) : (
                          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                            <Tag className="w-6 h-6" />
                          </div>
                        )}
                        <div>
                          <h3 className="font-serif font-bold text-stone-900 text-sm">{cat.name}</h3>
                          {cat.nameAr && <p className="text-[11px] text-amber-800 font-medium">{cat.nameAr}</p>}
                          <span className="inline-block mt-0.5 text-[10px] bg-stone-100 px-2 py-0.5 rounded-md font-mono font-bold text-stone-600">
                            CODE: {cat.code}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEditModal(cat)}
                          className="p-1.5 text-stone-500 hover:text-amber-700 rounded-lg hover:bg-stone-100 transition-colors"
                          title="Edit Category"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete category "${cat.name}"?`)) deleteCategory(cat.id);
                          }}
                          className="p-1.5 text-stone-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                          title="Delete Category"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-stone-600 line-clamp-2">{cat.description || 'No description provided.'}</p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex justify-between items-center text-xs">
                    <span className="text-stone-500">Linked Products:</span>
                    <span className="font-mono font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      {linkedCount} carpets
                    </span>
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* TAB CONTENT 2: BRANDS */}
      {activeTab === 'brands' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {brands
            .filter((b) => b.name.toLowerCase().includes(searchTerm.toLowerCase()) || b.originCountry.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((b) => {
              const linkedCount = products.filter((p) => p.brand === b.name || p.brandId === b.id).length;
              return (
                <div key={b.id} className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs hover:border-amber-500/50 transition-all space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-stone-900 text-amber-400 flex items-center justify-center font-bold text-base shadow-sm">
                          <Award className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-serif font-bold text-stone-900 text-sm">{b.name}</h3>
                          <div className="flex items-center gap-1 text-[11px] text-stone-500">
                            <Globe className="w-3 h-3 text-amber-700" />
                            <span>{b.originCountry}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEditModal(b)}
                          className="p-1.5 text-stone-500 hover:text-amber-700 rounded-lg hover:bg-stone-100 transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete brand "${b.name}"?`)) deleteBrand(b.id);
                          }}
                          className="p-1.5 text-stone-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-stone-600 line-clamp-2">{b.description || 'Traditional artisan weaving loom brand.'}</p>
                    
                    {b.website && (
                      <a
                        href={b.website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-amber-800 hover:underline flex items-center gap-1 font-semibold"
                      >
                        <ExternalLink className="w-3 h-3" /> {b.website}
                      </a>
                    )}
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex justify-between items-center text-xs">
                    <span className="text-stone-500">Catalog Association:</span>
                    <span className="font-mono font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      {linkedCount} carpets
                    </span>
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* TAB CONTENT 3: WEAVING TYPES */}
      {activeTab === 'weaving' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {weavingTypes
            .filter((w) => w.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((wt) => {
              const linkedCount = products.filter((p) => p.specifications?.weavingMethod === wt.name || p.weavingTypeId === wt.id).length;
              return (
                <div key={wt.id} className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-amber-50 text-amber-800 border border-amber-200 rounded-2xl">
                        <Layers className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-stone-900 text-sm">{wt.name}</h3>
                        <p className="text-[11px] font-mono text-stone-500">Density: {wt.knotDensityRange || 'N/A'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(wt)}
                        className="p-1.5 text-stone-500 hover:text-amber-700 rounded-lg hover:bg-stone-100"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete weaving method "${wt.name}"?`)) deleteWeavingType(wt.id);
                        }}
                        className="p-1.5 text-stone-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600">{wt.description}</p>

                  <div className="flex justify-between items-center text-xs pt-2 border-t border-stone-100">
                    <span className="text-[10px] font-bold bg-stone-100 px-2 py-0.5 rounded text-stone-700">
                      Care: {wt.careLevel}
                    </span>
                    <span className="font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                      {linkedCount} carpets
                    </span>
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* TAB CONTENT 4: COLOR PALETTES */}
      {activeTab === 'colors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {colorPalettes
            .filter((cp) => cp.name.toLowerCase().includes(searchTerm.toLowerCase()) || cp.family.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((cp) => (
              <div key={cp.id} className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    {/* Live Swatch Preview */}
                    <div className="w-12 h-12 rounded-2xl border border-stone-300 overflow-hidden flex flex-col shadow-inner">
                      <div className="flex-1" style={{ backgroundColor: cp.hexCode }} />
                      <div className="h-4" style={{ backgroundColor: cp.secondaryHex || '#ffffff' }} />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-stone-900 text-sm">{cp.name}</h3>
                      <p className="text-[10px] text-stone-500 uppercase font-mono tracking-wider">{cp.family} Palette</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(cp)}
                      className="p-1.5 text-stone-500 hover:text-amber-700 rounded-lg hover:bg-stone-100"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete color palette "${cp.name}"?`)) deleteColorPalette(cp.id);
                      }}
                      className="p-1.5 text-stone-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono bg-stone-50 p-2 rounded-xl border border-stone-200">
                  <span className="w-3 h-3 rounded-full border border-stone-300" style={{ backgroundColor: cp.hexCode }} />
                  <span className="text-stone-700">{cp.hexCode}</span>
                  {cp.secondaryHex && (
                    <>
                      <span className="text-stone-300">•</span>
                      <span className="w-3 h-3 rounded-full border border-stone-300" style={{ backgroundColor: cp.secondaryHex }} />
                      <span className="text-stone-700">{cp.secondaryHex}</span>
                    </>
                  )}
                </div>

                <p className="text-xs text-stone-600 line-clamp-2">{cp.description || 'Color combination used for master loom dyed yarn.'}</p>
              </div>
            ))}
        </div>
      )}

      {/* TAB CONTENT 5: RELATIONAL SCHEMA MATRIX */}
      {activeTab === 'schema' && (
        <div className="bg-stone-900 text-white rounded-3xl p-6 border border-stone-800 space-y-6">
          <div className="flex items-center justify-between border-b border-stone-800 pb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-amber-400">Relational Database Entity Relationship Schema</h3>
              <p className="text-xs text-stone-400">PostgreSQL / MySQL Normalized Schema Mapping for Art Wool Carpet ERP</p>
            </div>
            <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Relational Foreign Keys Validated
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
            
            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2">
              <span className="text-amber-400 font-bold block">TABLE: categories</span>
              <ul className="space-y-1 text-stone-400 text-[11px]">
                <li className="text-amber-300 font-bold">id (PK, varchar)</li>
                <li>name (varchar)</li>
                <li>name_ar (varchar)</li>
                <li>code (varchar, unique)</li>
                <li>is_active (boolean)</li>
              </ul>
            </div>

            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2">
              <span className="text-amber-400 font-bold block">TABLE: brands</span>
              <ul className="space-y-1 text-stone-400 text-[11px]">
                <li className="text-amber-300 font-bold">id (PK, varchar)</li>
                <li>name (varchar)</li>
                <li>origin_country (varchar)</li>
                <li>website (varchar)</li>
                <li>is_active (boolean)</li>
              </ul>
            </div>

            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2">
              <span className="text-amber-400 font-bold block">TABLE: weaving_types</span>
              <ul className="space-y-1 text-stone-400 text-[11px]">
                <li className="text-amber-300 font-bold">id (PK, varchar)</li>
                <li>name (varchar)</li>
                <li>knot_density_range (varchar)</li>
                <li>care_level (enum)</li>
              </ul>
            </div>

            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2">
              <span className="text-amber-400 font-bold block">TABLE: color_palettes</span>
              <ul className="space-y-1 text-stone-400 text-[11px]">
                <li className="text-amber-300 font-bold">id (PK, varchar)</li>
                <li>name (varchar)</li>
                <li>hex_code (varchar)</li>
                <li>family (varchar)</li>
              </ul>
            </div>

          </div>

          <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2">
            <span className="text-amber-400 font-bold text-xs block">TABLE: products (Main Relational Foreign Keys)</span>
            <p className="text-xs text-stone-400">
              `products.category_id` → `categories.id` (ON DELETE SET NULL)<br/>
              `products.brand_id` → `brands.id` (ON DELETE SET NULL)<br/>
              `products.weaving_type_id` → `weaving_types.id`<br/>
              `products.color_palette_id` → `color_palettes.id`
            </p>
          </div>
        </div>
      )}

      {/* CRUD MODAL FOR ADD/EDIT */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-stone-200 w-full max-w-lg p-6 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-stone-100 pb-4">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                {editingItem ? 'Edit' : 'Create New'} {activeTab === 'categories' ? 'Category' : activeTab === 'brands' ? 'Brand' : activeTab === 'weaving' ? 'Weaving Method' : 'Color Palette'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-stone-400 hover:text-stone-900 rounded-full hover:bg-stone-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* CATEGORY FIELDS */}
              {activeTab === 'categories' && (
                <>
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Category Name (English) *</label>
                    <input
                      type="text"
                      required
                      value={catName}
                      onChange={(e) => setCatName(e.target.value)}
                      placeholder="e.g., Persian Silk Carpets"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Category Name (Arabic)</label>
                    <input
                      type="text"
                      value={catNameAr}
                      onChange={(e) => setCatNameAr(e.target.value)}
                      placeholder="e.g., السجاد الفارسي الملكي"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium text-right"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Unique Code *</label>
                      <input
                        type="text"
                        required
                        value={catCode}
                        onChange={(e) => setCatCode(e.target.value.toUpperCase())}
                        placeholder="PERSIAN"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono uppercase outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Image Banner URL</label>
                      <input
                        type="text"
                        value={catImg}
                        onChange={(e) => setCatImg(e.target.value)}
                        placeholder="https://..."
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Description</label>
                    <textarea
                      rows={3}
                      value={catDesc}
                      onChange={(e) => setCatDesc(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none resize-none"
                    />
                  </div>
                </>
              )}

              {/* BRAND FIELDS */}
              {activeTab === 'brands' && (
                <>
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Brand / Weaving House Name *</label>
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g., Isfahan Silk Guild"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Country of Origin *</label>
                      <input
                        type="text"
                        required
                        value={brandCountry}
                        onChange={(e) => setBrandCountry(e.target.value)}
                        placeholder="e.g., Iran / Turkey / UAE"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Official Website</label>
                      <input
                        type="url"
                        value={brandWebsite}
                        onChange={(e) => setBrandWebsite(e.target.value)}
                        placeholder="https://..."
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Brand Overview</label>
                    <textarea
                      rows={3}
                      value={brandDesc}
                      onChange={(e) => setBrandDesc(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none resize-none"
                    />
                  </div>
                </>
              )}

              {/* WEAVING FIELDS */}
              {activeTab === 'weaving' && (
                <>
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Weaving Craft Method Name *</label>
                    <input
                      type="text"
                      required
                      value={weavingName}
                      onChange={(e) => setWeavingName(e.target.value)}
                      placeholder="e.g., Hand-Knotted Double Loop"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Knot Density Range (KPSI)</label>
                      <input
                        type="text"
                        value={knotDensity}
                        onChange={(e) => setKnotDensity(e.target.value)}
                        placeholder="300 - 600 KPSI"
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Care Requirement</label>
                      <select
                        value={careLevel}
                        onChange={(e) => setCareLevel(e.target.value as any)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                      >
                        <option value="Easy">Easy (Machine washable)</option>
                        <option value="Moderate">Moderate (Standard vacuuming)</option>
                        <option value="Specialist Museum Care">Specialist Museum Care</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Technique Description</label>
                    <textarea
                      rows={3}
                      value={weavingDesc}
                      onChange={(e) => setWeavingDesc(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none resize-none"
                    />
                  </div>
                </>
              )}

              {/* COLOR FIELDS */}
              {activeTab === 'colors' && (
                <>
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Color Palette Name *</label>
                    <input
                      type="text"
                      required
                      value={colorName}
                      onChange={(e) => setColorName(e.target.value)}
                      placeholder="e.g., Imperial Ruby & Ivory"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Primary Hex</label>
                      <input
                        type="color"
                        value={hexCode}
                        onChange={(e) => setHexCode(e.target.value)}
                        className="w-full h-10 bg-stone-50 border border-stone-200 rounded-xl cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Accent Hex</label>
                      <input
                        type="color"
                        value={secondaryHex}
                        onChange={(e) => setSecondaryHex(e.target.value)}
                        className="w-full h-10 bg-stone-50 border border-stone-200 rounded-xl cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Tone Family</label>
                      <select
                        value={colorFamily}
                        onChange={(e) => setColorFamily(e.target.value as any)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                      >
                        <option value="Warm">Warm</option>
                        <option value="Cool">Cool</option>
                        <option value="Neutral">Neutral</option>
                        <option value="Jewel">Jewel</option>
                        <option value="Earth">Earth</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Dye Description</label>
                    <textarea
                      rows={2}
                      value={colorDesc}
                      onChange={(e) => setColorDesc(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none resize-none"
                    />
                  </div>
                </>
              )}

              <div className="pt-4 flex justify-end gap-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 rounded-xl font-bold hover:bg-stone-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-500 shadow-md"
                >
                  {editingItem ? 'Save Changes' : 'Create Record'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
