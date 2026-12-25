import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Search,
  ChevronRight,
  Sparkles,
  Layout,
  Database,
  ShieldCheck,
  Cpu,
  Layers,
  Palette,
  Sliders,
  Image,
  ShoppingBag,
  FileText,
  Star,
  Globe,
  Settings,
  HelpCircle,
  CheckCircle2,
  Code,
  DollarSign
} from 'lucide-react';

interface DocumentationBookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DocumentationBookModal: React.FC<DocumentationBookModalProps> = ({ isOpen, onClose }) => {
  const [activeChapter, setActiveChapter] = useState<'intro' | 'frontend' | 'backend' | 'cms' | 'catalog' | 'checkout' | 'architecture'>('intro');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const chapters = [
    { id: 'intro', title: '1. Executive Summary', icon: BookOpen, tag: 'Overview' },
    { id: 'frontend', title: '2. Storefront Front-End Modules', icon: Layout, tag: 'Customer UX' },
    { id: 'catalog', title: '3. Product & Catalog Management', icon: Sliders, tag: 'Admin ERP' },
    { id: 'cms', title: '4. Website CMS & Content Engine', icon: Palette, tag: 'CMS' },
    { id: 'checkout', title: '5. Commerce & Checkout Flow', icon: ShoppingBag, tag: 'Transactions' },
    { id: 'backend', title: '6. Back-End State & Data Engine', icon: Database, tag: 'System Logic' },
    { id: 'architecture', title: '7. Technical Architecture & Security', icon: ShieldCheck, tag: 'Infrastructure' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 max-w-5xl w-full h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* BOOK TOP BANNER HEADER */}
        <div className="relative bg-gradient-to-r from-stone-950 via-amber-950 to-stone-900 text-white p-6 border-b border-stone-800 flex flex-wrap justify-between items-center gap-4 shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> Interactive Platform Guidebook
              </span>
              <span className="text-xs text-stone-400 font-mono">v3.5 Master Edition</span>
            </div>
            <h2 className="text-2xl font-black text-white font-serif tracking-tight">
              Art Wool Carpet — Full-Stack System Book & Manual
            </h2>
            <p className="text-xs text-stone-300">
              Complete technical specification and functional documentation covering front-end user experience and back-end state architecture.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white rounded-full transition-colors cursor-pointer border border-stone-700"
            title="Close Guidebook"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BOOK MAIN CONTAINER WITH SIDEBAR & CHAPTER CONTENT */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* CHAPTER NAVIGATION SIDEBAR */}
          <div className="w-full md:w-72 bg-stone-50 border-r border-stone-200 p-4 space-y-3 overflow-y-auto shrink-0">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-stone-400" />
              <input
                type="text"
                placeholder="Search manual topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-stone-200 rounded-xl pl-8 pr-3 py-2 text-xs text-stone-800 outline-none focus:border-amber-700"
              />
            </div>

            <div className="space-y-1">
              <p className="text-[10px] font-bold font-mono uppercase text-stone-400 px-2 py-1">Book Chapters</p>
              {chapters.map((ch) => {
                const Icon = ch.icon;
                const isActive = activeChapter === ch.id;

                return (
                  <button
                    key={ch.id}
                    onClick={() => setActiveChapter(ch.id as any)}
                    className={`w-full text-left p-3 rounded-2xl transition-all flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-amber-900 text-white shadow-md font-bold'
                        : 'hover:bg-stone-200/60 text-stone-700 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-xs">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-300' : 'text-amber-800'}`} />
                      <span className="line-clamp-1">{ch.title}</span>
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-stone-400'}`} />
                  </button>
                );
              })}
            </div>

            <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200/80 text-[11px] text-amber-950 space-y-1">
              <span className="font-bold flex items-center gap-1 text-amber-900">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Live App Verified
              </span>
              <p className="text-[10px] text-amber-900/80">
                All features described in this book are compiled and operational on the Cloud Run container environment.
              </p>
            </div>
          </div>

          {/* CHAPTER CONTENT DISPLAY */}
          <div className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-8 text-stone-800 text-xs sm:text-sm leading-relaxed bg-white">
            
