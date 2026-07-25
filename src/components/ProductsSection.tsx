import {
  ChefHat,
  Flame,
  Zap,
  Fan,
  Wind,
  Shirt,
  WashingMachine,
  Cookie,
  Utensils,
  Cooking,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Cookie as CookieIcon } from 'lucide-react';
import Reveal from './Reveal';

// Some icons above may not exist in lucide; use safe fallbacks.
import { Microwave, CookingPot, Iron } from 'lucide-react';

type Product = { icon: LucideIcon; name: string; description: string };

const products: Product[] = [
  { icon: ChefHat, name: 'Kitchen Chimneys', description: 'Powerful, quiet chimneys for a smoke-free, modern kitchen.' },
  { icon: Flame, name: 'Gas Geysers', description: 'Efficient gas water heaters delivering instant hot water.' },
  { icon: Zap, name: 'Electric Geysers', description: 'Durable electric geysers with reliable heating performance.' },
  { icon: Fan, name: 'Ceiling Fans', description: 'Elegant, energy-efficient ceiling fans from trusted brands.' },
  { icon: Wind, name: 'Exhaust Fans', description: 'Strong airflow exhaust fans for kitchens and bathrooms.' },
  { icon: Iron, name: 'Electric Irons', description: 'Precise, long-lasting irons for effortless daily use.' },
  { icon: WashingMachine, name: 'Washing Machines', description: 'Automatic & semi-automatic machines built to last.' },
  { icon: Microwave, name: 'Built-in Ovens', description: 'Premium built-in ovens for modern modular kitchens.' },
  { icon: CookingPot, name: 'Built-in Hobs', description: 'Sleek built-in hobs with precision flame control.' },
  { icon: Utensils, name: 'Gas Hobs', description: 'Robust gas hobs designed for homes and commercial kitchens.' },
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-primary font-semibold mb-3">Our Products</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Genuine Appliances for Homes & Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Qadeeri Electronics offers genuine, high-quality home appliances and kitchen solutions —
            trusted by households and commercial projects across Karachi.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {products.map((product, i) => (
            <Reveal
              key={product.name}
              delay={i * 60}
              className="group relative bg-card p-6 border border-border overflow-hidden hover:border-primary hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5"
            >
              <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center bg-gradient-to-br from-primary to-accent text-primary-foreground transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 animate-float">
                <product.icon className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-foreground text-base mb-1.5 group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
              <div className="mt-4 h-px w-8 bg-primary/40 transition-all duration-500 group-hover:w-full group-hover:bg-primary" />
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-12">
          <p className="text-muted-foreground mb-2">Looking for something specific? We might have it!</p>
          <a href="#contact" className="story-link inline-flex items-center gap-2 text-primary font-semibold">
            Contact us to inquire
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default ProductsSection;
