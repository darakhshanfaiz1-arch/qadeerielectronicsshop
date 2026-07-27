import {
  ChefHat,
  Flame,
  Zap,
  Fan,
  Wind,
  Shirt,
  WashingMachine,
  Microwave,
  CookingPot,
  Utensils,
  Soup,
  ArrowUpRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

type Product = { icon: LucideIcon; name: string; description: string };

const products: Product[] = [
  { icon: ChefHat, name: 'Kitchen Chimneys', description: 'Powerful, quiet chimneys for a smoke-free, modern kitchen.' },
  { icon: Flame, name: 'Gas Geysers', description: 'Efficient gas water heaters delivering instant hot water.' },
  { icon: Zap, name: 'Electric Geysers', description: 'Durable electric geysers with reliable heating performance.' },
  { icon: Fan, name: 'Ceiling Fans', description: 'Elegant, energy-efficient ceiling fans from trusted brands.' },
  { icon: Wind, name: 'Exhaust Fans', description: 'Strong airflow exhaust fans for kitchens and bathrooms.' },
  { icon: Shirt, name: 'Electric Irons', description: 'Precise, long-lasting irons for effortless daily use.' },
  { icon: WashingMachine, name: 'Washing Machines', description: 'Automatic & semi-automatic machines built to last.' },
  { icon: Microwave, name: 'Built-in Ovens', description: 'Premium built-in ovens for modern modular kitchens.' },
  { icon: CookingPot, name: 'Built-in Hobs', description: 'Sleek built-in hobs with precision flame control.' },
  { icon: Utensils, name: 'Gas Hobs', description: 'Robust gas hobs designed for homes and commercial kitchens.' },
  { icon: Soup, name: 'Cooktops', description: 'Versatile cooktops engineered for everyday, heavy-duty cooking.' },
];

const ProductsSection = () => {
  return (
    <section id="products" className="relative overflow-hidden py-24 md:py-32">
      <div className="mesh-bg pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[130px] animate-glow-pulse" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-secondary/10 blur-[130px] animate-glow-pulse [animation-delay:3s]" />

      <div className="container relative mx-auto px-4">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full border border-primary/25 bg-primary/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            Our Products
          </span>
          <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight text-foreground md:text-[2.75rem]">
            Genuine Appliances for Homes &amp; Projects
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Qadeeri Electronics offers genuine, high-quality home appliances and kitchen solutions —
            trusted by households and commercial projects across Karachi.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.name} delay={Math.min(i, 8) * 70} variant="blur">
              <TiltCard className="h-full">
                <article className="gradient-border relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-7 shadow-soft backdrop-blur-sm transition-shadow duration-500 hover:shadow-elegant">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-3">
                    <product.icon className="h-7 w-7 animate-float" />
                  </div>

                  <h3 className="mb-2 text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                    {product.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="h-px w-10 bg-primary/40 transition-all duration-500 group-hover:w-20 group-hover:bg-primary" />
                    <ArrowUpRight className="h-4 w-4 -translate-x-2 text-primary opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-14 text-center">
          <p className="mb-2 text-muted-foreground">Looking for something specific? We most likely have it.</p>
          <a
            href="#contact"
            className="story-link group inline-flex items-center gap-2 font-semibold text-primary"
          >
            Contact us to inquire
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default ProductsSection;
