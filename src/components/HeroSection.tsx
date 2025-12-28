import { Button } from '@/components/ui/button';
import { Phone, MapPin, ArrowRight } from 'lucide-react';
import heroImage from '@/assets/hero-store.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Qadeeri Electronics Store Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-secondary/90 px-4 py-2 rounded-full mb-6">
            <MapPin className="w-4 h-4 text-secondary-foreground" />
            <span className="text-sm font-medium text-secondary-foreground">
              Main Malir Tanki Road, Karachi
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-tight mb-6">
            Your Trusted Partner for{' '}
            <span className="text-secondary">Home Appliances</span>
          </h1>

          <p className="text-lg md:text-xl text-background/90 mb-8 leading-relaxed">
            Quality electronics and home appliances at affordable prices. 
            From LED TVs to washing machines, fans to kitchen chimneys — 
            we've got everything your home needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" variant="secondary" asChild className="text-base">
              <a href="#contact" className="gap-2">
                Visit Our Shop
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-transparent border-background text-background hover:bg-background hover:text-foreground text-base"
            >
              <a href="tel:+923001234567" className="gap-2">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 text-background/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm">Multiple Brands</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full" />
              <span className="text-sm">Affordable Prices</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm">After-Sale Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
