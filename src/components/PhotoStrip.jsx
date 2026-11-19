import { gallery } from '../data/gallery.js';

export default function PhotoStrip() {
  const tiles = [...gallery, ...gallery];
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip__track">
        {tiles.map((g, i) => (
          <span className="strip__tile" key={`${g.id}-${i}`}>
            <img src={g.src} width={g.w} height={g.h} alt="" loading="lazy" />
          </span>
        ))}
      </div>
    </div>
  );
}
