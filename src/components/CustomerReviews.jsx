import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Star,
  Quote,
  CheckCircle2,
  ArrowRight,
  MessageSquarePlus,
  X,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const STORAGE_KEY = 'skytech_customer_reviews_v1';

const DEFAULT_REVIEWS = [
  {
    id: 'default-1',
    name: 'Rajesh Sharma',
    location: 'Shahdara, Delhi',
    service: 'Grevol EVAUM D016 (16 kWh Cargo)',
    rating: 5,
    quote:
      '170 cu ft load body aur 180 km real-life range se daily market deliveries kaafi smooth ho gayi hain. Running cost bhi kam hai aur booking/support clear raha.',
  },
  {
    id: 'default-2',
    name: 'Imran Ansari',
    location: 'Vishwas Nagar, Delhi',
    service: 'Grevol Loader L5 (750 kg EV)',
    rating: 5,
    quote:
      'Parcel aur FMCG supply ke liye best commercial loader mila. Bina no-entry tension ke din bhar kaam ho jata hai aur weekly plan samajhne mein poori madad mili.',
  },
  {
    id: 'default-3',
    name: 'Pooja Verma',
    location: 'Preet Vihar, Delhi',
    service: 'DL, RC & Insurance Desk',
    rating: 5,
    quote:
      'Required documents pehle hi clear bata diye gaye teh, isliye DL renewal aur vehicle insurance ka kaam bina kisi bhatkav ke jaldi ho gaya.',
  },
  {
    id: 'default-4',
    name: 'Deepak Gupta',
    location: 'Laxmi Nagar, Delhi',
    service: 'Mayuri L5 Rattan Cargo',
    rating: 5,
    quote:
      'Local distribution aur shop restocking ke liye compact aur sturdy cargo gaadi mili. Time par guidance aur clear process ne kaam kaafi aasan bana diya.',
  },
  {
    name: 'Sandeep Yadav',
    id: 'default-5',
    location: 'Ghaziabad, NCR',
    service: 'PAN, GST & Vahan Support',
    rating: 5,
    quote:
      'Documentation aur commercial vehicle papers ke liye baar-baar chakkar nahi lagane pade. Har update time par mila aur team ka response helpful raha.',
  },
];

const SERVICE_OPTIONS = [
  'Grevol EVAUM D016 (16 kWh Cargo)',
  'Grevol Loader L5 (750 kg EV)',
  'Mayuri L5 Rattan Cargo',
  'Mayuri L5 Loader (Closed Body)',
  'DL, RC & Insurance Desk',
  'PAN, GST & Vahan Support',
];

function loadSavedReviews() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.name === 'string' &&
        typeof item.quote === 'string' &&
        item.name.trim() &&
        item.quote.trim()
    );
  } catch {
    return [];
  }
}

function ReviewCard({ review, duplicate = false, onPause, onResume }) {
  return (
    <article
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : 0}
      onMouseEnter={onPause}
      onMouseLeave={onResume}
      onTouchStart={onPause}
      onFocus={onPause}
      onBlur={onBlurHandler(onResume)}
      className="w-72.5 sm:w-85 lg:w-92.5 shrink-0 rounded-2xl bg-slate-950 border border-slate-800 hover:border-sky-500/60 focus-visible:border-sky-500/60 focus-visible:outline-none p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 shadow-lg"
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

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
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

function onBlurHandler(onResume) {
  return (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      onResume();
    }
  };
}

