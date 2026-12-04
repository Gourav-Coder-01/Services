import { useState } from 'react';
import { Star, Quote, CheckCircle2, ArrowRight } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const REVIEWS = [
  {
    name: 'Rajesh Sharma',
    location: 'Shahdara, Delhi',
    service: 'Grevol EVAUM D016 (16 kWh Cargo)',
    rating: 5,
    quote:
      '170 cu ft load body aur 180 km real-life range se daily market deliveries kaafi smooth ho gayi hain. Running cost bhi kam hai aur booking/support clear raha.',
  },
  {
    name: 'Imran Ansari',
    location: 'Vishwas Nagar, Delhi',
    service: 'Grevol Loader L5 (750 kg EV)',
    rating: 5,
    quote:
      'Parcel aur FMCG supply ke liye best commercial loader mila. Bina no-entry tension ke din bhar kaam ho jata hai aur weekly plan samajhne mein poori madad mili.',
  },
  {
    name: 'Pooja Verma',
    location: 'Preet Vihar, Delhi',
    service: 'DL, RC & Insurance Desk',
    rating: 5,
    quote:
      'Required documents pehle hi clear bata diye gaye teh, isliye DL renewal aur vehicle insurance ka kaam bina kisi bhatkav ke jaldi ho gaya.',
  },
  {
    name: 'Deepak Gupta',
    location: 'Laxmi Nagar, Delhi',
    service: 'Mayuri L5 Rattan Cargo',
    rating: 5,
    quote:
      'Local distribution aur shop restocking ke liye compact aur sturdy cargo gaadi mili. Time par guidance aur clear process ne kaam kaafi aasan bana diya.',
  },
  {
    name: 'Sandeep Yadav',
    location: 'Ghaziabad, NCR',
    service: 'PAN, GST & Vahan Support',
    rating: 5,
    quote:
      'Documentation aur commercial vehicle papers ke liye baar-baar chakkar nahi lagane pade. Har update time par mila aur team ka response helpful raha.',
  },
];

function ReviewCard({ review, duplicate = false, onPause, onResume }) {
  return (
    <article
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : 0}
      onMouseEnter={onPause}
      onMouseLeave={onResume}
      onTouchStart={onPause}
      onFocus={onPause}
      onBlur={onResume}
      className="w-72.5 sm:w-85 lg:w-92.5 shrink-0 rounded-2xl bg-slate-950 border border-slate-800 hover:border-sky-500/60 focus-visible:border-sky-500/60 focus-visible:outline-none p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <div
            className="flex items-center gap-1 text-amber-400"
            aria-label={duplicate ? undefined : `${review.rating} out of 5 stars`}
          >
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <Quote className="w-5 h-5 text-slate-700 shrink-0" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed select-text">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-800/90 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-black text-white truncate">{review.name}</p>
          <p className="text-[11px] text-slate-400 truncate">{review.location}</p>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/90 border border-emerald-800/70 text-emerald-300 text-[11px] font-bold shrink-0">
          <CheckCircle2 className="w-3 h-3 shrink-0" />
          <span className="max-w-32.5 truncate">{review.service}</span>
        </span>
      </div>
    </article>
  );
}

export default function CustomerReviews({ openEnquiry }) {
  const [isPaused, setIsPaused] = useState(false);

  const handlePause = () => setIsPaused(true);
  const handleResume = () => setIsPaused(false);

  return (
    <section
      id="customer-reviews"
      onMouseLeave={handleResume}
      onTouchEnd={handleResume}
      onTouchCancel={handleResume}
      className="py-10 sm:py-14 bg-slate-900/60 border-t border-slate-800/80 text-white overflow-x-clip"
    >
      <style>{`
        @keyframes reviewMarqueeRight {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0%, 0, 0);
          }
        }
        .animate-review-marquee-right {
          display: flex;
          width: max-content;
          animation: reviewMarqueeRight 34s linear infinite;
          will-change: transform;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
            <div className="max-w-2xl">
              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                Customer Feedback
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white mt-1 leading-tight">
                What Our Customers Say
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm lg:text-base mt-1.5 leading-relaxed">
                Real experiences from EV cargo fleet operators and online documentation clients.
              </p>
            </div>

            {typeof openEnquiry === 'function' && (
              <button
                type="button"
                onClick={() => openEnquiry('General Service / EV Enquiry', 'Customer Review CTA')}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-slate-950 text-xs sm:text-sm font-extrabold transition-all cursor-pointer shrink-0"
              >
                <span>Start Your Enquiry</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </RevealOnScroll>
      </div>

      {/* Infinite Right-Scrolling Reviews Track */}
      <div className="relative w-full overflow-hidden">
        <div
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          className="animate-review-marquee-right gap-4 sm:gap-5 px-4 sm:px-6 lg:px-8 py-1"
        >
          {REVIEWS.map((review, idx) => (
            <ReviewCard
              key={`primary-${review.name}-${idx}`}
              review={review}
              onPause={handlePause}
              onResume={handleResume}
            />
          ))}
          {REVIEWS.map((review, idx) => (
            <ReviewCard
              key={`clone-${review.name}-${idx}`}
              review={review}
              duplicate
              onPause={handlePause}
              onResume={handleResume}
            />
          ))}
        </div>
      </div>
    </section>
  );
}