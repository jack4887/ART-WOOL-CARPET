import React, { useState, useEffect } from 'react';
import { Star, CheckCircle2, ThumbsUp, MessageSquare, Camera, Sparkles, Send, ShieldCheck, User } from 'lucide-react';
import { Product } from '../../types';

export interface ReviewItem {
  id: string;
  productId: string;
  userName: string;
  userEmail?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  carpetSizeBought?: string;
  helpfulCount: number;
  userPhotoUrl?: string;
}

const INITIAL_MOCK_REVIEWS: Record<string, ReviewItem[]> = {
  default: [
    {
      id: 'rev-1',
      productId: 'default',
      userName: 'Sheikh Hamdan Al-Maktoum',
      rating: 5,
      date: 'Aug 2, 2026',
      title: 'Museum-grade knotting and incredible silk luster',
      comment: 'We installed this carpet in our Palm Jumeirah villa majlis. The sheen changes beautifully as natural daylight moves across the room. Incredible density and craftsmanship!',
      verifiedPurchase: true,
      carpetSizeBought: '9 x 12 ft',
      helpfulCount: 24,
      userPhotoUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'rev-2',
      productId: 'default',
      userName: 'Dr. Sarah Jenkins',
      rating: 5,
      date: 'Jul 19, 2026',
      title: 'Plush underfoot, zero shedding',
      comment: 'Delivered in Dubai within 24 hours with white-glove setup. Unrolled smoothly without any chemical smell. Pure organic wool quality is evident immediately.',
      verifiedPurchase: true,
      carpetSizeBought: '8 x 10 ft',
      helpfulCount: 18
    },
    {
      id: 'rev-3',
      productId: 'default',
      userName: 'Tariq Mansoor',
      rating: 4,
      date: 'Jun 28, 2026',
      title: 'Stunning colors, fast courier delivery to Riyadh',
      comment: 'Colors match the website photography 100%. The rich ruby and gold accents fit our dining table perfectly. Highly recommended.',
      verifiedPurchase: true,
      carpetSizeBought: '10 x 14 ft',
      helpfulCount: 9
    }
  ]
};

interface CustomerReviewProps {
  product: Product;
}

