/* Hero-Karten: animierte GIFs für jede Leistungskarte. */
const IMAGES = { spray: 'reinigung', shelf: 'regal', home: 'haushalt' };

export default function PhotoIcon({ name }) {
  return <span className={'hp hp-' + name} aria-hidden="true">
    {/* Animated WebP (~70% smaller than the GIF) with the GIF as fallback. */}
    <picture><source srcSet={`/fotografie/hero-karten/${IMAGES[name]}-anim.webp`} type="image/webp" />
    <img className="hp-img" src={`/fotografie/hero-karten/${IMAGES[name]}.gif`} alt="" width="300" height="300" decoding="async" /></picture>
  </span>;
}
