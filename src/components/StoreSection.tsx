import Reveal from './Reveal';
import TiltCard from './TiltCard';
import shopExterior from '@/assets/shop-exterior.jpg.asset.json';
import shopInterior from '@/assets/shop-interior.jpg.asset.json';

const photos = [
  {
    src: shopExterior.url,
    alt: 'Qadeeri Electronics storefront on Main Malir Tanki Road, Karachi',
    caption: 'Our Storefront',
    text: 'Easy to spot on Main Malir Tanki Road — Glam Gas, SK Fans and Tamoor signage above the shop.',
  },
  {
    src: shopInterior.url,
    alt: 'Built-in ovens and cooktops displayed inside the Qadeeri Electronics showroom',
    caption: 'Inside the Showroom',
    text: 'Built-in ovens, hobs and cooktops from Glam Gas, Canon and Super Asia on live display.',
  },
];

const StoreSection = () => {
  return (
    <section id="store" className="relative overflow-hidden py-24 md:py-32">
      <div className="mesh-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-[130px] animate-glow-pulse" />

      <div className="container relative mx-auto px-4">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full border border-primary/25 bg-primary/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            Our Store
          </span>
          <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight text-foreground md:text-[2.75rem]">
            A Real Showroom You Can Visit
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Not an online-only listing — walk in, see the appliances working, and buy with confidence.
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {photos.map((photo, i) => (
            <Reveal key={photo.caption} delay={i * 120} variant="blur">
              <TiltCard className="h-full">
                <figure className="group h-full overflow-hidden rounded-2xl border border-border/70 bg-card/80 shadow-soft backdrop-blur-sm transition-shadow duration-500 hover:shadow-elegant">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform [transition-duration:1200ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />
                  </div>
                  <figcaption className="p-7">
                    <h3 className="mb-2 text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                      {photo.caption}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{photo.text}</p>
                  </figcaption>
                </figure>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreSection;