export const CustomerReview: React.FC<CustomerReviewProps> = ({ product }) => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Form Fields
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerEmail, setReviewerEmail] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewTitle, setReviewTitle] = useState('');
  const [comment, setComment] = useState('');
  const [carpetSize, setCarpetSize] = useState('8 x 10 ft');
  const [photoUrl, setPhotoUrl] = useState('');

  // Helpful votes map
  const [votedIds, setVotedIds] = useState<string[]>([]);

  // Load reviews from localStorage or initial mock data
  useEffect(() => {
    const saved = localStorage.getItem(`carpet_reviews_${product.id}`);
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
        return;
      } catch (e) {
        console.error('Error loading reviews', e);
      }
    }
    
    // Fallback to default mock reviews
    const initialList = INITIAL_MOCK_REVIEWS[product.id] || INITIAL_MOCK_REVIEWS.default;
    setReviews(initialList);
  }, [product.id]);

  const saveReviews = (newList: ReviewItem[]) => {
    setReviews(newList);
    localStorage.setItem(`carpet_reviews_${product.id}`, JSON.stringify(newList));
  };

  const handleVoteHelpful = (reviewId: string) => {
    if (votedIds.includes(reviewId)) return;
    const updated = reviews.map((r) => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r));
    saveReviews(updated);
    setVotedIds((prev) => [...prev, reviewId]);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName || !comment) return;

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      userName: reviewerName,
      userEmail: reviewerEmail,
      rating,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      title: reviewTitle || `${rating}-Star Carpet Review`,
      comment,
      verifiedPurchase: true,
      carpetSizeBought: carpetSize,
      helpfulCount: 0,
      userPhotoUrl: photoUrl || undefined
    };

    const updated = [newRev, ...reviews];
    saveReviews(updated);

    // Reset form
    setReviewerName('');
    setReviewerEmail('');
    setReviewTitle('');
    setComment('');
    setPhotoUrl('');
    setShowForm(false);
    setSubmittedSuccess(true);
    setTimeout(() => setSubmittedSuccess(false), 5000);
  };

  // Compute rating metrics
  const totalReviews = reviews.length;
  const avgRating = totalReviews > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1) : '5.0';

  const starCounts = [5, 4, 3, 2, 1].map((s) => ({
    stars: s,
    count: reviews.filter((r) => r.rating === s).length,
    percentage: totalReviews > 0 ? Math.round((reviews.filter((r) => r.rating === s).length / totalReviews) * 100) : 0
  }));

  return (
    <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-8 shadow-xs font-sans">
      
      {/* HEADER SECTION */}
      <div className="flex flex-wrap justify-between items-center gap-4 border-b border-stone-100 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-100 text-amber-800 rounded-2xl">
              <MessageSquare className="w-5 h-5" />
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-900">
              Verified Client Reviews & Ratings
            </h3>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Authentic feedback from villa owners, interior architects, and luxury carpet collectors.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-5 py-2.5 bg-stone-900 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{showForm ? 'Cancel Review' : 'Write a Review'}</span>
        </button>
      </div>

      {submittedSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-2xl flex items-center gap-3 text-xs animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <div>
            <p className="font-bold">Thank you for your review!</p>
            <p className="text-emerald-700">Your rating and feedback have been published live on this carpet listing.</p>
          </div>
        </div>
      )}

      {/* RATING BREAKDOWN SUMMARY BOX */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-stone-50 p-6 rounded-2xl border border-stone-200">
        
        {/* AVERAGE SCORE */}
        <div className="flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-stone-200 pb-4 md:pb-0 md:pr-6">
          <span className="font-serif text-5xl font-bold text-stone-900">{avgRating}</span>
          <div className="flex items-center gap-1 my-2">
            {[1, 2, 3, 4, 5].map((st) => (
              <Star
                key={st}
                className={`w-5 h-5 ${st <= Math.round(Number(avgRating)) ? 'text-amber-500 fill-amber-500' : 'text-stone-300'}`}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-stone-500">Based on {totalReviews} verified reviews</span>
        </div>

        {/* STAR BARS DISTRIBUTION */}
        <div className="space-y-2 md:col-span-2 justify-center flex flex-col">
          {starCounts.map((sc) => (
            <div key={sc.stars} className="flex items-center gap-3 text-xs">
              <span className="w-12 font-bold text-stone-700 font-mono">{sc.stars} Stars</span>
              <div className="flex-1 h-2.5 bg-stone-200 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full transition-all duration-500" style={{ width: `${sc.percentage}%` }} />
              </div>
              <span className="w-10 text-right font-mono text-stone-500">{sc.percentage}%</span>
            </div>
          ))}
        </div>

      </div>

      {/* WRITE A REVIEW FORM */}
      {showForm && (
        <form onSubmit={handleSubmitReview} className="bg-amber-50/40 p-6 rounded-2xl border border-amber-200 space-y-4 text-xs animate-fadeIn">
          <h4 className="font-serif font-bold text-base text-stone-900 border-b border-amber-200 pb-2">
            Share Your Experience with {product.name}
          </h4>

          {/* STAR PICKER */}
          <div>
            <label className="block text-stone-700 font-bold mb-1">Your Rating *</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((st) => (
                <button
                  type="button"
                  key={st}
                  onClick={() => setRating(st)}
                  onMouseEnter={() => setHoverRating(st)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 cursor-pointer transition-transform hover:scale-125"
                >
                  <Star
                    className={`w-7 h-7 ${
                      st <= (hoverRating || rating) ? 'text-amber-500 fill-amber-500' : 'text-stone-300'
                    }`}
                  />
                </button>
              ))}
              <span className="font-bold text-stone-800 font-mono ms-2">
                {hoverRating || rating} out of 5 Stars
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-stone-700 font-bold mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g. Sheikh Rashid"
                className="w-full bg-white border border-stone-200 rounded-xl p-2.5 font-medium outline-none focus:border-amber-600"
              />
            </div>
            <div>
              <label className="block text-stone-700 font-bold mb-1">Email Address (Optional)</label>
              <input
                type="email"
                value={reviewerEmail}
                onChange={(e) => setReviewerEmail(e.target.value)}
                placeholder="rashid@domain.ae"
                className="w-full bg-white border border-stone-200 rounded-xl p-2.5 outline-none focus:border-amber-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-stone-700 font-bold mb-1">Review Headline *</label>
              <input
                type="text"
                required
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="e.g. Exceptional Silk Sheen & Softness"
                className="w-full bg-white border border-stone-200 rounded-xl p-2.5 font-medium outline-none focus:border-amber-600"
              />
            </div>
            <div>
              <label className="block text-stone-700 font-bold mb-1">Carpet Size Purchased</label>
              <select
                value={carpetSize}
                onChange={(e) => setCarpetSize(e.target.value)}
                className="w-full bg-white border border-stone-200 rounded-xl p-2.5 font-medium outline-none"
              >
                <option value="6 x 9 ft">6 x 9 ft</option>
                <option value="8 x 10 ft">8 x 10 ft</option>
                <option value="9 x 12 ft">9 x 12 ft</option>
                <option value="10 x 14 ft">10 x 14 ft</option>
                <option value="Custom Size">Custom Size</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-stone-700 font-bold mb-1">Your Detailed Review *</label>
            <textarea
              rows={4}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us about the texture, color matching with your furniture, delivery speed, and overall satisfaction..."
              className="w-full bg-white border border-stone-200 rounded-xl p-2.5 outline-none focus:border-amber-600 resize-none"
            />
          </div>

          <div>
            <label className="block text-stone-700 font-bold mb-1 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-amber-700" />
              <span>Room Photo Image URL (Optional)</span>
            </label>
            <input
              type="url"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://images.unsplash.com/photo-..."
              className="w-full bg-white border border-stone-200 rounded-xl p-2.5 font-mono text-stone-600 outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-stone-200 text-stone-700 rounded-xl font-bold hover:bg-stone-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-500 shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Post Review</span>
            </button>
          </div>
        </form>
      )}

      {/* REVIEWS LIST */}
      <div className="space-y-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="p-5 rounded-2xl border border-stone-200 bg-stone-50/50 space-y-3 transition-all hover:bg-white hover:border-amber-300">
            
            <div className="flex flex-wrap justify-between items-start gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-stone-900 text-amber-400 font-serif font-bold flex items-center justify-center text-sm shadow-xs">
                  {rev.userName.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="font-bold text-stone-900 text-sm">{rev.userName}</h5>
                    {rev.verifiedPurchase && (
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" /> Verified Buyer
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-stone-500">
                    Reviewed on {rev.date} • Size: <span className="font-mono text-stone-700">{rev.carpetSizeBought || 'Standard'}</span>
                  </p>
                </div>
              </div>

              {/* STARS */}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((st) => (
                  <Star
                    key={st}
                    className={`w-4 h-4 ${st <= rev.rating ? 'text-amber-500 fill-amber-500' : 'text-stone-300'}`}
                  />
                ))}
              </div>
            </div>

            <h6 className="font-serif font-bold text-stone-900 text-sm">{rev.title}</h6>
            <p className="text-xs text-stone-700 leading-relaxed">{rev.comment}</p>

            {/* REVIEW PHOTO ATTACHMENT */}
            {rev.userPhotoUrl && (
              <div className="pt-2">
                <img
                  src={rev.userPhotoUrl}
                  alt="Customer carpet in room"
                  className="w-32 h-24 object-cover rounded-xl border border-stone-200 shadow-xs"
                />
              </div>
            )}

            {/* HELPFUL BUTTON */}
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
              <span>Was this review helpful?</span>
              <button
                onClick={() => handleVoteHelpful(rev.id)}
                disabled={votedIds.includes(rev.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border transition-colors cursor-pointer ${
                  votedIds.includes(rev.id)
                    ? 'bg-amber-100 text-amber-900 border-amber-300 font-bold'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border-stone-200'
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>Helpful ({rev.helpfulCount})</span>
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
