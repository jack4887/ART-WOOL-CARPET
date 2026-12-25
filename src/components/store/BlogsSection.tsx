import React, { useState } from 'react';
import { BookOpen, Clock, Calendar, User, ArrowRight, X, Tag } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';
import { BlogPost } from '../../types';

export const BlogsSection: React.FC = () => {
  const { siteSettings } = useAdmin();
  const { language } = useStore();
  const blogPosts = (siteSettings?.blogPosts || []).filter((p) => p.isPublished !== false);

  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (!blogPosts.length) return null;

  return (
    <section className="my-16 space-y-8 font-sans">
      <div className="flex flex-wrap justify-between items-end gap-4 border-b border-stone-200 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full mb-2">
            <BookOpen className="w-3.5 h-3.5 text-amber-700" />
            {language === 'ar' ? 'مجلة ودليل السجاد الفاخر' : 'Artisan Journal & Guides'}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            {language === 'ar' ? 'مقالات الديكور والعناية بالسجاد' : 'Carpet Care & Design Articles'}
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            {language === 'ar'
              ? 'رؤى الخبراء والمصممين حول اختيار السجاد، المقاسات المناسبة، والعناية بالسجاد التراثي اليدوي.'
              : 'Expert insights from master weavers and interior architects on carpet selection, sizing, and heritage care.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div className="space-y-4">
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 bg-stone-950/80 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3 text-[11px] text-stone-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" /> {post.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-700" /> {post.readTime}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-amber-800 transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-stone-100/80 text-xs font-bold text-amber-900 group-hover:text-amber-700">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-stone-400" /> {post.author}
              </span>
              <span className="flex items-center gap-1">
                {language === 'ar' ? 'اقرأ المقال' : 'Read Article'}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* ARTICLE READER MODAL */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
          <div className="bg-white rounded-3xl border border-stone-200 max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="relative h-64 bg-stone-900">
              <img
                src={selectedPost.imageUrl}
                alt={selectedPost.title}
                className="w-full h-full object-cover opacity-80"
              />
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 bg-stone-950/80 text-white rounded-full hover:bg-stone-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
                <span className="bg-amber-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  {selectedPost.category}
                </span>
                <h3 className="font-serif text-2xl font-bold text-white drop-shadow-md">
                  {selectedPost.title}
                </h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-stone-800 text-sm leading-relaxed">
              <div className="flex items-center justify-between text-xs text-stone-500 pb-3 border-b border-stone-100">
                <span>{language === 'ar' ? 'بقلم' : 'By'} <strong>{selectedPost.author}</strong></span>
                <span>{selectedPost.date} • {selectedPost.readTime}</span>
              </div>

              <div className="whitespace-pre-line text-xs sm:text-sm text-stone-700 space-y-3 font-sans">
                {selectedPost.content}
              </div>

              {selectedPost.tags && selectedPost.tags.length > 0 && (
                <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-stone-400" />
                  {selectedPost.tags.map((tag) => (
                    <span key={tag} className="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md font-mono">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-end">
              <button
                onClick={() => setSelectedPost(null)}
                className="px-5 py-2 bg-stone-900 text-white font-bold text-xs rounded-xl hover:bg-stone-800 cursor-pointer"
              >
                {language === 'ar' ? 'إغلاق المقال' : 'Close Article'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

