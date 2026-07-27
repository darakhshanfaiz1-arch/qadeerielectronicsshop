import {
  BadgePercent,
  Headphones,
  Award,
  Truck,
  Shield,
  Clock,
} from 'lucide-react';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

const WhyChooseUsSection = () => {
  const reasons = [
    {
      icon: BadgePercent,
      title: 'Affordable Prices',
      description:
        'Competitive pricing on every product — genuine home appliances that comfortably fit your budget.',
    },
    {
      icon: Award,
      title: 'Good Quality Products',
      description:
        'We only stock genuine products from reputable brands. No compromise on quality, ever.',
    },
    {
      icon: Headphones,
      title: 'Friendly Support',
      description:
        'Personalised guidance from our staff to help you choose the right appliance for your needs.',
    },
    {
      icon: Shield,
      title: 'Trusted Service',
      description:
        'Years of service in the community. We stand behind every product we sell.',
    },
    {
      icon: Truck,
      title: 'After-Sale Help',
      description:
        "We don't disappear after the sale — delivery, installation support and warranty help included.",
    },
    {
      icon: Clock,
      title: 'Multiple Brands',
      description:
        'Choose from a wide range of trusted local and imported brands under one roof.',
    },
  ];

  return (
    <section id="why-us" className="relative overflow-hidden py-24 md:py-32">
      <div className="mesh-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="container relative mx-auto px-4">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full border border-primary/25 bg-primary/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            Why Choose Us
          </span>
          <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight text-foreground md:text-[2.75rem]">
            The Qadeeri Electronics Difference
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            We're not just another electronics store. Here's what makes shopping with us different.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 80} variant="blur">
              <TiltCard intensity={5} className="h-full">
                <article className="gradient-border relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-8 shadow-soft backdrop-blur-sm transition-shadow duration-500 hover:shadow-elegant">
                  <span className="pointer-events-none absolute right-5 top-4 font-serif text-6xl font-bold text-muted/60 transition-colors duration-500 group-hover:text-primary/10">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="relative flex items-start gap-5">
                    <div className="flex h-13 w-13 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent p-3.5 text-primary-foreground shadow-glow transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
                      <reason.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                        {reason.title}
                      </h3>
                      <p className="leading-relaxed text-muted-foreground">{reason.description}</p>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
