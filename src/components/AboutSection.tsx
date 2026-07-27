import { Shield, Heart, ThumbsUp, Users } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import Reveal from './Reveal';

const AboutSection = () => {
  const values = [
    { icon: Shield, title: 'Trusted Service', description: 'Years of reliable service in Malir, Karachi' },
    { icon: ThumbsUp, title: 'Quality Products', description: 'Only genuine products from top brands' },
    { icon: Heart, title: 'Customer First', description: 'Your satisfaction is our priority' },
    { icon: Users, title: 'Expert Guidance', description: 'Friendly staff to help you choose right' },
  ];

  const stats = [
    { end: 15, suffix: '+', label: 'Years Experience' },
    { end: 5000, suffix: '+', label: 'Happy Customers' },
    { end: 50, suffix: '+', label: 'Products Available' },
    { end: 10, suffix: '+', label: 'Trusted Brands' },
    { end: 1200, suffix: '+', label: 'Completed Installations' },
    { label: 'Customer Support', staticValue: '24/7' },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-card py-24 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-primary/[0.08] blur-[140px] animate-glow-pulse" />

      <div className="container relative mx-auto px-4">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="left">
            <span className="mb-4 inline-block rounded-full border border-primary/25 bg-primary/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              About Us
            </span>
            <h2 className="mb-6 text-3xl font-bold leading-tight tracking-tight text-foreground md:text-[2.75rem]">
              Your Neighbourhood Electronics Store
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              Qadeeri Electronics is a trusted local store on Main Malir Tanki Road, Karachi. We take
              pride in providing our community with genuine, high-quality home appliances at prices
              that stay fair.
            </p>
            <p className="mb-9 leading-relaxed text-muted-foreground">
              From cooling solutions like ceiling and exhaust fans to kitchen essentials such as
              hobs, ovens and chimneys, we stock a wide variety of products from well-known local and
              imported brands — for homes and commercial projects alike.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((value, i) => (
                <Reveal
                  key={value.title}
                  delay={i * 90}
                  variant="blur"
                  className="glass hover-lift group flex items-start gap-3 rounded-xl p-5"
                >
                  <value.icon className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary transition-transform duration-500 group-hover:scale-110" />
                  <div>
                    <h3 className="font-semibold text-foreground">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal variant="right" className="relative">
            <div className="noise-overlay relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-accent p-8 shadow-elegant md:p-12">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary-foreground/10 blur-3xl animate-glow-pulse" />
              <div className="relative text-primary-foreground">
                <h3 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                  Serving Karachi for Years
                </h3>
                <p className="mb-9 text-primary-foreground/90">
                  We've built lasting relationships with families and contractors across Malir and
                  beyond. When you shop with us, you become part of our extended family.
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-7">
                  {stats.map((s) => (
                    <div key={s.label} className="group">
                      <p className="text-3xl font-bold tracking-tight md:text-4xl">
                        {s.staticValue ?? <AnimatedCounter end={s.end!} suffix={s.suffix} />}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-primary-foreground/75">
                        {s.label}
                      </p>
                      <span className="mt-3 block h-px w-8 bg-primary-foreground/40 transition-all duration-500 group-hover:w-full" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-3xl border border-secondary/60" />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
