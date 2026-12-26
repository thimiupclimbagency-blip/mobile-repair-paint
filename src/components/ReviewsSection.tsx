import { useEffect, useMemo, useState } from 'react';
import { MessageSquarePlus, Star, X } from 'lucide-react';
import { businessConfig, type ReviewItem } from '../config/business';

const STORAGE_KEY_REVIEWS = 'mbmm_local_reviews_v1';

function loadUserReviews(): ReviewItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_REVIEWS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ReviewsSection() {
  const [userReviews, setUserReviews] = useState<ReviewItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [showMore, setShowMore] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  // Form state
  const [author, setAuthor] = useState('');
  const [area, setArea] = useState('Midtown');
  const [service, setService] = useState<string>(businessConfig.services[0].shortName);
  const [rating, setRating] = useState(5);
  const [headline, setHeadline] = useState('');
  const [body, setBody] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);

  useEffect(() => {
    setUserReviews(loadUserReviews());
  }, []);

  const allReviews = useMemo(
    () => [...userReviews, ...businessConfig.reviews.items],
    [userReviews]
  );

  const avgRating = useMemo(() => {
    if (allReviews.length === 0) return '5.0';
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / allReviews.length).toFixed(1);
  }, [allReviews]);

  const filteredReviews = useMemo(() => {
    if (activeFilter === 'All') return allReviews;
    return allReviews.filter((r) => r.service === activeFilter);
  }, [allReviews, activeFilter]);

  const maxCap = businessConfig.reviews.maxVisible;
  const initialCap = businessConfig.reviews.initialVisible;
  const cappedMatches = filteredReviews.slice(0, maxCap);
  const visibleReviews = showMore ? cappedMatches : cappedMatches.slice(0, initialCap);
  const remainingCount = Math.max(0, cappedMatches.length - initialCap);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setShowMore(false);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !headline.trim() || !body.trim()) {
      setFormError('Please fill in your name, short title, and review note.');
      return;
    }
    setFormError(null);
    const newReview: ReviewItem = {
      id: `user-${Date.now()}`,
      author: author.trim(),
      area: area.trim() || businessConfig.city,
      service,
      rating,
      headline: headline.trim(),
      body: body.trim(),
      dateLabel: 'Just now (local)',
    };
    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY_REVIEWS, JSON.stringify(updated));
    } catch {
      // Ignore storage error
    }
    setAuthor('');
    setHeadline('');
    setBody('');
    setRating(5);
    setFormSuccess(true);
    setFormOpen(false);
    setActiveFilter('All');
    setShowMore(false);
  };

  return (
    <section id="reviews" className="scroll-mt-6 bg-canvas-cream py-10 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-2xl sm:text-4xl uppercase text-ink">
            ATLANTA REVIEWS
          </h2>

          {/* Yellow 5-star summary bar with overlapping pill */}
          <div className="relative mt-5 inline-flex flex-col items-center">
            <div className="nb-card flex items-center gap-1.5 sm:gap-2 rounded-2xl bg-accent-yellow px-4 py-2.5 sm:px-7 sm:py-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="h-5 w-5 sm:h-8 sm:w-8 fill-ink text-ink"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="nb-badge-shadow -mt-2.5 rounded-full bg-white px-3.5 py-0.5 text-xs sm:text-sm font-extrabold text-ink tabular-nums">
              {avgRating} Stars · {allReviews.length} Reviews
            </span>
          </div>

          <p className="mt-3 text-xs font-semibold text-ink/60">
            Sample reviews shown below — swap in verified reviews inside <code className="font-bold">src/config/business.ts</code>.
          </p>
        </div>

        {/* Filter strip + Leave a Review button */}
        <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {businessConfig.reviews.filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  className={`nb-btn shrink-0 rounded-xl px-2.5 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-extrabold whitespace-nowrap ${
                    active ? 'bg-accent-yellow text-ink' : 'bg-white text-ink hover:bg-canvas-cream-soft'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setFormOpen((prev) => !prev);
              setFormSuccess(false);
            }}
            className="nb-btn inline-flex h-10 sm:h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-ink px-4 text-xs sm:text-sm font-extrabold text-white hover:bg-charcoal whitespace-nowrap shrink-0"
          >
            {formOpen ? <X className="h-4 w-4" /> : <MessageSquarePlus className="h-4 w-4" />}
            <span>{formOpen ? 'Close Review Form' : 'Leave a Review'}</span>
          </button>
        </div>

        {formSuccess && (
          <div className="nb-card mt-4 rounded-2xl bg-accent-yellow px-4 py-3 text-sm font-extrabold text-ink">
            Thanks! Your review was saved locally in this browser and added above.
          </div>
        )}

        {/* Review Submission Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmitReview}
            className="nb-card mt-5 rounded-3xl bg-white p-5 sm:p-6 space-y-4"
          >
            <h3 className="font-display text-lg text-ink">Share your experience</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your Name *"
                className="h-11 rounded-xl border-[2.5px] border-ink bg-canvas-cream px-3 text-sm font-semibold text-ink placeholder:text-ink/50"
              />
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Atlanta Area (e.g. Midtown)"
                className="h-11 rounded-xl border-[2.5px] border-ink bg-canvas-cream px-3 text-sm font-semibold text-ink placeholder:text-ink/50"
              />
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                aria-label="Service received"
                className="h-11 rounded-xl border-[2.5px] border-ink bg-canvas-cream px-3 text-sm font-bold text-ink"
              >
                {businessConfig.services.map((s) => (
                  <option key={s.slug} value={s.shortName}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-extrabold uppercase text-ink/70">Rating</p>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5 stars`}
                    className={`nb-btn flex h-10 w-10 items-center justify-center rounded-xl ${
                      value <= rating ? 'bg-accent-yellow' : 'bg-canvas-cream'
                    }`}
                  >
                    <Star
                      className={`h-5 w-5 ${value <= rating ? 'fill-ink text-ink' : 'text-ink/40'}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="Short headline *"
              className="h-11 w-full rounded-xl border-[2.5px] border-ink bg-canvas-cream px-3 text-sm font-semibold text-ink placeholder:text-ink/50"
            />
            <textarea
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="How did the repair go? *"
              className="w-full rounded-xl border-[2.5px] border-ink bg-canvas-cream p-3 text-sm font-semibold text-ink placeholder:text-ink/50"
            />
            {formError && (
              <p className="text-sm font-extrabold text-brand-dark" role="alert">
                {formError}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold text-ink/60">
                Note: reviews added here are stored locally in your browser.
              </p>
              <button
                type="submit"
                className="nb-btn h-11 rounded-xl bg-accent-yellow px-5 text-sm font-extrabold text-ink hover:bg-accent-yellow-hover"
              >
                Post Review Locally
              </button>
            </div>
          </form>
        )}

        {/* Review Cards Grid (4 initially, expand up to 10 max) */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:gap-6 md:grid-cols-2">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="nb-card flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-white p-3.5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${s <= review.rating ? 'fill-accent-yellow text-ink' : 'text-ink/25'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-brand-dark">{review.service}</span>
                </div>
                <h3 className="mt-2 font-display text-base sm:text-lg text-ink leading-snug">
                  {review.headline}
                </h3>
                <p className="mt-1.5 line-clamp-2 sm:line-clamp-none text-xs sm:text-sm leading-relaxed text-ink/85">
                  {review.body}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t-2 border-ink/10 pt-2.5 text-xs font-bold text-ink/70">
                <span>
                  {review.author} · {review.area}
                </span>
                <span>{review.dateLabel}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Empty filter fallback */}
        {visibleReviews.length === 0 && (
          <div className="nb-card mt-5 rounded-2xl bg-white p-6 text-center">
            <p className="text-sm font-bold text-ink">
              No reviews under &ldquo;{activeFilter}&rdquo; yet.
            </p>
            <button
              type="button"
              onClick={() => handleFilterChange('All')}
              className="nb-btn mt-3 h-10 rounded-xl bg-accent-yellow px-4 text-xs font-extrabold text-ink"
            >
              Show All Reviews
            </button>
          </div>
        )}

        {/* Pagination button (4 -> up to 10 max) */}
        {remainingCount > 0 && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              className="nb-btn inline-flex h-11 items-center rounded-xl bg-accent-yellow px-6 text-sm font-extrabold text-ink hover:bg-accent-yellow-hover tabular-nums"
            >
              {showMore ? 'Show Fewer Reviews' : `View More Reviews (${remainingCount})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
