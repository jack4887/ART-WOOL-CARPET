import React from 'react';

interface ProductSkeletonLoaderProps {
  count?: number;
}

export const ProductSkeletonLoader: React.FC<ProductSkeletonLoaderProps> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-md flex flex-col p-0 space-y-3 border-b-4 border-b-stone-300/80"
        >
          {/* Skeleton Image Frame */}
          <div className="w-full aspect-[4/3] bg-stone-200/80 relative flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-stone-300/70 animate-ping opacity-25" />
          </div>

          {/* Skeleton Text Lines */}
          <div className="p-5 pt-1 space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-3 bg-amber-200/70 rounded-md w-28" />
              <div className="h-3 bg-stone-200 rounded-md w-16" />
            </div>

            <div className="h-5 bg-stone-200 rounded-lg w-4/5" />
            <div className="h-3 bg-stone-150 bg-stone-200/60 rounded-md w-3/5" />

            {/* Size pill placeholders */}
            <div className="flex items-center gap-1.5 pt-1">
              <div className="h-6 w-14 bg-stone-200 rounded-lg" />
              <div className="h-6 w-14 bg-stone-200 rounded-lg" />
              <div className="h-6 w-14 bg-stone-200 rounded-lg" />
            </div>

            {/* Price & Action Button Shimmer */}
            <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
              <div className="space-y-1">
                <div className="h-6 w-24 bg-stone-200 rounded-lg" />
                <div className="h-2.5 w-16 bg-stone-150 bg-stone-200/50 rounded-md" />
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-stone-200 rounded-xl" />
                <div className="w-8 h-8 bg-stone-200 rounded-xl" />
                <div className="h-8 w-20 bg-amber-200/80 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
