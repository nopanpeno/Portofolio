import { useState } from "react";

// Embed ringan: tampil thumbnail dulu, iframe YouTube baru dimuat setelah diklik.
export default function LiteShort({ id, title }) {
  const [play, setPlay] = useState(false);

  return (
    <div className="lite-short">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} aria-label={`Putar: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          <span className="lite-play" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
