import { Button } from '@/components/ui/button';
import { Phone, MapPin, ArrowRight, ShieldCheck, MessageCircle } from 'lucide-react';
import storefront from '@/assets/storefront.jpg.asset.json';
import { useEffect, useRef } from 'react';

const HeroSection = () => {
  const layerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);


  // Mouse parallax (pointer-fine only) + gentle scroll parallax
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      if (!fine || !layerRef.current) return;
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        layerRef.current!.style.transform = `translate3d(${x * 26}px, ${y * 18}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!imgRef.current) return;
      const y = Math.min(window.scrollY, 700);
      imgRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
    };


    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const highlights = [
    { label: 'Genuine Brands', dot: 'bg-accent' },
    { label: 'Fair, Honest Pricing', dot: 'bg-secondary' },
    { label: 'After-Sale Support', dot: 'bg-primary' },
  ];

  return (
    <section
      id="home"
      className="noise-overlay relative flex min-h-[100svh] items-center overflow-hidden pt-24 md:pt-28"
    >
      {/* Cinematic backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div ref={imgRef} className="h-full w-full will-change-transform">
          <img
            src={storefront.url}
            alt="Qadeeri Electronics shop exterior on Main Malir Tanki Road, Karachi"
            {...{ fetchpriority: 'high' }}
            decoding="async"
            className="h-full w-full animate-ken-burns object-cover motion-reduce:animate-none"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-foreground/30" />

      </div>


      {/* Animated glow + floating decorative elements */}
      <div ref={layerRef} className="pointer-events-none absolute inset-0 z-[1] will-change-transform">
        <div className="absolute -left-24 top-16 h-[26rem] w-[26rem] rounded-full bg-primary/30 blur-[120px] animate-glow-pulse" />
        <div className="absolute right-[-6rem] top-1/3 h-[24rem] w-[24rem] rounded-full bg-secondary/25 blur-[130px] animate-glow-pulse [animation-delay:2s]" />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-accent/20 blur-[110px] animate-glow-pulse [animation-delay:4s]" />
        <div className="absolute right-[18%] top-[22%] hidden h-24 w-24 rotate-12 rounded-2xl border border-background/20 bg-background/5 backdrop-blur-md animate-float-slow lg:block" />
        <div className="absolute right-[30%] bottom-[18%] hidden h-16 w-16 -rotate-6 rounded-full border border-secondary/40 bg-secondary/10 backdrop-blur-md animate-float-slow [animation-delay:1.5s] lg:block" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-3xl animate-fade-in rounded-3xl border border-background/15 bg-foreground/25 p-6 shadow-elegant backdrop-blur-xl sm:p-9 md:p-11">

          <div className="glass-dark mb-7 inline-flex animate-blur-in items-center gap-2 rounded-full px-4 py-2 text-background">
            <MapPin className="h-4 w-4 text-secondary" />
            <span className="text-xs font-medium tracking-[0.14em] uppercase">
              Main Malir Tanki Road, Karachi
            </span>
          </div>

          <h1 className="mb-7 text-4xl font-bold leading-[1.08] tracking-tight text-background sm:text-5xl lg:text-[4.25rem]">
            <span className="block animate-blur-in [animation-delay:120ms]">Your Trusted Partner for</span>
            <span className="mt-2 block animate-blur-in bg-gradient-to-r from-secondary via-secondary to-accent bg-clip-text text-transparent [animation-delay:260ms]">
              Premium Home Appliances
            </span>
          </h1>

          <p className="mb-10 max-w-xl animate-blur-in text-base leading-relaxed text-background/85 [animation-delay:400ms] md:text-lg">
            Genuine, high-quality appliances and kitchen solutions for homes and commercial
            projects — chimneys, geysers, fans, washing machines, hobs and more, from the brands
            Karachi trusts.
          </p>

          <div className="mb-6 flex animate-blur-in flex-col gap-4 [animation-delay:520ms] sm:flex-row">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="btn-shine h-13 rounded-full px-7 text-base shadow-elegant transition-transform duration-300 hover:scale-[1.03]"
            >
              <a href="#products" className="group gap-2">
                Explore Our Range
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="glass-dark h-13 rounded-full border-background/40 px-7 text-base text-background transition-all duration-300 hover:scale-[1.03] hover:bg-background hover:text-foreground"
            >
              <a href="https://wa.me/923452733796" target="_blank" rel="noopener noreferrer" className="group gap-2">
                <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                WhatsApp Us
              </a>
            </Button>
          </div>

          <p className="mb-10 animate-blur-in text-sm text-background/75 [animation-delay:580ms]">
            For an instant reply, send us a WhatsApp message on{' '}
            <a
              href="https://wa.me/923452733796"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-secondary underline-offset-4 hover:underline"
            >
              0345-2733796
            </a>{' '}
            — or call{' '}
            <a href="tel:+923159210046" className="font-semibold text-secondary underline-offset-4 hover:underline">
              0315-9210046
            </a>
            .
          </p>


          <div className="flex animate-blur-in flex-wrap items-center gap-x-7 gap-y-3 text-background/80 [animation-delay:640ms]">
            {highlights.map((h) => (
              <div key={h.label} className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${h.dot}`} />
                <span className="text-sm">{h.label}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 text-background/70">
              <ShieldCheck className="h-4 w-4 text-accent" />
              <span className="text-sm">Warranty assistance included</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to next section"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-background/70 transition-colors hover:text-background md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative flex h-9 w-5 items-start justify-center rounded-full border border-background/40 p-1">
          <span className="h-1.5 w-1 animate-scroll-hint rounded-full bg-secondary" />
        </span>
      </a>
    </section>
  );
};

export default HeroSection;
