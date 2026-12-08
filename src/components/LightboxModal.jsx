import { useEffect } from 'react';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';

const LightboxModal = ({ photos = [], activeIndex = 0, onClose, onNavigate }) => {
  const total = photos.length;
  const current = photos[activeIndex];

  useEffect(() => {
    if (!current) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && total > 1) {
        onNavigate((activeIndex + 1) % total);
      } else if (event.key === 'ArrowLeft' && total > 1) {
        onNavigate((activeIndex - 1 + total) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, current, onClose, onNavigate, total]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || current.alt || 'Image preview'}
      className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="w-full flex items-center justify-between gap-4 mb-4 text-white">
          <div className="flex items-center gap-3 min-w-0">
            {current.eventTitle && (
              <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-primary/20 border border-primary/40 text-secondary truncate">
                {current.eventTitle}
              </span>
            )}
            {current.periodLabel && (
              <span className="text-xs font-mono text-muted hidden sm:inline">
                {current.periodLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {total > 1 && (
              <span className="text-xs font-mono text-muted">
                {activeIndex + 1} / {total}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="w-10 h-10 rounded-full glass border border-white/20 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <FiX className="text-xl" />
            </button>
          </div>
        </div>

        {/* Main Image Container */}
        <div className="relative w-full rounded-2xl overflow-hidden bg-[#050811] border border-white/15 shadow-2xl flex items-center justify-center max-h-[75vh]">
          <img
            src={current.src}
            alt={current.alt || current.caption || 'ACM Shivalik event photograph'}
            className="max-h-[75vh] w-auto max-w-full object-contain"
          />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + total) % total)}
                aria-label="Previous image"
                className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-white hover:bg-primary transition-colors flex items-center justify-center cursor-pointer"
              >
                <FiChevronLeft className="text-xl" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % total)}
                aria-label="Next image"
                className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-white hover:bg-primary transition-colors flex items-center justify-center cursor-pointer"
              >
                <FiChevronRight className="text-xl" />
              </button>
            </>
          )}
        </div>

        {/* Caption */}
        {current.caption && (
          <div className="mt-4 text-center max-w-3xl">
            {current.tag && (
              <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-secondary mb-1">
                {current.tag}
              </span>
            )}
            <p className="text-sm md:text-base text-white/90">{current.caption}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LightboxModal;