export default function CustomerReviews({ openEnquiry }) {
  const scrollerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [customReviews, setCustomReviews] = useState(() => loadSavedReviews());
  const [formOpen, setFormOpen] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    location: 'Delhi / NCR',
    service: SERVICE_OPTIONS[0],
    rating: 5,
    quote: '',
  });

  const allReviews = useMemo(
    () => [...customReviews, ...DEFAULT_REVIEWS],
    [customReviews]
  );

  const trackItems = useMemo(
    () => [
      ...allReviews.map((review, idx) => ({
        key: `set1-${review.id || review.name}-${idx}`,
        review,
        duplicate: false,
      })),
      ...allReviews.map((review, idx) => ({
        key: `set2-${review.id || review.name}-${idx}`,
        review,
        duplicate: true,
      })),
      ...allReviews.map((review, idx) => ({
        key: `set3-${review.id || review.name}-${idx}`,
        review,
        duplicate: true,
      })),
    ],
    [allReviews]
  );

  const stateRef = useRef({
    hovering: false,
    dragging: false,
    pointerId: null,
    lastX: 0,
    targetScrollLeft: 0,
    velocity: 0,
    initialized: false,
  });

  // Reset initial anchor if the number of reviews changes
  useEffect(() => {
    stateRef.current.initialized = false;
  }, [allReviews.length]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customReviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [customReviews]);

  const getSegmentWidth = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return 0;
    return el.scrollWidth / 3;
  }, []);

  const wrapIfNeeded = useCallback((el, segmentWidth, force = false) => {
    if (!el || segmentWidth <= 0) return;
    if (!force && stateRef.current.dragging) return;

    if (el.scrollLeft < segmentWidth * 0.45) {
      el.scrollLeft += segmentWidth;
      stateRef.current.targetScrollLeft += segmentWidth;
    } else if (el.scrollLeft > segmentWidth * 1.55) {
      el.scrollLeft -= segmentWidth;
      stateRef.current.targetScrollLeft -= segmentWidth;
    }
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let rafId;
    let lastTime = performance.now();
    const autoSpeedPxPerSec = 40;

    const initPosition = () => {
      const segmentWidth = getSegmentWidth();
      if (segmentWidth > 0 && !stateRef.current.initialized) {
        el.scrollLeft = segmentWidth;
        stateRef.current.targetScrollLeft = segmentWidth;
        stateRef.current.initialized = true;
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      initPosition();
      const segmentWidth = getSegmentWidth();
      const st = stateRef.current;

      if (segmentWidth > 0) {
        if (st.dragging) {
          el.scrollLeft = st.targetScrollLeft;
        } else {
          if (Math.abs(st.velocity) > 0.5) {
            st.targetScrollLeft += st.velocity * dt * 60;
            st.velocity *= Math.pow(0.9, dt * 60);
            el.scrollLeft = st.targetScrollLeft;
          } else {
            st.velocity = 0;

            if (!st.hovering) {
              st.targetScrollLeft -= autoSpeedPxPerSec * dt;
              el.scrollLeft = st.targetScrollLeft;
            } else {
              st.targetScrollLeft = el.scrollLeft;
            }
          }

          wrapIfNeeded(el, segmentWidth);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [getSegmentWidth, wrapIfNeeded]);

  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;

    const segmentWidth = getSegmentWidth();
    wrapIfNeeded(el, segmentWidth, true);

    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }

    stateRef.current.dragging = true;
    stateRef.current.pointerId = e.pointerId;
    stateRef.current.lastX = e.clientX;
    stateRef.current.targetScrollLeft = el.scrollLeft;
    stateRef.current.velocity = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const st = stateRef.current;
    if (!st.dragging || st.pointerId !== e.pointerId) return;

    const dx = e.clientX - st.lastX;
    st.lastX = e.clientX;
    st.targetScrollLeft -= dx;
    st.velocity = -dx;
  };

  const finishPointerDrag = (e) => {
    const st = stateRef.current;
    if (!st.dragging) return;
    if (e && st.pointerId !== null && e.pointerId !== undefined && st.pointerId !== e.pointerId) {
      return;
    }

    const el = scrollerRef.current;
    if (el && st.pointerId !== null) {
      try {
        el.releasePointerCapture(st.pointerId);
      } catch {
        // Ignore if already released
      }
    }

    st.dragging = false;
    st.pointerId = null;
    setIsDragging(false);

    if (el) {
      wrapIfNeeded(el, getSegmentWidth(), true);
    }
  };

  const handlePause = () => {
    stateRef.current.hovering = true;
  };

  const handleResume = () => {
    stateRef.current.hovering = false;
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedLocation = formData.location.trim() || 'Delhi / NCR';
    const trimmedQuote = formData.quote.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (trimmedQuote.length < 10) {
      setFormError('Please write at least 10 characters in your review.');
      return;
    }

    const newEntry = {
      id: `custom-${Date.now()}`,
      name: trimmedName,
      location: trimmedLocation,
      service: formData.service,
      rating: Number(formData.rating) || 5,
      quote: trimmedQuote,
    };

    setCustomReviews((prev) => [newEntry, ...prev]);
    setFormData({
      name: '',
      location: 'Delhi / NCR',
      service: formData.service,
      rating: 5,
      quote: '',
    });
    setFormError('');
    setSubmittedNotice(true);
    setFormOpen(false);
  };

  return (
    <section
      id="customer-reviews"
      className="py-10 sm:py-14 bg-slate-900/60 border-t border-slate-800/80 text-white overflow-x-clip"
    >
      <style>{`
        .reviews-smooth-track {
          scrollbar-width: none;
          -ms-overflow-style: none;
          -webkit-overflow-scrolling: touch;
        }
        .reviews-smooth-track::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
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

            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => {
                  setFormOpen((prev) => !prev);
                  setFormError('');
                  setSubmittedNotice(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 active:scale-[0.98] text-sky-300 border border-slate-700 hover:border-sky-400/60 text-xs sm:text-sm font-bold transition-all cursor-pointer"
              >
                {formOpen ? (
                  <>
                    <X className="w-4 h-4 shrink-0" />
                    <span>Close Form</span>
                  </>
                ) : (
                  <>
                    <MessageSquarePlus className="w-4 h-4 shrink-0" />
                    <span>Write a Review</span>
                  </>
                )}
              </button>

              {typeof openEnquiry === 'function' && (
                <button
                  type="button"
                  onClick={() => openEnquiry('General Service / EV Enquiry', 'Customer Review CTA')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-slate-950 text-xs sm:text-sm font-extrabold transition-all cursor-pointer"
                >
                  <span>Start Your Enquiry</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </RevealOnScroll>

        {submittedNotice && !formOpen && (
          <div className="mb-5 rounded-xl bg-emerald-950/80 border border-emerald-700/70 px-4 py-3 text-xs sm:text-sm text-emerald-200 flex items-center justify-between gap-3">
            <span className="font-semibold">
              Thank you! Your review has been added to the customer reviews section.
            </span>
            <button
              type="button"
              onClick={() => setSubmittedNotice(false)}
              className="text-emerald-300 hover:text-white text-xs font-bold cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Add Review Form */}
        {formOpen && (
          <form
            onSubmit={handleReviewSubmit}
            className="mb-7 rounded-2xl bg-slate-950 border border-slate-800 p-4 sm:p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-black text-white">
                  Share Your Experience
                </h3>
                <p className="text-xs text-slate-400">
                  Your review will appear right away in the reviews strip below.
                </p>
              </div>
              <div className="flex items-center gap-1" role="group" aria-label="Select star rating">
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, rating: starValue }))}
                    aria-label={`${starValue} star${starValue > 1 ? 's' : ''}`}
                    className="p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        starValue <= formData.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Amit Kumar"
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Area / City
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="e.g. Shahdara, Delhi"
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Service / Vehicle
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData((prev) => ({ ...prev, service: e.target.value }))}
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-white"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Your Review *
              </label>
              <textarea
                rows={3}
                value={formData.quote}
                onChange={(e) => setFormData((prev) => ({ ...prev, quote: e.target.value }))}
                placeholder="Tell others about your experience with the EV loader or documentation service..."
                className="w-full rounded-xl bg-slate-900 border border-slate-700 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 resize-none"
              />
            </div>

            {formError && (
              <p className="text-xs font-semibold text-amber-400">{formError}</p>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setFormOpen(false);
                  setFormError('');
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-slate-950 text-xs sm:text-sm font-extrabold transition-all cursor-pointer"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Smooth Drag + Infinite Right-Scrolling Reviews Track */}
      <div
        ref={scrollerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        className={`reviews-smooth-track relative w-full overflow-x-auto touch-pan-y ${
          isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
      >
        <div className="flex w-max gap-4 sm:gap-5 px-4 sm:px-6 lg:px-8 py-1">
          {trackItems.map(({ key, review, duplicate }) => (
            <ReviewCard
              key={key}
              review={review}
              duplicate={duplicate}
              onPause={handlePause}
              onResume={handleResume}
            />
          ))}
        </div>
      </div>
    </section>
  );
}