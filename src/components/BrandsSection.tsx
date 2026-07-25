import Reveal from './Reveal';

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
    <section id="brands" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-primary font-semibold mb-3">Brands We Deal In</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted Names, Genuine Products
          </h2>
          <p className="text-muted-foreground text-lg">
            We proudly stock leading local and imported brands — every product genuine,
            hand-picked for quality and long-lasting performance.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {brands.map((brand, i) => (
            <Reveal
              key={brand}
              delay={i * 60}
              className="group relative flex items-center justify-center h-24 bg-card border border-border overflow-hidden hover:border-primary transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-accent/0 to-secondary/0 group-hover:from-primary/5 group-hover:via-accent/5 group-hover:to-secondary/10 transition-all duration-500" />
              <span className="relative font-serif text-xl md:text-2xl font-semibold text-muted-foreground grayscale group-hover:grayscale-0 group-hover:text-primary transition-all duration-500 tracking-wide">
                {brand}
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-10 text-center">
          <p className="inline-block px-6 py-3 bg-muted/50 border border-border text-sm text-muted-foreground">
            …and other leading <span className="text-foreground font-medium">local & imported brands</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default BrandsSection;
