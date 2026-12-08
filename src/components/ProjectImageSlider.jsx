import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export default function ProjectImageSlider({
  images = [],
  title = 'Project',
  variant = 'detail', // 'detail' | 'card'
  intervalMs = 4500,
  autoPlay = true,
  eager = false,
  emptyFallback = null,
}) {
  const reduceMotion = useReducedMotion()
  const [rawIndex, setRawIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const [failedUrls, setFailedUrls] = useState(() => new Set())
  const touchStartXRef = useRef(null)

  const count = images.length
  const activeIndex = count > 0 ? ((rawIndex % count) + count) % count : 0
  const current = count > 0 ? images[activeIndex] : null

  const goTo = useCallback(
    (nextIdx, dir = 1) => {
      if (count <= 1) return
      setDirection(dir)
      setRawIndex(((nextIdx % count) + count) % count)
    },
    [count]
  )

  const goNext = useCallback(() => {
    goTo(activeIndex + 1, 1)
  }, [activeIndex, goTo])

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1, -1)
  }, [activeIndex, goTo])

  useEffect(() => {
    if (!autoPlay || count <= 1 || paused || reduceMotion) return
    const timer = setInterval(() => {
      setDirection(1)
      setRawIndex((prev) => (prev + 1) % count)
    }, intervalMs)
    return () => clearInterval(timer)
  }, [autoPlay, count, paused, reduceMotion, intervalMs])

  const markFailed = (url) => {
    setFailedUrls((prev) => {
      if (prev.has(url)) return prev
      const next = new Set(prev)
      next.add(url)
      return next
    })
  }

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches?.[0]?.clientX ?? null
  }

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null || count <= 1) return
    const endX = event.changedTouches?.[0]?.clientX
    if (typeof endX !== 'number') return
    const delta = endX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(delta) < 40) return
    if (delta < 0) goNext()
    else goPrev()
  }

  if (count === 0) {
    return emptyFallback
  }

  // -------------------------------------------------------------------------
  // Card variant (used inside .work-preview on /work)
  // -------------------------------------------------------------------------
  if (variant === 'card') {
    const isBroken = !current?.url || failedUrls.has(current.url)

    return (
      <div
        className="relative h-full w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
        }}
      >
        <AnimatePresence initial={false}>
          {!isBroken ? (
            <motion.img
              key={current.url}
              src={current.url}
              alt={current.caption ? `${title} — ${current.caption}` : `${title} preview`}
              loading={eager && activeIndex === 0 ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => markFailed(current.url)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-contain"
            />
          ) : (
            <div key="broken" className="flex h-full w-full items-center justify-center">
              {emptyFallback}
            </div>
          )}
        </AnimatePresence>

        {count > 1 && (
          <div
            className="absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-paper/75 px-2.5 py-1.5 backdrop-blur-md"
            role="tablist"
            aria-label={`${title} slides`}
          >
            {images.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={item.url}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View image ${idx + 1} of ${count}`}
                  onClick={(event) => {
                    event.preventDefault()
                    event.stopPropagation()
                    goTo(idx, idx > activeIndex ? 1 : -1)
                  }}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${focusRing} ${
                    isActive ? 'w-5 bg-ink' : 'w-1.5 bg-ink/25 hover:bg-ink/50'
                  }`}
                />
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // -------------------------------------------------------------------------
  // Detail variant (used on /work/:slug and CMS Live Preview)
  // -------------------------------------------------------------------------
  const isBroken = !current?.url || failedUrls.has(current.url)

  return (
    <figure
      className="group relative overflow-hidden rounded-[2rem] bg-surface p-5 md:p-8"
      tabIndex={count > 1 ? 0 : undefined}
      role={count > 1 ? 'region' : undefined}
      aria-roledescription={count > 1 ? 'carousel' : undefined}
      aria-label={count > 1 ? `${title} gallery` : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
      onKeyDown={(event) => {
        if (count <= 1) return
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          goNext()
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault()
          goPrev()
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slide counter pill */}
      {count > 1 && (
        <div className="pointer-events-none absolute right-5 top-5 z-10 rounded-full border border-black/[0.06] bg-paper/80 px-3 py-1 text-[11px] font-semibold tabular-nums text-ink/75 backdrop-blur-md md:right-7 md:top-7">
          {activeIndex + 1} / {count}
        </div>
      )}

      {/* Main media viewport */}
      <div className="relative flex min-h-56 items-center justify-center overflow-hidden sm:min-h-80 md:min-h-[26rem]">
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          {!isBroken ? (
            <motion.img
              key={current.url}
              src={current.url}
              alt={
                current.caption
                  ? `${title} — ${current.caption}`
                  : `${title} preview ${activeIndex + 1}`
              }
              onError={() => markFailed(current.url)}
              custom={direction}
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? 28 : -28 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? -28 : 28 }
              }
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[32rem] w-full rounded-xl object-contain"
            />
          ) : (
            <div key="broken" className="py-14 text-center text-sm text-muted">
              Image preview unavailable.
            </div>
          )}
        </AnimatePresence>

        {/* Prev / Next arrows */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className={`absolute left-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-paper/85 text-ink shadow-sm backdrop-blur-md transition hover:scale-105 hover:bg-paper md:left-2 md:h-11 md:w-11 ${focusRing}`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className={`absolute right-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-paper/85 text-ink shadow-sm backdrop-blur-md transition hover:scale-105 hover:bg-paper md:right-2 md:h-11 md:w-11 ${focusRing}`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Caption & pagination dots */}
      {(current?.caption || count > 1) && (
        <figcaption className="mt-4 flex flex-col items-center gap-3">
          {current?.caption && (
            <p className="max-w-2xl text-center text-xs leading-relaxed text-muted md:text-sm">
              {current.caption}
            </p>
          )}

          {count > 1 && (
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose slide"
            >
              {images.map((item, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={item.url}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to image ${idx + 1} of ${count}`}
                    onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${focusRing} ${
                      isActive ? 'w-7 bg-ink' : 'w-2 bg-ink/20 hover:bg-ink/45'
                    }`}
                  />
                )
              })}
            </div>
          )}
        </figcaption>
      )}
    </figure>
  )
}
