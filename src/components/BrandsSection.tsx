import Reveal from './Reveal';
import TiltCard from './TiltCard';
import { Sparkles } from 'lucide-react';

const brands = [
  'Glamgas',
  'Canon',
  'Khursheed',
  'Taimoor',
  'Pak Fan',
  'Royal Fans',
  'SK Fans',
  'Super Asia',
];

const BrandsSection = () => {
  return (
    <section id="brands" className="relative overflow-hidden bg-card py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[140px] animate-glow-pulse" />

      <div className="container relative mx-auto px-4">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
            <Sparkles className="h-3.5 w-3.5" />
            Brands We Deal In
          </span>
          <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight text-foreground md:text-[2.75rem]">
            Trusted Names, Genuine Products
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            We proudly stock leading local and imported brands — every product genuine, hand-picked
            for quality and long-lasting performance.
          </p>
        </Reveal>

        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand, i) => (
            <Reveal as="li" key={brand} delay={Math.min(i, 8) * 70} variant="scale" className="list-none">
              <TiltCard intensity={5} className="h-full">
                <div className="gradient-border relative flex h-28 items-center justify-center overflow-hidden rounded-2xl border border-border/70 bg-background/70 shadow-soft backdrop-blur-sm transition-shadow duration-500 hover:shadow-elegant">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/0 via-accent/0 to-secondary/0 transition-all duration-700 group-hover:from-primary/[0.06] group-hover:via-accent/[0.05] group-hover:to-secondary/[0.09]" />
                  <span className="relative font-serif text-xl font-semibold tracking-wide text-muted-foreground grayscale transition-all duration-500 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:grayscale-0 md:text-2xl">
                    {brand}
                  </span>
                  <span className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary to-transparent transition-all duration-500 group-hover:w-2/3" />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={160} className="mt-12 text-center">
          <p className="glass inline-block rounded-full px-7 py-3.5 text-sm text-muted-foreground shadow-soft">
            …and other leading{' '}
            <span className="font-medium text-foreground">local &amp; imported brands</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default BrandsSection;
