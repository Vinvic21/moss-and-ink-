import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gallery } from '../data/gallery.js';
import Reveal from './Reveal.jsx';

export default function Gallery() {
  const [active, setActive] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
    document.body.style.overflow = active !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [active]);

  const step = (dir) => setActive((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length));

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const current = active !== null ? gallery[active] : null;

  return (
    <section className="gallery on-dark" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <Reveal>
          <h2 id="gallery-title" className="h2">Recent work</h2>
          <p className="lede">A look at tattoos from the shop. Select a photo to see it larger.</p>
        </Reveal>

        <ul className="gallery__grid">
          {gallery.map((g, i) => (
            <Reveal as="li" className="gallery__item" delay={(i % 3) * 90} key={g.id}>
              <button type="button" className="clay-frame clay-frame--dark tile" onClick={() => setActive(i)}>
                <img src={g.src} width={g.w} height={g.h} alt={g.alt} loading="lazy" />
                <span className="sr-only">Open larger photo: {g.title}</span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setActive(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActive(null);
        }}
      >
        {current && (
          <div className="lb">
            <button type="button" className="lb__btn lb__close" onClick={() => setActive(null)} aria-label="Close photo viewer">
              <X size={22} aria-hidden="true" />
            </button>
            <div className="clay-frame clay-frame--dark lb__stage">
              <img src={current.src} width={current.w} height={current.h} alt={current.alt} />
            </div>
            <div className="lb__controls">
              <button type="button" className="lb__btn" onClick={() => step(-1)} aria-label="Previous photo">
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
              <p className="lb__count" aria-live="polite">
                {current.title}, {active + 1} of {gallery.length}
              </p>
              <button type="button" className="lb__btn" onClick={() => step(1)} aria-label="Next photo">
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
