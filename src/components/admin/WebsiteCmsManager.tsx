import React, { useState } from 'react';
import { Sliders, Image, Plus, Trash2, Edit, Save, Globe, Eye, EyeOff, ArrowUp, ArrowDown, Move, Check, Phone, Mail, MapPin, DollarSign, X, Palette, Sparkles, Video, Upload, Play, Film } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { HeroSlide } from '../../types';

export const WebsiteCmsManager: React.FC = () => {
  const {
    siteSettings,
    updateSiteSettings,
    addHeroSlide,
    updateHeroSlide,
    deleteHeroSlide,
    reorderHeroSlides,
    toggleHeroSlideActive
  } = useAdmin();

  // Local state for General Site Settings Form
  const [settingsForm, setSettingsForm] = useState({ ...siteSettings });
  const [isSavedAlert, setIsSavedAlert] = useState(false);

  // Hero Slide Modal State
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // Bottom Banner Modal State
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);
  const [bannerFormData, setBannerFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    badge: 'VIP Service',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    buttonText: 'Explore Collection',
    buttonLink: '#catalog',
    position: 'bottom-left' as 'bottom-left' | 'bottom-right' | 'bottom-full' | 'middle',
    isActive: true,
    bgColor: '#EFECE6'
  });

  const bottomBanners = siteSettings.bottomBanners || [];
  const rugAreas = siteSettings.rugAreas || [];
  const rugColors = siteSettings.rugColors || [];

  // Rug Area CMS Modal State
  const [isAreaModalOpen, setIsAreaModalOpen] = useState(false);
  const [editingAreaId, setEditingAreaId] = useState<string | null>(null);
  const [areaFormData, setAreaFormData] = useState({
    title: '',
    sizeFilterValue: '',
    svgType: '4x6' as 'runner' | '2x3' | '3x5' | '4x6' | '5x7' | '6x9' | '8x10' | '9x12' | '10x14' | 'round' | 'bath' | 'doormat',
    isActive: true
  });

  const handleOpenAddArea = () => {
    setEditingAreaId(null);
    setAreaFormData({
      title: 'New Area Size',
      sizeFilterValue: '5x7',
      svgType: '5x7',
      isActive: true
    });
    setIsAreaModalOpen(true);
  };

  const handleOpenEditArea = (area: any) => {
    setEditingAreaId(area.id);
    setAreaFormData({
      title: area.title,
      sizeFilterValue: area.sizeFilterValue,
      svgType: area.svgType || '4x6',
      isActive: area.isActive !== false
    });
    setIsAreaModalOpen(true);
  };

  const handleSaveArea = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...rugAreas];
    if (editingAreaId) {
      const idx = updated.findIndex((a) => a.id === editingAreaId);
      if (idx !== -1) updated[idx] = { ...updated[idx], ...areaFormData };
    } else {
      updated.push({ id: `area-${Date.now()}`, ...areaFormData });
    }
    updateSiteSettings({ rugAreas: updated });
    setIsAreaModalOpen(false);
  };

  const toggleAreaActive = (id: string) => {
    const updated = rugAreas.map((a) => (a.id === id ? { ...a, isActive: !a.isActive } : a));
    updateSiteSettings({ rugAreas: updated });
  };

  const deleteArea = (id: string) => {
    const updated = rugAreas.filter((a) => a.id !== id);
    updateSiteSettings({ rugAreas: updated });
  };

  // Rug Color CMS Modal State
  const [isColorModalOpen, setIsColorModalOpen] = useState(false);
  const [editingColorId, setEditingColorId] = useState<string | null>(null);
  const [colorFormData, setColorFormData] = useState({
    title: '',
    colorFilterValue: '',
    primaryHex: '#3b82f6',
    secondaryHex: '',
    isSplit: false,
    isActive: true
  });

  const handleOpenAddColor = () => {
    setEditingColorId(null);
    setColorFormData({
      title: 'New Color Swatch',
      colorFilterValue: 'Blue',
      primaryHex: '#3b82f6',
      secondaryHex: '#1d4ed8',
      isSplit: false,
      isActive: true
    });
    setIsColorModalOpen(true);
  };

  const handleOpenEditColor = (color: any) => {
    setEditingColorId(color.id);
    setColorFormData({
      title: color.title,
      colorFilterValue: color.colorFilterValue,
      primaryHex: color.primaryHex || '#3b82f6',
      secondaryHex: color.secondaryHex || '',
      isSplit: !!color.isSplit,
      isActive: color.isActive !== false
    });
    setIsColorModalOpen(true);
  };

  const handleSaveColor = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...rugColors];
    if (editingColorId) {
      const idx = updated.findIndex((c) => c.id === editingColorId);
      if (idx !== -1) updated[idx] = { ...updated[idx], ...colorFormData };
    } else {
      updated.push({ id: `color-${Date.now()}`, ...colorFormData });
    }
    updateSiteSettings({ rugColors: updated });
    setIsColorModalOpen(false);
  };

  const toggleColorActive = (id: string) => {
    const updated = rugColors.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c));
    updateSiteSettings({ rugColors: updated });
  };

  const deleteColor = (id: string) => {
    const updated = rugColors.filter((c) => c.id !== id);
    updateSiteSettings({ rugColors: updated });
  };

  // Color Guides Collection CMS State
  const colorGuides = siteSettings.colorGuides || [];
  const [isColorGuideModalOpen, setIsColorGuideModalOpen] = useState(false);
  const [editingColorGuideId, setEditingColorGuideId] = useState<string | null>(null);
  const [colorGuideFormData, setColorGuideFormData] = useState({
    title: '',
    colorFilterValue: '',
    imageUrl: '',
    primaryHex: '#8B5A2B',
    secondaryHex: '#D2B48C',
    description: '',
    featuredTags: ['LivingRoom', 'Silk'],
    isActive: true
  });

  const handleOpenAddColorGuide = () => {
    setEditingColorGuideId(null);
    setColorGuideFormData({
      title: 'Warm Earth Tones Collection',
      colorFilterValue: 'Brown',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      primaryHex: '#8B5A2B',
      secondaryHex: '#D2B48C',
      description: 'Handcrafted terracotta, warm oak, and amber wool rugs for cozy living spaces.',
      featuredTags: ['EarthTones', 'Terracotta'],
      isActive: true
    });
    setIsColorGuideModalOpen(true);
  };

  const handleOpenEditColorGuide = (guide: any) => {
    setEditingColorGuideId(guide.id);
    setColorGuideFormData({
      title: guide.title,
      colorFilterValue: guide.colorFilterValue,
      imageUrl: guide.imageUrl,
      primaryHex: guide.primaryHex || '#8B5A2B',
      secondaryHex: guide.secondaryHex || '',
      description: guide.description || '',
      featuredTags: guide.featuredTags || [],
      isActive: guide.isActive !== false
    });
    setIsColorGuideModalOpen(true);
  };

  const handleSaveColorGuide = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...colorGuides];
    if (editingColorGuideId) {
      const idx = updated.findIndex((cg) => cg.id === editingColorGuideId);
      if (idx !== -1) updated[idx] = { ...updated[idx], ...colorGuideFormData };
    } else {
      updated.push({ id: `colorguide-${Date.now()}`, ...colorGuideFormData });
    }
    updateSiteSettings({ colorGuides: updated });
    setIsColorGuideModalOpen(false);
  };

  const deleteColorGuide = (id: string) => {
    const updated = colorGuides.filter((cg) => cg.id !== id);
    updateSiteSettings({ colorGuides: updated });
  };

  // Perfect Rugs For Each Area (Room Categories) CMS State
  const roomAreaCategories = siteSettings.roomAreaCategories || [];
  const [isRoomCategoryModalOpen, setIsRoomCategoryModalOpen] = useState(false);
  const [editingRoomCategoryId, setEditingRoomCategoryId] = useState<string | null>(null);
  const [roomCategoryFormData, setRoomCategoryFormData] = useState({
    title: '',
    recommendedSize: '',
    sizeFilterValue: '',
    imageUrl: '',
    description: '',
    layoutAdvice: '',
    badge: 'Popular Choice',
    isActive: true
  });

  const handleOpenAddRoomCategory = () => {
    setEditingRoomCategoryId(null);
    setRoomCategoryFormData({
      title: 'Grand Living Room',
      recommendedSize: '8x10 or 9x12 Feet',
      sizeFilterValue: '8x10',
      imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      description: 'Anchor main sofas and armchairs with generous 8x10 or 9x12 hand-knotted room centerpieces.',
      layoutAdvice: 'All front furniture legs should rest firmly on the carpet border.',
      badge: 'Living Space',
      isActive: true
    });
    setIsRoomCategoryModalOpen(true);
  };

  const handleOpenEditRoomCategory = (item: any) => {
    setEditingRoomCategoryId(item.id);
    setRoomCategoryFormData({
      title: item.title,
      recommendedSize: item.recommendedSize,
      sizeFilterValue: item.sizeFilterValue,
      imageUrl: item.imageUrl,
      description: item.description,
      layoutAdvice: item.layoutAdvice || '',
      badge: item.badge || 'Room Guide',
      isActive: item.isActive !== false
    });
    setIsRoomCategoryModalOpen(true);
  };

  const handleSaveRoomCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...roomAreaCategories];
    if (editingRoomCategoryId) {
      const idx = updated.findIndex((r) => r.id === editingRoomCategoryId);
      if (idx !== -1) updated[idx] = { ...updated[idx], ...roomCategoryFormData };
    } else {
      updated.push({ id: `roomcat-${Date.now()}`, ...roomCategoryFormData });
    }
    updateSiteSettings({ roomAreaCategories: updated });
    setIsRoomCategoryModalOpen(false);
  };

  const deleteRoomCategory = (id: string) => {
    const updated = roomAreaCategories.filter((r) => r.id !== id);
    updateSiteSettings({ roomAreaCategories: updated });
  };

  const handleOpenAddBanner = () => {
    setEditingBannerId(null);
    setBannerFormData({
      title: 'New Royal Promotional Banner',
      subtitle: 'EXCLUSIVE UAE PROMOTION',
      description: 'Special promotion for hand-knotted luxury carpets and villa trials.',
      badge: 'Limited Offer',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      buttonText: 'Book Villa Trial',
      buttonLink: '#custom-quote',
      position: 'bottom-left',
      isActive: true,
      bgColor: '#EFECE6'
    });
    setIsBannerModalOpen(true);
  };

  const handleOpenEditBanner = (banner: any) => {
    setEditingBannerId(banner.id);
    setBannerFormData({
      title: banner.title,
      subtitle: banner.subtitle || '',
      description: banner.description,
      badge: banner.badge || 'VIP Service',
      imageUrl: banner.imageUrl,
      buttonText: banner.buttonText || 'Learn More',
      buttonLink: banner.buttonLink || '#catalog',
      position: banner.position || 'bottom-left',
      isActive: banner.isActive !== false,
      bgColor: banner.bgColor || '#EFECE6'
    });
    setIsBannerModalOpen(true);
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...bottomBanners];
    if (editingBannerId) {
      const idx = updated.findIndex((b) => b.id === editingBannerId);
      if (idx !== -1) {
        updated[idx] = { ...updated[idx], ...bannerFormData };
      }
    } else {
      updated.push({
        id: `banner-bottom-${Date.now()}`,
        ...bannerFormData
      });
    }
    updateSiteSettings({ bottomBanners: updated });
    setIsBannerModalOpen(false);
  };

  const toggleBannerActive = (bannerId: string) => {
    const updated = bottomBanners.map((b) =>
      b.id === bannerId ? { ...b, isActive: !b.isActive } : b
    );
    updateSiteSettings({ bottomBanners: updated });
  };

  const deleteBanner = (bannerId: string) => {
    const updated = bottomBanners.filter((b) => b.id !== bannerId);
    updateSiteSettings({ bottomBanners: updated });
  };

  const [slideFormData, setSlideFormData] = useState<Partial<HeroSlide>>({
    title: '',
    subtitle: '',
    desc: '',
    badge: 'Exclusive Collection',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    videoUrl: '',
    mediaType: 'image',
    categoryTarget: 'Persian Carpets',
    isCustomSlide: false,
    isActive: true
  });

  const sampleCraftsmanVideos = [
    { label: 'Artisan Loom Weaving HD', url: 'https://assets.mixkit.co/videos/preview/mixkit-weaver-working-on-a-loom-41559-large.mp4' },
    { label: 'Craftsman Yarn Dyeing HD', url: 'https://assets.mixkit.co/videos/preview/mixkit-hands-working-with-fabric-and-dyes-41558-large.mp4' },
    { label: 'Traditional Wool Spinning HD', url: 'https://assets.mixkit.co/videos/preview/mixkit-spinning-yarn-on-a-wooden-wheel-41560-large.mp4' }
  ];

  const sampleMasterworkPhotos = [
    { label: 'Royal Tabriz Silk Medallion', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80' },
    { label: 'Anatolian Sultan Vintage Wool', url: 'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=1600&q=80' },
    { label: 'Nordic Organic Plush Wool', url: 'https://images.unsplash.com/photo-1545232979-fbf34fc366c4?auto=format&fit=crop&w=1600&q=80' }
  ];

  const handleVideoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
      alert('Video file size is above 50MB. Please select a smaller video under 50MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      const result = evt.target?.result as string;
      setSlideFormData((prev) => ({
        ...prev,
        mediaType: 'video',
        videoUrl: result
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 20 * 1024 * 1024) {
      alert('Image file size is above 20MB. Please select a smaller image under 20MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      const result = evt.target?.result as string;
      setSlideFormData((prev) => ({
        ...prev,
        image: result
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveGeneralSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(settingsForm);
    setIsSavedAlert(true);
    setTimeout(() => setIsSavedAlert(false), 3000);
  };

  const handleOpenNewSlide = () => {
    setEditingSlide(null);
    setSlideFormData({
      title: 'New Heritage Collection',
      subtitle: 'HAND-KNOTTED LUXURY CARPETS',
      desc: 'Premium carpet masterworks curated for luxury residences.',
      badge: 'Royal Persian Heritage',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
      videoUrl: '',
      mediaType: 'image',
      categoryTarget: 'Persian Carpets',
      isCustomSlide: false,
      isActive: true
    });
    setIsSlideModalOpen(true);
  };

  const handleOpenEditSlide = (slide: HeroSlide) => {
    setEditingSlide(slide);
    setSlideFormData({ ...slide });
    setIsSlideModalOpen(true);
  };

  const handleSaveSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSlide) {
      updateHeroSlide(editingSlide.id, slideFormData);
    } else {
      addHeroSlide(slideFormData as HeroSlide);
    }
    setIsSlideModalOpen(false);
  };

  const handleMoveSlide = (index: number, direction: 'up' | 'down') => {
    const slides = [...siteSettings.heroSlides];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= slides.length) return;

    const temp = slides[index];
    slides[index] = slides[targetIndex];
    slides[targetIndex] = temp;
    reorderHeroSlides(slides);
  };

  // Drag and Drop reordering
  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
  };

  const handleDrop = (index: number) => {
    if (draggedIndex === null || draggedIndex === index) return;
    const slides = [...siteSettings.heroSlides];
    const [draggedItem] = slides.splice(draggedIndex, 1);
    slides.splice(index, 0, draggedItem);
    setDraggedIndex(null);
    reorderHeroSlides(slides);
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* HEADER BAR */}
      <div className="flex flex-wrap justify-between items-center gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 font-bold text-[10px] uppercase tracking-wider rounded-full mb-1">
            <Globe className="w-3.5 h-3.5 text-amber-700" /> Website CMS & Storefront Control
          </span>
          <h2 className="font-serif text-2xl font-bold text-stone-900">
            Storefront CMS & Banner Control Panel
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Manage top header announcements, homepage hero sliders, contact details, and site settings in real-time.
          </p>
        </div>

        {isSavedAlert && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-2xl text-xs font-bold animate-fade-in">
            <Check className="w-4 h-4 text-emerald-700" /> Site settings updated live across storefront!
          </div>
        )}
      </div>

      {/* 1. TOP ANNOUNCEMENT BAR & GLOBAL SITE SETTINGS */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-stone-100 pb-4">
          <h3 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
            <Sliders className="w-5 h-5 text-amber-700" /> Header Announcement & Store Information
          </h3>
        </div>

        <form onSubmit={handleSaveGeneralSettings} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          
          <div className="space-y-4 md:col-span-2">
            <label className="block font-bold text-stone-800">
              Top Announcement Header Bar Text
            </label>
            <input
              type="text"
              value={settingsForm.announcementText}
              onChange={(e) => setSettingsForm({ ...settingsForm, announcementText: e.target.value })}
              className="w-full p-3 bg-stone-50 border border-stone-200 rounded-2xl text-xs font-medium text-stone-900 outline-none focus:border-amber-500"
              placeholder="e.g. 🌟 SPECIAL RAMADAN OFFER: FREE WHITE-GLOVE DELIVERY ON ALL ORDERS OVER AED 2,000"
            />
          </div>

          <div className="space-y-2">
            <label className="block font-bold text-stone-800 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-amber-700" /> Hotline Phone Number
            </label>
            <input
              type="text"
              value={settingsForm.hotlinePhone}
              onChange={(e) => setSettingsForm({ ...settingsForm, hotlinePhone: e.target.value })}
              className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="block font-bold text-stone-800 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-700" /> Support Email
            </label>
            <input
              type="email"
              value={settingsForm.supportEmail}
              onChange={(e) => setSettingsForm({ ...settingsForm, supportEmail: e.target.value })}
              className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="block font-bold text-stone-800 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-700" /> Showroom Address
            </label>
            <input
              type="text"
              value={settingsForm.showroomAddress}
              onChange={(e) => setSettingsForm({ ...settingsForm, showroomAddress: e.target.value })}
              className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="block font-bold text-stone-800 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-amber-700" /> Free Shipping Threshold (AED)
            </label>
            <input
              type="number"
              value={settingsForm.freeShippingThresholdAED}
              onChange={(e) => setSettingsForm({ ...settingsForm, freeShippingThresholdAED: Number(e.target.value) })}
              className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold"
            />
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Live Site Settings
            </button>
          </div>
        </form>
      </div>

      {/* 2. HERO SLIDER BANNERS CRUD SECTION */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-stone-100 pb-4">
          <div>
            <h3 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
              <Image className="w-5 h-5 text-amber-700" /> Homepage Hero Banner Sliders
            </h3>
            <p className="text-xs text-stone-500">
              Manage the clear hero slider banners displayed at the top of the storefront.
            </p>
          </div>

          <button
            onClick={handleOpenNewSlide}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add New Hero Banner
          </button>
        </div>

        {/* BANNERS LIST GRID WITH DRAG & DROP AND TOGGLE VISIBILITY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteSettings.heroSlides.map((slide, index) => {
            const isActive = slide.isActive !== false;

            return (
              <div
                key={slide.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={() => handleDrop(index)}
                className={`border rounded-2xl overflow-hidden bg-stone-50/50 shadow-xs space-y-3 flex flex-col justify-between transition-all ${
                  draggedIndex === index ? 'opacity-40 scale-98 border-amber-500' : 'border-stone-200'
                } ${!isActive ? 'opacity-65 bg-stone-100' : ''}`}
              >
                <div className="relative h-44 overflow-hidden bg-stone-200 group">
                  {slide.mediaType === 'video' || slide.videoUrl ? (
                    <video
                      src={slide.videoUrl}
                      poster={slide.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover object-center"
                    />
                  )}

                  {(slide.mediaType === 'video' || slide.videoUrl) && (
                    <span className="absolute bottom-2 left-2 px-2.5 py-0.5 bg-stone-900/85 text-amber-300 border border-amber-400/50 font-bold text-[10px] rounded-full backdrop-blur-xs flex items-center gap-1 z-10">
                      <Video className="w-3 h-3 text-amber-400" /> Video
                    </span>
                  )}

                  <div className="absolute top-2 left-2 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 bg-stone-900/80 text-white font-bold text-[10px] rounded-full backdrop-blur-xs flex items-center gap-1">
                      <Move className="w-3 h-3 text-amber-400 cursor-grab" /> #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleHeroSlideActive(slide.id)}
                      className={`px-2 py-0.5 font-bold text-[10px] rounded-full flex items-center gap-1 cursor-pointer shadow-xs ${
                        isActive
                          ? 'bg-emerald-600 text-white'
                          : 'bg-stone-700 text-stone-200'
                      }`}
                      title="Click to toggle banner visibility on storefront"
                    >
                      {isActive ? (
                        <>
                          <Eye className="w-3 h-3" /> Live
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" /> Hidden
                        </>
                      )}
                    </button>
                  </div>

                  <span className="absolute top-2 right-2 px-2 py-0.5 bg-amber-100/90 text-amber-900 border border-amber-300 font-bold text-[10px] rounded-md backdrop-blur-xs">
                    {slide.badge}
                  </span>

                  {/* REORDER ARROWS OVERLAY */}
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-stone-900/70 p-1 rounded-xl backdrop-blur-xs">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleMoveSlide(index, 'up')}
                      className="p-1 text-white hover:text-amber-400 disabled:opacity-30 cursor-pointer"
                      title="Move Banner Left/Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === siteSettings.heroSlides.length - 1}
                      onClick={() => handleMoveSlide(index, 'down')}
                      className="p-1 text-white hover:text-amber-400 disabled:opacity-30 cursor-pointer"
                      title="Move Banner Right/Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-2 flex-1">
                  <p className="text-[10px] font-bold tracking-wider text-amber-800 uppercase flex justify-between">
                    <span>{slide.subtitle}</span>
                    {!isActive && <span className="text-rose-600 font-bold">(Inactive)</span>}
                  </p>
                  <h4 className="font-serif font-bold text-stone-900 text-sm line-clamp-2">
                    {slide.title}
                  </h4>
                  <p className="text-xs text-stone-600 line-clamp-2">
                    {slide.desc}
                  </p>
                </div>

                <div className="p-3 bg-white border-t border-stone-200 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-stone-500">
                    Target: {slide.isCustomSlide ? 'Custom Quote Modal' : slide.categoryTarget}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleHeroSlideActive(slide.id)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isActive
                          ? 'text-emerald-700 hover:bg-emerald-50'
                          : 'text-stone-400 hover:bg-stone-100'
                      }`}
                      title={isActive ? 'Hide Banner' : 'Show Banner'}
                    >
                      {isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => handleOpenEditSlide(slide)}
                      className="p-1.5 text-stone-600 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                      title="Edit Banner"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteHeroSlide(slide.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete Banner"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. BOTTOM PROMOTIONAL BANNERS CMS MANAGER PANEL */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-stone-100 pb-4">
          <div>
            <h3 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
              <Image className="w-5 h-5 text-amber-700" /> Storefront Bottom Promotional Banners
            </h3>
            <p className="text-xs text-stone-500">
              Manage promotional banner cards displayed at the lower area of the storefront for home trials, guarantees, and custom service showcases.
            </p>
          </div>

          <button
            onClick={handleOpenAddBanner}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Bottom CMS Banner
          </button>
        </div>

        {/* BOTTOM BANNERS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bottomBanners.map((banner) => {
            const isActive = banner.isActive !== false;

            return (
              <div
                key={banner.id}
                className={`border rounded-2xl overflow-hidden bg-stone-50/50 shadow-xs flex flex-col justify-between transition-all ${
                  !isActive ? 'opacity-60 bg-stone-100' : 'border-stone-200'
                }`}
              >
                <div className="relative h-48 overflow-hidden bg-stone-200">
                  <img
                    src={banner.imageUrl}
                    alt={banner.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleBannerActive(banner.id)}
                      className={`px-2 py-0.5 font-bold text-[10px] rounded-full flex items-center gap-1 cursor-pointer shadow-xs ${
                        isActive
                          ? 'bg-emerald-600 text-white'
                          : 'bg-stone-700 text-stone-200'
                      }`}
                    >
                      {isActive ? (
                        <>
                          <Eye className="w-3 h-3" /> Live
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" /> Hidden
                        </>
                      )}
                    </button>
                  </div>

                  {banner.badge && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 bg-amber-100/90 text-amber-900 border border-amber-300 font-bold text-[10px] rounded-md backdrop-blur-xs">
                      {banner.badge}
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-2 flex-1">
                  {banner.subtitle && (
                    <p className="text-[10px] font-bold tracking-wider text-amber-800 uppercase">
                      {banner.subtitle}
                    </p>
                  )}
                  <h4 className="font-serif font-bold text-stone-900 text-sm">
                    {banner.title}
                  </h4>
                  <p className="text-xs text-stone-600 line-clamp-2">
                    {banner.description}
                  </p>
                </div>

                <div className="p-3 bg-white border-t border-stone-200 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-stone-500">
                    CTA: {banner.buttonText} → {banner.buttonLink}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleBannerActive(banner.id)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isActive
                          ? 'text-emerald-700 hover:bg-emerald-50'
                          : 'text-stone-400 hover:bg-stone-100'
                      }`}
                      title={isActive ? 'Hide Banner' : 'Show Banner'}
                    >
                      {isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenEditBanner(banner)}
                      className="p-1.5 text-stone-600 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                      title="Edit Banner"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteBanner(banner.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete Banner"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3.5. PERFECT RUGS FOR EACH AREA CMS MANAGER PANEL */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-stone-100 pb-4">
          <div>
            <h3 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
              <Sliders className="w-5 h-5 text-amber-700" /> Perfect Rugs For Each Area CMS
            </h3>
            <p className="text-xs text-stone-500">
              Manage room size guides (Runner, 2×3, 3×5, 4×6, 5×7, 8×10, Round, Bath, Doormats, etc.) shown on the storefront.
            </p>
          </div>

          <button
            onClick={handleOpenAddArea}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Room Area Guide
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {rugAreas.map((area) => (
            <div
              key={area.id}
              className={`border rounded-2xl p-3 bg-stone-50 flex flex-col justify-between space-y-2 relative ${
                !area.isActive ? 'opacity-50' : 'border-stone-200'
              }`}
            >
              <div className="text-center space-y-1">
                <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-bold rounded-full uppercase">
                  {area.svgType}
                </span>
                <p className="font-bold text-xs text-stone-900 truncate">{area.title}</p>
                <p className="text-[10px] font-mono text-stone-500">Filter: {area.sizeFilterValue}</p>
              </div>

              <div className="flex justify-between items-center border-t border-stone-200 pt-2">
                <button
                  type="button"
                  onClick={() => toggleAreaActive(area.id)}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer ${
                    area.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  {area.isActive ? 'Active' : 'Off'}
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEditArea(area)}
                    className="p-1 text-stone-600 hover:text-amber-700 rounded cursor-pointer"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteArea(area.id)}
                    className="p-1 text-stone-400 hover:text-rose-600 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3.6. PERFECT COLORS FOR CARPETS & RUGS CMS MANAGER PANEL */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-stone-100 pb-4">
          <div>
            <h3 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
              <Globe className="w-5 h-5 text-amber-700" /> Perfect Colors for Carpets & Rugs CMS
            </h3>
            <p className="text-xs text-stone-500">
              Manage color swatches (Blue, Natural & Neutral, Green, Multicolor, Black & White, Red & Burgundy, etc.) shown on the storefront.
            </p>
          </div>

          <button
            onClick={handleOpenAddColor}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Color Swatch
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {rugColors.map((colorItem) => (
            <div
              key={colorItem.id}
              className={`border rounded-2xl p-3 bg-stone-50 flex flex-col justify-between space-y-2 relative ${
                !colorItem.isActive ? 'opacity-50' : 'border-stone-200'
              }`}
            >
              <div className="flex flex-col items-center space-y-2 text-center">
                <div className="w-10 h-10 rounded-full border border-stone-300 shadow-xs overflow-hidden relative">
                  {colorItem.isSplit && colorItem.secondaryHex ? (
                    <div
                      className="w-full h-full"
                      style={{
                        background: `linear-gradient(135deg, ${colorItem.primaryHex} 0%, ${colorItem.primaryHex} 50%, ${colorItem.secondaryHex} 50%, ${colorItem.secondaryHex} 100%)`
                      }}
                    />
                  ) : (
                    <div className="w-full h-full" style={{ backgroundColor: colorItem.primaryHex }} />
                  )}
                </div>
                <div>
                  <p className="font-bold text-xs text-stone-900 truncate">{colorItem.title}</p>
                  <p className="text-[10px] font-mono text-stone-500">Match: {colorItem.colorFilterValue}</p>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-stone-200 pt-2">
                <button
                  type="button"
                  onClick={() => toggleColorActive(colorItem.id)}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer ${
                    colorItem.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  {colorItem.isActive ? 'Active' : 'Off'}
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEditColor(colorItem)}
                    className="p-1 text-stone-600 hover:text-amber-700 rounded cursor-pointer"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteColor(colorItem.id)}
                    className="p-1 text-stone-400 hover:text-rose-600 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3.7. CURATED COLOR GUIDES CMS MANAGER SECTION */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-stone-100 pb-4">
          <div>
            <h3 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
              <Palette className="w-5 h-5 text-amber-700" /> Color Guide Collections CMS
            </h3>
            <p className="text-xs text-stone-500">
              Curate color-themed carpet collections (Warm Earth Tones, Cool Blues, Royal Emeralds, Natural Neutrals) with representative lifestyle imagery on the storefront.
            </p>
          </div>

          <button
            onClick={handleOpenAddColorGuide}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Color Guide Collection
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colorGuides.map((guide) => {
            const isActive = guide.isActive !== false;

            return (
              <div
                key={guide.id}
                className={`border rounded-2xl overflow-hidden bg-stone-50/50 shadow-xs flex flex-col justify-between transition-all ${
                  !isActive ? 'opacity-60 bg-stone-100' : 'border-stone-200'
                }`}
              >
                <div className="relative h-44 overflow-hidden bg-stone-200">
                  <img
                    src={guide.imageUrl}
                    alt={guide.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute top-2 left-2">
                    <span className={`px-2 py-0.5 font-bold text-[10px] rounded-full shadow-xs ${
                      isActive ? 'bg-emerald-600 text-white' : 'bg-stone-700 text-stone-200'
                    }`}>
                      {isActive ? 'Live' : 'Hidden'}
                    </span>
                  </div>

                  {/* Swatch Circle Overlay */}
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs p-1 rounded-xl shadow border border-stone-200 flex items-center gap-1">
                    <div className="w-4 h-4 rounded-full border border-stone-300" style={{ backgroundColor: guide.primaryHex }} />
                    {guide.secondaryHex && (
                      <div className="w-4 h-4 rounded-full border border-stone-300" style={{ backgroundColor: guide.secondaryHex }} />
                    )}
                  </div>
                </div>

                <div className="p-4 space-y-2 flex-1">
                  <h4 className="font-serif font-bold text-stone-900 text-sm">
                    {guide.title}
                  </h4>
                  <p className="text-xs text-stone-600 line-clamp-2">
                    {guide.description}
                  </p>
                  <p className="text-[10px] font-mono text-amber-800">
                    Filter Match Key: {guide.colorFilterValue}
                  </p>
                </div>

                <div className="p-3 bg-white border-t border-stone-200 flex justify-between items-center">
                  <span className="text-[10px] font-mono text-stone-400">
                    {guide.featuredTags?.join(', ')}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEditColorGuide(guide)}
                      className="p-1.5 text-stone-600 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                      title="Edit Color Guide"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteColorGuide(guide.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete Color Guide"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3.8. PERFECT RUGS FOR EACH AREA (ROOM CATEGORIES WITH UPLOADED IMAGES & HOMEPAGE PREVIEW) */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-stone-100 pb-4">
          <div>
            <h3 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-700" /> Perfect Rugs For Each Area Sub-Module
            </h3>
            <p className="text-xs text-stone-500">
              Upload room images, titles, recommended sizes, and layout advice for specific room types (e.g., Living Room, Bedroom, Dining Room, Foyer) with live homepage preview.
            </p>
          </div>

          <button
            onClick={handleOpenAddRoomCategory}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Room Category Image
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roomAreaCategories.map((item) => {
            const isActive = item.isActive !== false;

            return (
              <div
                key={item.id}
                className={`border rounded-2xl overflow-hidden bg-stone-50/50 shadow-xs flex flex-col justify-between transition-all ${
                  !isActive ? 'opacity-60 bg-stone-100' : 'border-stone-200'
                }`}
              >
                <div className="relative h-48 overflow-hidden bg-stone-200">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute top-2 left-2">
                    <span className={`px-2 py-0.5 font-bold text-[10px] rounded-full shadow-xs ${
                      isActive ? 'bg-emerald-600 text-white' : 'bg-stone-700 text-stone-200'
                    }`}>
                      {isActive ? 'Live' : 'Hidden'}
                    </span>
                  </div>

                  {item.badge && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 bg-stone-900/90 text-amber-300 font-bold text-[10px] rounded-md backdrop-blur-xs">
                      {item.badge}
                    </span>
                  )}
                  <span className="absolute bottom-2 right-2 bg-amber-800/90 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                    {item.recommendedSize}
                  </span>
                </div>

                <div className="p-4 space-y-2 flex-1">
                  <h4 className="font-serif font-bold text-stone-900 text-sm">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-600 line-clamp-2">
                    {item.description}
                  </p>
                  {item.layoutAdvice && (
                    <p className="text-[10px] font-mono text-amber-800 bg-amber-50 p-1.5 rounded-lg border border-amber-200/60">
                      💡 {item.layoutAdvice}
                    </p>
                  )}
                </div>

                <div className="p-3 bg-white border-t border-stone-200 flex justify-between items-center">
                  <span className="text-[10px] font-mono text-stone-400">
                    Filter: {item.sizeFilterValue}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEditRoomCategory(item)}
                      className="p-1.5 text-stone-600 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                      title="Edit Room Category"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteRoomCategory(item.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete Room Category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* HOMEPAGE SECTION PREVIEW BOX */}
        <div className="pt-4 border-t border-stone-200 bg-stone-50/80 p-5 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-900 font-mono">
              👁️ Homepage Front-End Render Preview
            </span>
            <span className="text-[11px] text-stone-500">Live view of how 'Perfect Rugs For Each Area' renders on home page</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 rounded-xl border border-stone-200 shadow-inner">
            {roomAreaCategories.slice(0, 3).map((item) => (
              <div key={`preview-${item.id}`} className="border rounded-xl overflow-hidden bg-stone-50 p-2 space-y-2 text-xs">
                <img src={item.imageUrl} alt={item.title} className="w-full h-24 object-cover rounded-lg" />
                <h5 className="font-serif font-bold text-stone-900">{item.title}</h5>
                <p className="text-[10px] text-stone-500 line-clamp-1">{item.recommendedSize}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. DEDICATED SEO EDITOR & METADATA MASTER PANEL */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-stone-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-amber-700" />
              <h3 className="font-serif font-bold text-stone-900 text-lg">
                Search Engine Optimization (SEO) & OpenGraph Editor
              </h3>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Configure global site indexing, meta title tags, search snippet previews, social sharing OG images, and canonical URLs.
            </p>
          </div>

          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs rounded-full flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-600" /> Google Sitemap XML Generated
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
          
          {/* Global Meta Tags */}
          <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4">
            <h4 className="font-serif font-bold text-stone-900 text-sm border-b pb-2">Global Storefront Default SEO Metadata</h4>

            <div className="space-y-1">
              <label className="font-bold text-stone-800 block">Default Meta Title Tag *</label>
              <input
                type="text"
                defaultValue="Art Wool Carpet Dubai | Hand-Knotted Luxury Persian & Turkish Rugs"
                className="w-full bg-white border border-stone-200 rounded-xl p-2.5 font-medium outline-none text-stone-900"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-stone-800 block">Default Meta Description *</label>
              <textarea
                rows={3}
                defaultValue="Dubai's premier destination for fine hand-knotted Persian carpets, Turkish wool rugs, custom carpet fabrication, and white-glove home trial delivery."
                className="w-full bg-white border border-stone-200 rounded-xl p-2.5 outline-none text-stone-900"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-stone-800 block">Default Social Share (OpenGraph) Image URL</label>
              <input
                type="url"
                defaultValue="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
                className="w-full bg-white border border-stone-200 rounded-xl p-2.5 font-mono outline-none text-stone-800"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-stone-800 block">Google Search Console Verification ID</label>
                <input
                  type="text"
                  defaultValue="google-site-verification=awc_dubai_master_9872"
                  className="w-full bg-white border border-stone-200 rounded-xl p-2 font-mono outline-none text-stone-800"
                />
              </div>
              <div>
                <label className="font-bold text-stone-800 block">Robots.txt Indexing</label>
                <select className="w-full bg-white border border-stone-200 rounded-xl p-2 font-bold outline-none text-stone-800">
                  <option value="index, follow">Index, Follow (Recommended)</option>
                  <option value="noindex, follow">NoIndex, Follow (Staging)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Live Search Snippet Simulator & Checklist */}
          <div className="space-y-4">
            <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-3 font-sans">
              <span className="text-[10px] font-bold uppercase text-stone-500 tracking-wider block">Live Google Desktop & Mobile Search Snippet Preview</span>
              
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-stone-600">
                  <div className="w-4 h-4 rounded bg-amber-700 text-white flex items-center justify-center font-serif text-[10px] font-bold">A</div>
                  <span className="font-mono text-emerald-800 truncate">https://artwoolcarpet.ae</span>
                </div>
                <p className="text-base font-semibold text-blue-700 hover:underline cursor-pointer leading-tight">
                  Art Wool Carpet Dubai | Hand-Knotted Luxury Persian & Turkish Rugs
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Dubai's premier destination for fine hand-knotted Persian carpets, Turkish wool rugs, custom carpet fabrication, and white-glove home trial delivery.
                </p>
              </div>
            </div>

            <div className="bg-amber-50/60 border border-amber-200 p-4 rounded-2xl space-y-2">
              <p className="font-serif font-bold text-amber-900 text-xs">SEO Best Practices & Recommendations</p>
              <ul className="space-y-1 text-stone-700 text-[11px] list-disc list-inside">
                <li>Keep Meta Titles under <strong>60 characters</strong> to prevent ellipsis truncation.</li>
                <li>Write engaging Meta Descriptions between <strong>140 - 160 characters</strong>.</li>
                <li>Include target keywords: <em>Persian Carpet Dubai, Custom Rug Sizing, Wool Carpets UAE</em>.</li>
                <li>All carpet catalog products inherit high-resolution OpenGraph image thumbnails automatically.</li>
              </ul>
            </div>
          </div>

        </div>

        <div className="flex justify-end pt-2 border-t border-stone-100">
          <button
            onClick={() => {
              setIsSavedAlert(true);
              setTimeout(() => setIsSavedAlert(false), 3000);
            }}
            className="px-6 py-2.5 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" /> Save Master SEO Configurations
          </button>
        </div>
      </div>

      {/* HERO SLIDE FORM MODAL */}
      {isSlideModalOpen && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-stone-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                {editingSlide ? 'Edit Hero Banner Slide' : 'Add New Hero Banner Slide'}
              </h3>
              <button
                onClick={() => setIsSlideModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSlide} className="space-y-3.5 text-xs max-h-[80vh] overflow-y-auto pr-1">
              {/* MEDIA TYPE SELECTOR */}
              <div className="p-3 bg-stone-50 border border-stone-200 rounded-2xl space-y-2">
                <label className="block text-stone-800 font-bold">Banner Background Media Type</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSlideFormData({ ...slideFormData, mediaType: 'image' })}
                    className={`flex-1 py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      slideFormData.mediaType !== 'video'
                        ? 'bg-amber-700 text-white shadow-xs'
                        : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <Image className="w-4 h-4" /> Photo Image
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideFormData({ ...slideFormData, mediaType: 'video' })}
                    className={`flex-1 py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      slideFormData.mediaType === 'video'
                        ? 'bg-amber-700 text-white shadow-xs'
                        : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <Video className="w-4 h-4" /> Video Background
                  </button>
                </div>
              </div>

              {/* VIDEO UPLOAD SECTION (IF MEDIA TYPE IS VIDEO) */}
              {slideFormData.mediaType === 'video' && (
                <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="block text-amber-950 font-bold flex items-center gap-1.5">
                      <Film className="w-4 h-4 text-amber-700" /> Upload or Attach Video Background
                    </label>
                    <span className="text-[10px] text-amber-800 font-bold">.MP4 / .WebM</span>
                  </div>

                  {/* FILE UPLOAD INPUT BUTTON */}
                  <div className="space-y-1">
                    <label className="block text-stone-700 font-semibold mb-1">Option 1: Upload Video File from Device</label>
                    <label className="w-full px-3 py-2.5 bg-white border border-dashed border-amber-400 hover:border-amber-600 rounded-xl cursor-pointer text-center font-bold text-amber-900 flex items-center justify-center gap-2 transition-colors shadow-2xs">
                      <Upload className="w-4 h-4 text-amber-700" />
                      <span>{slideFormData.videoUrl?.startsWith('data:') ? '✓ Video Loaded from Device (Click to Change)' : 'Click to Upload Video File (.mp4, .webm)'}</span>
                      <input
                        type="file"
                        accept="video/mp4,video/webm,video/ogg"
                        onChange={handleVideoFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* DIRECT VIDEO URL INPUT */}
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Option 2: Direct Video Web URL (.mp4)</label>
                    <input
                      type="url"
                      placeholder="https://example.com/carpet-weaving-video.mp4"
                      value={slideFormData.videoUrl?.startsWith('data:') ? '' : slideFormData.videoUrl || ''}
                      onChange={(e) => setSlideFormData({ ...slideFormData, videoUrl: e.target.value, mediaType: 'video' })}
                      className="w-full bg-white border border-stone-200 rounded-xl p-2 font-mono outline-none text-stone-900 focus:border-amber-600"
                    />
                  </div>

                  {/* SAMPLE PRESET VIDEOS */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-amber-950 font-extrabold uppercase tracking-wider block">Option 3: Quick Royalty-Free Craftsman HD Videos:</span>
                    <div className="flex flex-col gap-1">
                      {sampleCraftsmanVideos.map((sample, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSlideFormData({ ...slideFormData, videoUrl: sample.url, mediaType: 'video' })}
                          className={`w-full px-3 py-1.5 text-[11px] font-bold rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                            slideFormData.videoUrl === sample.url
                              ? 'bg-amber-700 text-white border-amber-800 shadow-xs'
                              : 'bg-white text-stone-800 border-stone-200 hover:bg-amber-100/60'
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <Play className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span>{sample.label}</span>
                          </span>
                          {slideFormData.videoUrl === sample.url && <Check className="w-3.5 h-3.5 text-amber-200" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Banner Title *</label>
                <input
                  type="text"
                  required
                  value={slideFormData.title}
                  onChange={(e) => setSlideFormData({ ...slideFormData, title: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-bold text-stone-900 outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Subtitle Eyebrow *</label>
                <input
                  type="text"
                  required
                  value={slideFormData.subtitle}
                  onChange={(e) => setSlideFormData({ ...slideFormData, subtitle: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium uppercase outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Badge Label *</label>
                <input
                  type="text"
                  required
                  value={slideFormData.badge}
                  onChange={(e) => setSlideFormData({ ...slideFormData, badge: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                />
              </div>

              {/* PHOTO IMAGE UPLOAD / URL SECTION (IF MEDIA TYPE IS IMAGE) */}
              {slideFormData.mediaType !== 'video' && (
                <div className="p-3.5 bg-stone-50 border border-stone-200 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="block text-stone-900 font-bold flex items-center gap-1.5">
                      <Image className="w-4 h-4 text-amber-700" /> Upload or Attach Photo Image
                    </label>
                    <span className="text-[10px] text-stone-500 font-bold">.JPG / .PNG / .WEBP</span>
                  </div>

                  {/* FILE UPLOAD INPUT BUTTON */}
                  <div className="space-y-1">
                    <label className="block text-stone-700 font-semibold mb-1">Option 1: Upload Photo File from Device</label>
                    <label className="w-full px-3 py-2.5 bg-white border border-dashed border-amber-400 hover:border-amber-600 rounded-xl cursor-pointer text-center font-bold text-amber-900 flex items-center justify-center gap-2 transition-colors shadow-2xs">
                      <Upload className="w-4 h-4 text-amber-700" />
                      <span>{slideFormData.image?.startsWith('data:') ? '✓ Photo Loaded from Device (Click to Change)' : 'Click to Upload Image File (.jpg, .png, .webp)'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* DIRECT IMAGE WEB URL INPUT */}
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Option 2: Direct Image Web URL</label>
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/photo-example.jpg"
                      value={slideFormData.image?.startsWith('data:') ? '' : slideFormData.image || ''}
                      onChange={(e) => setSlideFormData({ ...slideFormData, image: e.target.value })}
                      className="w-full bg-white border border-stone-200 rounded-xl p-2 font-mono outline-none text-stone-900 focus:border-amber-600"
                    />
                  </div>

                  {/* SAMPLE PRESET PHOTOS */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-stone-900 font-extrabold uppercase tracking-wider block">Option 3: Quick High-Res Photo Masterworks:</span>
                    <div className="flex flex-col gap-1">
                      {sampleMasterworkPhotos.map((sample, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSlideFormData({ ...slideFormData, image: sample.url })}
                          className={`w-full px-3 py-1.5 text-[11px] font-bold rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                            slideFormData.image === sample.url
                              ? 'bg-amber-700 text-white border-amber-800 shadow-xs'
                              : 'bg-white text-stone-800 border-stone-200 hover:bg-amber-50'
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <Image className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            <span>{sample.label}</span>
                          </span>
                          {slideFormData.image === sample.url && <Check className="w-3.5 h-3.5 text-amber-200" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Description Paragraph *</label>
                <textarea
                  rows={2}
                  required
                  value={slideFormData.desc}
                  onChange={(e) => setSlideFormData({ ...slideFormData, desc: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Target Collection</label>
                  <select
                    value={slideFormData.categoryTarget || 'Persian Carpets'}
                    onChange={(e) => setSlideFormData({ ...slideFormData, categoryTarget: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                  >
                    <option value="Persian Carpets">Persian Carpets</option>
                    <option value="Turkish Carpets">Turkish Carpets</option>
                    <option value="Wool Carpets">Wool Carpets</option>
                    <option value="Modern Carpets">Modern Carpets</option>
                    <option value="All">All Collections</option>
                  </select>
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-800">
                    <input
                      type="checkbox"
                      checked={slideFormData.isCustomSlide || false}
                      onChange={(e) => setSlideFormData({ ...slideFormData, isCustomSlide: e.target.checked })}
                      className="accent-amber-600 w-4 h-4 rounded"
                    />
                    <span>Open Custom Sizing Modal</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsSlideModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-xl shadow-sm"
                >
                  Save Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BOTTOM BANNER FORM MODAL */}
      {isBannerModalOpen && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-stone-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                {editingBannerId ? 'Edit Bottom CMS Banner' : 'Add New Bottom CMS Banner'}
              </h3>
              <button
                type="button"
                onClick={() => setIsBannerModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBanner} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-600 font-semibold mb-1">Banner Title *</label>
                <input
                  type="text"
                  required
                  value={bannerFormData.title}
                  onChange={(e) => setBannerFormData({ ...bannerFormData, title: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-bold text-stone-900 outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Subtitle Eyebrow</label>
                <input
                  type="text"
                  value={bannerFormData.subtitle}
                  onChange={(e) => setBannerFormData({ ...bannerFormData, subtitle: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium uppercase outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Badge Label</label>
                <input
                  type="text"
                  value={bannerFormData.badge}
                  onChange={(e) => setBannerFormData({ ...bannerFormData, badge: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Banner Image URL *</label>
                <input
                  type="url"
                  required
                  value={bannerFormData.imageUrl}
                  onChange={(e) => setBannerFormData({ ...bannerFormData, imageUrl: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-mono outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Description Paragraph *</label>
                <textarea
                  rows={2}
                  required
                  value={bannerFormData.description}
                  onChange={(e) => setBannerFormData({ ...bannerFormData, description: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Button Text</label>
                  <input
                    type="text"
                    value={bannerFormData.buttonText}
                    onChange={(e) => setBannerFormData({ ...bannerFormData, buttonText: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Button Target Link</label>
                  <input
                    type="text"
                    value={bannerFormData.buttonLink}
                    onChange={(e) => setBannerFormData({ ...bannerFormData, buttonLink: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-mono outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsBannerModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-xl shadow-sm cursor-pointer"
                >
                  Save CMS Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RUG AREA FORM MODAL */}
      {isAreaModalOpen && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full border border-stone-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                {editingAreaId ? 'Edit Room Area Guide' : 'Add New Room Area Guide'}
              </h3>
              <button
                type="button"
                onClick={() => setIsAreaModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveArea} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-600 font-semibold mb-1">Display Title *</label>
                <input
                  type="text"
                  required
                  value={areaFormData.title}
                  onChange={(e) => setAreaFormData({ ...areaFormData, title: e.target.value })}
                  placeholder="e.g. 5×7 Area Rugs"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-bold text-stone-900 outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Catalog Filter Value *</label>
                <input
                  type="text"
                  required
                  value={areaFormData.sizeFilterValue}
                  onChange={(e) => setAreaFormData({ ...areaFormData, sizeFilterValue: e.target.value })}
                  placeholder="e.g. 5x7"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-mono outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Room SVG Diagram Icon Type</label>
                <select
                  value={areaFormData.svgType}
                  onChange={(e) => setAreaFormData({ ...areaFormData, svgType: e.target.value as any })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-bold outline-none cursor-pointer"
                >
                  <option value="runner">Runner Hallway</option>
                  <option value="2x3">2x3 Bedside</option>
                  <option value="3x5">3x5 Armchair</option>
                  <option value="4x6">4x6 Small Sofa</option>
                  <option value="5x7">5x7 2-Seater</option>
                  <option value="6x9">6x9 Living Room</option>
                  <option value="8x10">8x10 Large Living Room</option>
                  <option value="9x12">9x12 Full Enclosure</option>
                  <option value="10x14">10x14 Grand Suite</option>
                  <option value="round">Round Rug</option>
                  <option value="bath">Bath Mat</option>
                  <option value="doormat">Doormat</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsAreaModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-xl shadow-sm cursor-pointer"
                >
                  Save Area Guide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RUG COLOR FORM MODAL */}
      {isColorModalOpen && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full border border-stone-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                {editingColorId ? 'Edit Color Swatch' : 'Add New Color Swatch'}
              </h3>
              <button
                type="button"
                onClick={() => setIsColorModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveColor} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-600 font-semibold mb-1">Color Label *</label>
                <input
                  type="text"
                  required
                  value={colorFormData.title}
                  onChange={(e) => setColorFormData({ ...colorFormData, title: e.target.value })}
                  placeholder="e.g. Natural & Neutral"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-bold text-stone-900 outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Catalog Color Match Key *</label>
                <input
                  type="text"
                  required
                  value={colorFormData.colorFilterValue}
                  onChange={(e) => setColorFormData({ ...colorFormData, colorFilterValue: e.target.value })}
                  placeholder="e.g. Neutral"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-mono outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Primary Hex Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={colorFormData.primaryHex}
                      onChange={(e) => setColorFormData({ ...colorFormData, primaryHex: e.target.value })}
                      className="w-8 h-8 rounded-lg cursor-pointer border-0"
                    />
                    <input
                      type="text"
                      value={colorFormData.primaryHex}
                      onChange={(e) => setColorFormData({ ...colorFormData, primaryHex: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Secondary Hex (Split)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={colorFormData.secondaryHex || '#ffffff'}
                      onChange={(e) => setColorFormData({ ...colorFormData, secondaryHex: e.target.value, isSplit: true })}
                      className="w-8 h-8 rounded-lg cursor-pointer border-0"
                    />
                    <input
                      type="text"
                      value={colorFormData.secondaryHex}
                      onChange={(e) => setColorFormData({ ...colorFormData, secondaryHex: e.target.value })}
                      placeholder="#ffffff"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 font-bold text-stone-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={colorFormData.isSplit}
                    onChange={(e) => setColorFormData({ ...colorFormData, isSplit: e.target.checked })}
                    className="w-4 h-4 rounded text-amber-600"
                  />
                  <span>Render Split Dual Color Swatch</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsColorModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-xl shadow-sm cursor-pointer"
                >
                  Save Color Swatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* COLOR GUIDE COLLECTION FORM MODAL */}
      {isColorGuideModalOpen && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-stone-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                {editingColorGuideId ? 'Edit Color Guide Collection' : 'Add New Color Guide Collection'}
              </h3>
              <button
                type="button"
                onClick={() => setIsColorGuideModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveColorGuide} className="space-y-3 text-xs font-sans">
              <div>
                <label className="block text-stone-600 font-semibold mb-1">Collection Title *</label>
                <input
                  type="text"
                  required
                  value={colorGuideFormData.title}
                  onChange={(e) => setColorGuideFormData({ ...colorGuideFormData, title: e.target.value })}
                  placeholder="e.g. Warm Earth Tones"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold text-stone-900 outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Catalog Filter Color Key *</label>
                <input
                  type="text"
                  required
                  value={colorGuideFormData.colorFilterValue}
                  onChange={(e) => setColorGuideFormData({ ...colorGuideFormData, colorFilterValue: e.target.value })}
                  placeholder="e.g. Brown"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Representative Lifestyle Image URL *</label>
                <input
                  type="url"
                  required
                  value={colorGuideFormData.imageUrl}
                  onChange={(e) => setColorGuideFormData({ ...colorGuideFormData, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Primary Color Hex</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={colorGuideFormData.primaryHex}
                      onChange={(e) => setColorGuideFormData({ ...colorGuideFormData, primaryHex: e.target.value })}
                      className="w-8 h-8 rounded-lg cursor-pointer border-0"
                    />
                    <input
                      type="text"
                      value={colorGuideFormData.primaryHex}
                      onChange={(e) => setColorGuideFormData({ ...colorGuideFormData, primaryHex: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Secondary Color Hex</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={colorGuideFormData.secondaryHex || '#D2B48C'}
                      onChange={(e) => setColorGuideFormData({ ...colorGuideFormData, secondaryHex: e.target.value })}
                      className="w-8 h-8 rounded-lg cursor-pointer border-0"
                    />
                    <input
                      type="text"
                      value={colorGuideFormData.secondaryHex}
                      onChange={(e) => setColorGuideFormData({ ...colorGuideFormData, secondaryHex: e.target.value })}
                      placeholder="#D2B48C"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Collection Description</label>
                <textarea
                  rows={2}
                  value={colorGuideFormData.description}
                  onChange={(e) => setColorGuideFormData({ ...colorGuideFormData, description: e.target.value })}
                  placeholder="Describe the aesthetic and tone..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsColorGuideModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-xl shadow-sm cursor-pointer"
                >
                  Save Color Guide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ROOM CATEGORY FORM MODAL */}
      {isRoomCategoryModalOpen && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-stone-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="font-serif font-bold text-lg text-stone-900">
                {editingRoomCategoryId ? 'Edit Perfect Rugs Room Category' : 'Add Perfect Rugs Room Category'}
              </h3>
              <button
                type="button"
                onClick={() => setIsRoomCategoryModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveRoomCategory} className="space-y-3 text-xs font-sans">
              <div>
                <label className="block text-stone-600 font-semibold mb-1">Room Title *</label>
                <input
                  type="text"
                  required
                  value={roomCategoryFormData.title}
                  onChange={(e) => setRoomCategoryFormData({ ...roomCategoryFormData, title: e.target.value })}
                  placeholder="e.g. Master Bedroom"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-bold text-stone-900 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Recommended Size Label *</label>
                  <input
                    type="text"
                    required
                    value={roomCategoryFormData.recommendedSize}
                    onChange={(e) => setRoomCategoryFormData({ ...roomCategoryFormData, recommendedSize: e.target.value })}
                    placeholder="e.g. 8×10 Feet"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono outline-none"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Catalog Size Filter Key *</label>
                  <input
                    type="text"
                    required
                    value={roomCategoryFormData.sizeFilterValue}
                    onChange={(e) => setRoomCategoryFormData({ ...roomCategoryFormData, sizeFilterValue: e.target.value })}
                    placeholder="e.g. 8x10"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Room Lifestyle Image URL *</label>
                <input
                  type="url"
                  required
                  value={roomCategoryFormData.imageUrl}
                  onChange={(e) => setRoomCategoryFormData({ ...roomCategoryFormData, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 font-mono outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Room Description</label>
                <textarea
                  rows={2}
                  value={roomCategoryFormData.description}
                  onChange={(e) => setRoomCategoryFormData({ ...roomCategoryFormData, description: e.target.value })}
                  placeholder="Explain why this carpet size fits this room area..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Layout & Placement Advice</label>
                <input
                  type="text"
                  value={roomCategoryFormData.layoutAdvice}
                  onChange={(e) => setRoomCategoryFormData({ ...roomCategoryFormData, layoutAdvice: e.target.value })}
                  placeholder="e.g. Place rug extending 2 feet beyond bed edges."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsRoomCategoryModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-xl shadow-sm cursor-pointer"
                >
                  Save Room Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