            {/* CHAPTER 1: INTRO */}
            {activeChapter === 'intro' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-stone-200 pb-4">
                  <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full inline-block mb-2">
                    Chapter 1
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-stone-900">Executive System Overview</h3>
                  <p className="text-xs text-stone-500 mt-1">
                    Art Wool Carpet is a high-performance, full-stack luxury carpet ecommerce and ERP platform designed for royal residences, interior architecture firms, and luxury collectors.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Layout className="w-4 h-4 text-amber-800" /> Front-End Architecture
                    </h4>
                    <p className="text-xs text-stone-600">
                      Built with React 18, Vite, TypeScript, and Tailwind CSS using clean Montserrat display typography, fluid layout transitions, and instant local state filtering.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Database className="w-4 h-4 text-amber-800" /> Back-End & State Engine
                    </h4>
                    <p className="text-xs text-stone-600">
                      Powered by React Context API (`StoreContext` & `AdminContext`) with local storage persistence and full Express + Vite full-stack server integration.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-stone-900 text-sm">Key Functional Domains</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <li className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span><strong>Catalog & Search:</strong> Live multi-filter by origin, size, color, knot density, and material.</span>
                    </li>
                    <li className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span><strong>Product Manager:</strong> 9-step stepper modal, drag & drop media batch upload, 30-sec auto-save.</span>
                    </li>
                    <li className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span><strong>CMS Engine:</strong> Color Guide Collections & Perfect Rugs For Each Area sub-modules with live homepage preview.</span>
                    </li>
                    <li className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span><strong>Social Trust:</strong> Integrated Artisan Journal / Blogs and Google Reviews section.</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* CHAPTER 2: FRONTEND */}
            {activeChapter === 'frontend' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-stone-200 pb-4">
                  <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full inline-block mb-2">
                    Chapter 2
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-stone-900">Storefront Front-End Modules</h3>
                  <p className="text-xs text-stone-500 mt-1">
                    Detailed functional breakdown of the client-facing UI components and user interactions.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Globe className="w-4 h-4 text-amber-800" /> Header & Global Navigation
                    </h4>
                    <p className="text-xs text-stone-600">
                      Contains the brand logo, live search dropdown with real-time query matching, currency picker (AED, USD, SAR, EUR, GBP), and navigation buttons for <strong>HOME</strong>, <strong>About Us</strong>, <strong>Contact Us</strong>, <strong>Help / FAQ</strong>, <strong>Wishlist</strong>, and <strong>Cart Drawer</strong>.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Layout className="w-4 h-4 text-amber-800" /> Perfect Rugs For Each Area Section
                    </h4>
                    <p className="text-xs text-stone-600">
                      Renders dynamic room categories (e.g., Living Room Lounge, Master Bedroom Sanctuary, Dining Room Enclosure, Foyer Runner) with lifestyle photography, recommended dimensions, placement advice, and interactive SVG room layout diagrams.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Palette className="w-4 h-4 text-amber-800" /> Color Guide Collections & Palette Filters
                    </h4>
                    <p className="text-xs text-stone-600">
                      Curates color-themed carpet collections (Sapphire & Blue, Ghazni Crimson, Oatmeal Neutrals, Sage Botanical) with swatch badges, tags, and direct filter application.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <FileText className="w-4 h-4 text-amber-800" /> Artisan Journal / Blogs Section
                    </h4>
                    <p className="text-xs text-stone-600">
                      Displays published blog articles with reading times, category tags, author metadata, and an interactive full-article reader modal.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Star className="w-4 h-4 text-amber-800" /> Verified Google Reviews Section
                    </h4>
                    <p className="text-xs text-stone-600">
                      Showcases 5-star customer feedback from Google Maps and showroom installations with verified buyer badges, ratings, and locations.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* CHAPTER 3: CATALOG */}
            {activeChapter === 'catalog' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-stone-200 pb-4">
                  <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full inline-block mb-2">
                    Chapter 3
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-stone-900">Product & Catalog Management (ERP)</h3>
                  <p className="text-xs text-stone-500 mt-1">
                    Enterprise carpet catalog controls and advanced carpet editor specifications.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-amber-800" /> 9-Step Stepper Navigation
                    </h4>
                    <p className="text-xs text-stone-600">
                      Organizes complex carpet product data into logically structured tabs: <strong>Basic Info</strong>, <strong>Images</strong>, <strong>Technical Specs</strong>, <strong>Design & Color</strong>, <strong>Sizes & SQ FT</strong>, <strong>Pricing & Inventory</strong>, <strong>SEO</strong>, <strong>AI Tagging</strong>, and <strong>Live Preview</strong>.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Image className="w-4 h-4 text-amber-800" /> Drag & Drop Multi-Image Upload & Role Assignment
                    </h4>
                    <p className="text-xs text-stone-600">
                      Allows admins to drag and drop up to 20 images simultaneously, drag cards to reorder image sequence, and assign image roles: <strong>Primary Cover</strong>, <strong>Standard Gallery</strong>, <strong>Close-Up Detail</strong>, <strong>360° Spin View</strong>, and <strong>Lifestyle Room</strong>.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-amber-800" /> Granular Technical Attributes & 30-Sec Auto-Save
                    </h4>
                    <p className="text-xs text-stone-600">
                      Tracks Material Percentage (e.g. 80% Wool, 20% Silk), Knot Density (KPSI), Pile Height, Weaving Technique, Backing Material, Origin, and Fringe style. Features a 30-second background auto-save timer to protect data during long catalog updates.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* CHAPTER 4: CMS */}
            {activeChapter === 'cms' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-stone-200 pb-4">
                  <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full inline-block mb-2">
                    Chapter 4
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-stone-900">Website CMS & Content Engine</h3>
                  <p className="text-xs text-stone-500 mt-1">
                    Administration tools for controlling storefront promotional banners, room guides, and SEO settings.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Palette className="w-4 h-4 text-amber-800" /> Color Guide Collections Sub-Module
                    </h4>
                    <p className="text-xs text-stone-600">
                      Enables admins to create, edit, or remove color-themed collection cards with custom titles, filter keys, lifestyle photo URLs, primary/secondary hex color codes, and descriptions.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-800" /> Perfect Rugs For Each Area Sub-Module
                    </h4>
                    <p className="text-xs text-stone-600">
                      Manages room category cards (Living Room, Bedroom, Dining Room, Hallway Runner) with uploaded image URLs, recommended size labels, layout advice text, and an integrated live homepage front-end preview box.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Settings className="w-4 h-4 text-amber-800" /> Hero Banners & Site Metadata
                    </h4>
                    <p className="text-xs text-stone-600">
                      Configures main hero slider banners, announcement top bar text, phone hotline numbers, support emails, and SEO meta keywords.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* CHAPTER 5: CHECKOUT */}
            {activeChapter === 'checkout' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-stone-200 pb-4">
                  <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full inline-block mb-2">
                    Chapter 5
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-stone-900">Commerce & Checkout Engine</h3>
                  <p className="text-xs text-stone-500 mt-1">
                    Cart management, currency conversion, and checkout pipeline.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-amber-800" /> Slide-over Cart Drawer & Comparison Modal
                    </h4>
                    <p className="text-xs text-stone-600">
                      Provides real-time item count, custom under-padding options, size selections, and a side-by-side carpet comparison matrix.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-amber-800" /> Multi-Currency Converter
                    </h4>
                    <p className="text-xs text-stone-600">
                      Dynamically calculates prices in <strong>AED</strong>, <strong>USD</strong>, <strong>SAR</strong>, <strong>EUR</strong>, and <strong>GBP</strong> using real-time exchange rates.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-800" /> One-Page On-Page Checkout & Multi-Step Modal
                    </h4>
                    <p className="text-xs text-stone-600">
                      Supports direct credit card processing, Cash on Delivery, Apple Pay, and Tabby 4-month installment plans with instant order confirmation receipts.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* CHAPTER 6: BACKEND */}
            {activeChapter === 'backend' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-stone-200 pb-4">
                  <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full inline-block mb-2">
                    Chapter 6
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-stone-900">Back-End State & Data Engine</h3>
                  <p className="text-xs text-stone-500 mt-1">
                    Technical specification of state stores, context providers, and data mutation pipelines.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Database className="w-4 h-4 text-amber-800" /> StoreContext (`/src/context/StoreContext.tsx`)
                    </h4>
                    <p className="text-xs text-stone-600">
                      Manages active view state (`storefront` vs `admin`), cart items, wishlist array, comparison list, active product modal, search filter state, and currency conversions.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Layers className="w-4 h-4 text-amber-800" /> AdminContext (`/src/context/AdminContext.tsx`)
                    </h4>
                    <p className="text-xs text-stone-600">
                      Houses master catalog items (`products`), orders, quotations, site settings (color guides, room categories, blogs, reviews), tax rules, and receipt generators.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Code className="w-4 h-4 text-amber-800" /> Express + Vite Full-Stack Server
                    </h4>
                    <p className="text-xs text-stone-600">
                      Maintains an Express backend on port 3000 bundled via `esbuild` to serve static assets and handle server-side API requests smoothly in production Cloud Run environments.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* CHAPTER 7: ARCHITECTURE */}
            {activeChapter === 'architecture' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-stone-200 pb-4">
                  <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full inline-block mb-2">
                    Chapter 7
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-stone-900">Technical Architecture & Security</h3>
                  <p className="text-xs text-stone-500 mt-1">
                    System security protocols, typography standards, and performance optimization guidelines.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-amber-800" /> Security Hardening & DDL Hiding
                    </h4>
                    <p className="text-xs text-stone-600">
                      Per security instructions, public DDL export buttons have been safely unlinked and hidden from top navigation bars to prevent unauthorized database structure disclosures.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <Code className="w-4 h-4 text-amber-800" /> Montserrat Typography Standard
                    </h4>
                    <p className="text-xs text-stone-600">
                      Standardized on clean, highly readable <strong>Montserrat</strong> typography across all buttons, headings, body copy, forms, and modal headers for optimal aesthetic presentation.
                    </p>
                  </div>

                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                    <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-800" /> Production Build Verification
                    </h4>
                    <p className="text-xs text-stone-600">
                      Verified clean compilation (`tsc --noEmit` & `npm run build`) with zero lint or syntax errors.
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* BOOK FOOTER */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-between items-center text-xs font-mono text-stone-500 shrink-0">
          <span>Art Wool Carpet • System Manual Book</span>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-stone-900 text-white font-bold text-xs rounded-xl hover:bg-stone-800 cursor-pointer"
          >
            Close Guidebook
          </button>
        </div>

      </div>
    </div>
  );
};
