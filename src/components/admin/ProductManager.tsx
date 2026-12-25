import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Search, QrCode, Upload, FileSpreadsheet, Sparkles, Check, X, Eye, Globe, Share2, Download, AlertTriangle, CheckCircle2, LayoutList } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';
import { Product, SeoMetadata } from '../../types';
import { AdvancedCarpetModal } from './AdvancedCarpetModal';

export const ProductManager: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct, categories, brands } = useAdmin();
  const { formatPrice, setSelectedProductDetail, setActiveView } = useStore();

  // Active Tab State inside Product Manager: 'catalog' | 'seo'
  const [activeTab, setActiveTab] = useState<'catalog' | 'seo'>('catalog');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedBarcodeProduct, setSelectedBarcodeProduct] = useState<Product | null>(null);
  const [selectedSeoProduct, setSelectedSeoProduct] = useState<Product | null>(null);

  // Delete Confirmation Dialog State
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  // Edit Product Form State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleSaveAdvancedCarpet = (productData: Partial<Product>) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      setEditingProduct(null);
    } else {
      addProduct(productData as any);
      setIsAddModalOpen(false);
    }
  };
  const [editFormData, setEditFormData] = useState<{
    name: string;
    sku: string;
    brand: string;
    category: string;
    basePrice: number;
    pricePerSqFt: number;
    totalStock: number;
    description: string;
    material: string;
    weavingMethod: 'Handmade' | 'Hand-Knotted' | 'Machine-Made' | 'Hand-Tufted' | 'Flat-Weave';
    origin: string;
    imageUrl: string;
    metaTitle: string;
    metaDescription: string;
  }>({
    name: '',
    sku: '',
    brand: 'Art Wool Heritage',
    category: 'Persian Carpets',
    basePrice: 2000,
    pricePerSqFt: 80,
    totalStock: 10,
    description: '',
    material: '100% Ghazni Wool',
    weavingMethod: 'Hand-Knotted',
    origin: 'Tabriz, Iran',
    imageUrl: '',
    metaTitle: '',
    metaDescription: ''
  });

  // Dedicated SEO Form state (for Modal)
  const [seoMetaTitle, setSeoMetaTitle] = useState('');
  const [seoMetaDescription, setSeoMetaDescription] = useState('');
  const [seoOgImage, setSeoOgImage] = useState('');
  const [seoKeywords, setSeoKeywords] = useState('');

  // Bulk SEO Filter State
  const [seoFilter, setSeoFilter] = useState<'All' | 'SeoReady' | 'MissingSeo'>('All');

  // New product form state
  const [newProductName, setNewProductName] = useState('');
  const [newSku, setNewSku] = useState('');
  const [newBrand, setNewBrand] = useState('Art Wool Heritage');
  const [newCategory, setNewCategory] = useState('Persian Carpets');
  const [newBasePrice, setNewBasePrice] = useState(2200);
  const [newPricePerSqFt, setNewPricePerSqFt] = useState(90);
  const [newMaterial, setNewMaterial] = useState('100% Ghazni Wool & Silk Accent');
  const [newWeaving, setNewWeaving] = useState<'Handmade' | 'Hand-Knotted' | 'Machine-Made'>('Hand-Knotted');
  const [newOrigin, setNewOrigin] = useState('Tabriz, Iran');
  const [newMetaTitle, setNewMetaTitle] = useState('');
  const [newMetaDescription, setNewMetaDescription] = useState('');

  const filtered = products.filter((p) => {
    const q = searchQuery.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.barcode.includes(q);
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchSeo =
      seoFilter === 'All' ||
      (seoFilter === 'SeoReady' && Boolean(p.seo?.metaTitle)) ||
      (seoFilter === 'MissingSeo' && !p.seo?.metaTitle);
    return matchSearch && matchCat && matchSeo;
  });

  const handleOpenEditProduct = (product: Product) => {
    setEditingProduct(product);
    setEditFormData({
      name: product.name,
      sku: product.sku,
      brand: product.brand,
      category: product.category,
      basePrice: product.basePrice,
      pricePerSqFt: product.pricePerSqFt,
      totalStock: product.totalStock,
      description: product.description || product.shortDescription || '',
      material: product.specifications?.material || '100% Ghazni Wool',
      weavingMethod: (product.specifications?.weavingMethod as any) || 'Hand-Knotted',
      origin: product.specifications?.origin || 'Tabriz, Iran',
      imageUrl: product.images[0] || 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
      metaTitle: product.seo?.metaTitle || `${product.name} | Art Wool Carpet`,
      metaDescription: product.seo?.metaDescription || product.description || ''
    });
  };

  const handleSaveEditProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    updateProduct(editingProduct.id, {
      name: editFormData.name,
      sku: editFormData.sku,
      brand: editFormData.brand,
      category: editFormData.category,
      basePrice: Number(editFormData.basePrice),
      pricePerSqFt: Number(editFormData.pricePerSqFt),
      totalStock: Number(editFormData.totalStock),
      description: editFormData.description,
      images: [editFormData.imageUrl, ...(editingProduct.images.slice(1))],
      specifications: {
        ...editingProduct.specifications,
        material: editFormData.material,
        weavingMethod: editFormData.weavingMethod,
        origin: editFormData.origin
      },
      seo: {
        metaTitle: editFormData.metaTitle,
        metaDescription: editFormData.metaDescription,
        ogImage: editFormData.imageUrl,
        keywords: editingProduct.seo?.keywords || [editFormData.category, 'Dubai Carpet']
      }
    });

    setEditingProduct(null);
  };

  const handleConfirmDelete = () => {
    if (deletingProduct) {
      deleteProduct(deletingProduct.id);
      setDeletingProduct(null);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      name: newProductName || 'New Custom Wool Carpet',
      sku: newSku || `AWC-NEW-${Math.floor(100 + Math.random() * 900)}`,
      brand: newBrand,
      category: newCategory,
      basePrice: Number(newBasePrice),
      pricePerSqFt: Number(newPricePerSqFt),
      specifications: {
        material: newMaterial,
        weavingMethod: newWeaving,
        origin: newOrigin,
        pattern: 'Central Medallion',
        primaryColor: 'Imperial Red',
        secondaryColors: ['Gold'],
        shape: 'Rectangular',
        pileHeightMm: 10,
        thicknessMm: 12,
        weightKg: 14,
        careInstructions: 'Professional carpet clean'
      },
      seo: {
        metaTitle: newMetaTitle || `${newProductName || 'Carpet'} | Art Wool Carpet Dubai`,
        metaDescription: newMetaDescription || `Buy luxury ${newCategory} crafted with ${newMaterial}. Premium quality carpet from ${newOrigin}.`,
        ogImage: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
        keywords: [newCategory, 'Dubai Carpet', 'Luxury Rug']
      }
    });

    setIsAddModalOpen(false);
    setNewProductName('');
    setNewSku('');
    setNewMetaTitle('');
    setNewMetaDescription('');
  };

  const handleOpenSeoModal = (product: Product) => {
    setSelectedSeoProduct(product);
    setSeoMetaTitle(product.seo?.metaTitle || `${product.name} | Art Wool Carpet`);
    setSeoMetaDescription(product.seo?.metaDescription || product.description || product.shortDescription);
    setSeoOgImage(product.seo?.ogImage || product.images[0] || '');
    setSeoKeywords(product.seo?.keywords ? product.seo.keywords.join(', ') : product.tags.join(', '));
  };

  const handleSaveSeo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeoProduct) return;

    const keywordsArray = seoKeywords.split(',').map((k) => k.trim()).filter(Boolean);

    updateProduct(selectedSeoProduct.id, {
      seo: {
        metaTitle: seoMetaTitle,
        metaDescription: seoMetaDescription,
        ogImage: seoOgImage,
        keywords: keywordsArray
      }
    });

    setSelectedSeoProduct(null);
  };

  const handleExportCsv = () => {
    const headers = [
      'ID', 'SKU', 'Barcode', 'Name', 'Brand', 'Collection', 'Category', 'Subcategory', 
      'Weaving Method', 'Material', 'Origin', 'Base Price (AED)', 'Price / SqFt (AED)', 
      'Discount %', 'Stock Qty', 'Status', 'SEO Meta Title', 'SEO Meta Description', 'SEO OG Image'
    ];

    const csvRows = [headers.join(',')];

    products.forEach((p) => {
      const row = [
        `"${p.id}"`,
        `"${p.sku}"`,
        `"${p.barcode}"`,
        `"${p.name.replace(/"/g, '""')}"`,
        `"${p.brand.replace(/"/g, '""')}"`,
        `"${p.collection.replace(/"/g, '""')}"`,
        `"${p.category.replace(/"/g, '""')}"`,
        `"${p.subcategory.replace(/"/g, '""')}"`,
        `"${p.specifications.weavingMethod}"`,
        `"${p.specifications.material.replace(/"/g, '""')}"`,
        `"${p.specifications.origin.replace(/"/g, '""')}"`,
        p.basePrice,
        p.pricePerSqFt,
        p.discountPercentage || 0,
        p.totalStock,
        `"${p.status}"`,
        `"${(p.seo?.metaTitle || '').replace(/"/g, '""')}"`,
        `"${(p.seo?.metaDescription || '').replace(/"/g, '""')}"`,
        `"${(p.seo?.ogImage || '').replace(/"/g, '""')}"`
      ];
      csvRows.push(row.join(','));
    });

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Art_Wool_Carpet_Catalog_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBulkCsvImportSim = () => {
    alert('Simulating CSV/Excel Bulk Import validation...\nValidated 15 Carpet Records successfully! Added to inventory master table.');
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* NAVIGATION TABS */}
      <div className="bg-white p-4 rounded-3xl border border-stone-200 shadow-xs flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'catalog'
                ? 'bg-amber-900 text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <LayoutList className="w-4 h-4" />
            <span>Carpet Catalog & Master Records</span>
          </button>

          <button
            onClick={() => setActiveTab('seo')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'seo'
                ? 'bg-amber-900 text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>SEO Settings & Google Metadata</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleExportCsv}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Export full product catalog and pricing list to formatted CSV"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-amber-800 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Carpet</span>
          </button>
        </div>
      </div>

      {/* TAB 1: CATALOG MASTER */}
      {activeTab === 'catalog' && (
        <>
          {/* SEARCH & FILTERS */}
          <div className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-wrap justify-between items-center gap-3">
            <div className="flex items-center gap-2 bg-stone-100 rounded-xl px-3 py-1.5 w-full sm:w-80 border border-stone-200">
              <Search className="w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Search SKU, barcode, name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="text-stone-500 font-medium">SEO Status:</span>
                <select
                  value={seoFilter}
                  onChange={(e) => setSeoFilter(e.target.value as any)}
                  className="bg-stone-100 border border-stone-200 rounded-xl px-3 py-1.5 outline-none font-semibold text-stone-800"
                >
                  <option value="All">All SEO Statuses</option>
                  <option value="SeoReady">SEO Configured</option>
                  <option value="MissingSeo">Missing SEO Tags</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-stone-500 font-medium">Category:</span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-stone-100 border border-stone-200 rounded-xl px-3 py-1.5 outline-none font-semibold text-stone-800 cursor-pointer"
                >
                  <option value="All">All Categories</option>
                  {categories && categories.length > 0 ? (
                    categories.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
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
            </div>
          </div>

          {/* PRODUCT TABLE */}
          <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-stone-100 border-b border-stone-200 text-stone-500 uppercase tracking-wider font-semibold">
                    <th className="p-3">Carpet Image & SKU</th>
                    <th className="p-3">Carpet Name</th>
                    <th className="p-3">Category & Weaving</th>
                    <th className="p-3">Material & Origin</th>
                    <th className="p-3">Base Price</th>
                    <th className="p-3">Price / Sq Ft</th>
                    <th className="p-3 text-center">SEO Metadata</th>
                    <th className="p-3 text-center">Barcode</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filtered.map((prod) => (
                    <tr key={prod.id} className="hover:bg-stone-50/80">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <img src={prod.images[0]} alt={prod.name} className="w-12 h-12 rounded-xl object-cover border border-stone-200" />
                          <div>
                            <span className="font-mono font-bold text-stone-900 block">{prod.sku}</span>
                            <span className="text-[10px] text-amber-800 font-semibold">{prod.brand}</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3">
                        <p className="font-serif font-bold text-stone-900 text-xs line-clamp-1">{prod.name}</p>
                        <p className="text-[10px] text-stone-400 font-mono">Barcode: {prod.barcode}</p>
                      </td>

                      <td className="p-3">
                        <span className="font-semibold text-stone-800 block">{prod.category}</span>
                        <span className="text-[10px] bg-stone-100 px-2 py-0.5 rounded text-stone-600">
                          {prod.specifications.weavingMethod}
                        </span>
                      </td>

                      <td className="p-3">
                        <p className="text-stone-700 line-clamp-1">{prod.specifications.material}</p>
                        <p className="text-[10px] text-stone-400">{prod.specifications.origin}</p>
                      </td>

                      <td className="p-3 font-bold text-stone-900">{formatPrice(prod.basePrice)}</td>

                      <td className="p-3 font-mono text-amber-800 font-bold">~{formatPrice(prod.pricePerSqFt)} / sq ft</td>

                      <td className="p-3 text-center">
                        <button
                          onClick={() => handleOpenSeoModal(prod)}
                          className={`px-2.5 py-1 rounded-xl border text-[10px] font-bold flex items-center gap-1 mx-auto transition-colors cursor-pointer ${
                            prod.seo?.metaTitle
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                          }`}
                        >
                          <Globe className="w-3 h-3" />
                          <span>{prod.seo?.metaTitle ? 'SEO Ready' : 'Edit SEO'}</span>
                        </button>
                      </td>

                      <td className="p-3 text-center">
                        <button
                          onClick={() => setSelectedBarcodeProduct(prod)}
                          className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg border border-stone-200 inline-flex items-center gap-1 text-[10px] font-mono cursor-pointer"
                        >
                          <QrCode className="w-3.5 h-3.5 text-amber-700" />
                          <span>{prod.barcode.slice(-4)}</span>
                        </button>
                      </td>

                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => {
                              setSelectedProductDetail(prod);
                              setActiveView('storefront');
                            }}
                            className="p-1.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                            title="View Product Page"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenEditProduct(prod)}
                            className="p-1.5 text-amber-700 hover:text-amber-900 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                            title="Edit Carpet Record"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeletingProduct(prod)}
                            className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Carpet Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* TAB 2: SEO SETTINGS TAB */}
      {activeTab === 'seo' && (
        <div className="space-y-6 animate-fadeIn">
          {/* SEO OVERVIEW STATS */}
          <div className="bg-gradient-to-r from-stone-900 to-amber-950 p-6 rounded-3xl text-white shadow-md flex flex-wrap justify-between items-center gap-4">
            <div>
              <span className="text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">Google & Social Media Search Optimization</span>
              <h2 className="font-serif text-2xl font-bold mt-1">Carpet Storefront SEO Management</h2>
              <p className="text-stone-300 text-xs mt-1 max-w-xl">
                Customize Meta Titles, Meta Descriptions, OpenGraph preview images, and target search keywords for all product pages to ensure maximum Google search visibility.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-right min-w-[200px]">
              <span className="text-[10px] text-stone-300 uppercase tracking-wider block">SEO Health Score</span>
              <p className="text-3xl font-bold text-amber-400 font-mono">
                {products.filter(p => Boolean(p.seo?.metaTitle)).length} / {products.length}
              </p>
              <span className="text-[11px] text-emerald-400 font-semibold block mt-1">
                ✓ {Math.round((products.filter(p => Boolean(p.seo?.metaTitle)).length / products.length) * 100)}% Fully Optimized
              </span>
            </div>
          </div>

          {/* SEO MANAGEMENT CARDS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {products.map((prod) => (
              <div key={prod.id} className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs space-y-4 hover:border-amber-300 transition-colors">
                <div className="flex justify-between items-start gap-3 border-b border-stone-100 pb-3">
                  <div className="flex items-center gap-3">
                    <img src={prod.images[0]} alt={prod.name} className="w-12 h-12 rounded-xl object-cover border border-stone-200" />
                    <div>
                      <span className="text-[10px] font-bold text-amber-800 uppercase font-mono">{prod.sku} • {prod.category}</span>
                      <h3 className="font-serif font-bold text-stone-900 text-sm line-clamp-1">{prod.name}</h3>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenSeoModal(prod)}
                    className="px-3 py-1.5 bg-amber-800 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs shrink-0"
                  >
                    Edit SEO Meta
                  </button>
                </div>

                {/* CURRENT SEO SETTINGS */}
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold uppercase block">Meta Title</span>
                    <p className="font-semibold text-stone-900 text-xs line-clamp-1">
                      {prod.seo?.metaTitle || <span className="text-amber-600 font-mono italic">⚠️ Not configured (Default fallback used)</span>}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] text-stone-400 font-bold uppercase block">Meta Description</span>
                    <p className="text-stone-600 text-xs line-clamp-2">
                      {prod.seo?.metaDescription || prod.description || <span className="text-stone-400 italic">No description available</span>}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 text-[11px]">
                    <div className="truncate max-w-[240px]">
                      <span className="text-stone-400 font-semibold">OG Image: </span>
                      <span className="font-mono text-stone-600 truncate">{prod.seo?.ogImage ? '✓ Configured' : 'Missing'}</span>
                    </div>

                    <div>
                      <span className="text-stone-400 font-semibold">Keywords: </span>
                      <span className="font-mono text-amber-800">{prod.seo?.keywords?.length || 0} tags</span>
                    </div>
                  </div>
                </div>

                {/* GOOGLE PREVIEW BOX */}
                <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200 space-y-1 font-sans">
                  <span className="text-[9px] font-bold uppercase text-stone-400 block tracking-wider">Google Search Result Preview</span>
                  <p className="text-[11px] text-emerald-800 font-mono truncate">https://artwoolcarpet.ae/catalog/{prod.sku.toLowerCase()}</p>
                  <p className="text-xs font-semibold text-blue-700 line-clamp-1">{prod.seo?.metaTitle || `${prod.name} | Art Wool Carpet`}</p>
                  <p className="text-[11px] text-stone-600 line-clamp-2">{prod.seo?.metaDescription || prod.description}</p>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deletingProduct && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 border border-rose-200 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-600 border-b border-rose-100 pb-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-stone-900 text-base">Confirm Product Deletion</h3>
                <p className="text-[11px] text-stone-500">Action logged in system audit trail</p>
              </div>
            </div>

            <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100 flex items-center gap-3">
              <img src={deletingProduct.images[0]} alt={deletingProduct.name} className="w-14 h-14 rounded-xl object-cover border border-rose-200" />
              <div className="text-xs">
                <p className="font-serif font-bold text-stone-900">{deletingProduct.name}</p>
                <p className="font-mono text-[11px] text-stone-500">SKU: {deletingProduct.sku}</p>
                <p className="font-bold text-amber-800">{formatPrice(deletingProduct.basePrice)}</p>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Are you sure you want to permanently remove <strong className="text-stone-900">{deletingProduct.name}</strong> from the catalog? This operation will remove all associated inventory records and create an audit log entry.
            </p>

            <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setDeletingProduct(null)}
                className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs cursor-pointer shadow-xs"
              >
                Yes, Delete Carpet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SEO METADATA MODAL */}
      {selectedSeoProduct && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-xl w-full space-y-4 border border-stone-200 shadow-2xl">
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-amber-600" />
                <h3 className="font-serif font-bold text-stone-900 text-base">Custom SEO & OpenGraph Metadata</h3>
              </div>
              <button onClick={() => setSelectedSeoProduct(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-stone-400" />
              </button>
            </div>

            <p className="text-xs text-stone-500">
              Define custom search engine titles, meta descriptions, social media OG images, and indexing keywords for <strong className="text-stone-900">{selectedSeoProduct.name}</strong>.
            </p>

            <form onSubmit={handleSaveSeo} className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between mb-1 font-semibold text-stone-700">
                  <label>Meta Title Tag *</label>
                  <span className="text-[10px] text-stone-400 font-mono">{seoMetaTitle.length} / 60 chars</span>
                </div>
                <input
                  type="text"
                  required
                  value={seoMetaTitle}
                  onChange={(e) => setSeoMetaTitle(e.target.value)}
                  placeholder="e.g. Royal Tabriz Persian Silk Carpet | Art Wool Carpet Dubai"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1 font-semibold text-stone-700">
                  <label>Meta Description Tag *</label>
                  <span className="text-[10px] text-stone-400 font-mono">{seoMetaDescription.length} / 160 chars</span>
                </div>
                <textarea
                  rows={3}
                  required
                  value={seoMetaDescription}
                  onChange={(e) => setSeoMetaDescription(e.target.value)}
                  placeholder="Summarize product for Google search snippets..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">OpenGraph (OG) Image URL</label>
                  <input
                    type="url"
                    value={seoOgImage}
                    onChange={(e) => setSeoOgImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Target Keywords (Comma-separated)</label>
                  <input
                    type="text"
                    value={seoKeywords}
                    onChange={(e) => setSeoKeywords(e.target.value)}
                    placeholder="Persian Carpet, Silk Rug, Luxury Rug Dubai"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                  />
                </div>
              </div>

              {/* LIVE GOOGLE SEARCH SNIPPET PREVIEW */}
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-1 font-sans">
                <span className="text-[10px] font-bold uppercase text-stone-400 block mb-1 tracking-wider">Live Google Search Result Preview</span>
                <p className="text-xs text-emerald-800 font-mono truncate">https://artwoolcarpet.ae/catalog/{selectedSeoProduct.sku.toLowerCase()}</p>
                <p className="text-sm font-semibold text-blue-700 line-clamp-1 hover:underline cursor-pointer">{seoMetaTitle || 'Carpet Title'}</p>
                <p className="text-xs text-stone-600 line-clamp-2">{seoMetaDescription || 'Carpet description snippet...'}</p>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setSelectedSeoProduct(null)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-800 hover:bg-amber-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-xs"
                >
                  Save SEO Metadata
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BARCODE PREVIEW MODAL */}
      {selectedBarcodeProduct && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 text-center border border-stone-200 shadow-2xl">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-serif font-bold text-stone-900 text-sm">Carpet Inventory Barcode Label</h3>
              <button onClick={() => setSelectedBarcodeProduct(null)} className="cursor-pointer">
                <X className="w-4 h-4 text-stone-400" />
              </button>
            </div>

            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-2">
              <p className="font-serif font-bold text-stone-900 text-sm">{selectedBarcodeProduct.name}</p>
              <p className="font-mono text-xs text-amber-800 font-bold">SKU: {selectedBarcodeProduct.sku}</p>
              
              {/* Simulated Barcode lines */}
              <div className="bg-white p-3 border rounded-xl flex flex-col items-center justify-center space-y-1">
                <div className="flex items-center gap-1 h-12">
                  {[...Array(24)].map((_, i) => (
                    <span
                      key={i}
                      className={`h-full ${i % 3 === 0 ? 'w-1.5 bg-black' : i % 2 === 0 ? 'w-0.5 bg-black' : 'w-1 bg-black'}`}
                    />
                  ))}
                </div>
                <span className="font-mono text-xs tracking-widest text-stone-900 font-bold">{selectedBarcodeProduct.barcode}</span>
              </div>

              <p className="text-[10px] text-stone-400">Scan at Warehouse Dispatch or POS Checkout</p>
            </div>

            <button
              onClick={() => {
                alert('Sent Barcode Label to Thermal Printer!');
                setSelectedBarcodeProduct(null);
              }}
              className="w-full py-2.5 bg-stone-900 text-white font-bold rounded-xl text-xs cursor-pointer"
            >
              Print Label (EAN-13 / QR)
            </button>
          </div>
        </div>
      )}

      {/* ADVANCED CARPET CATALOG MODAL */}
      <AdvancedCarpetModal
        isOpen={isAddModalOpen || editingProduct !== null}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveAdvancedCarpet}
        initialProduct={editingProduct}
      />

    </div>
  );
};
