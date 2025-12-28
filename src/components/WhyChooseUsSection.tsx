import { 
  BadgePercent, 
  Headphones, 
  Award, 
  Truck, 
  Shield, 
  Clock 
} from 'lucide-react';

const WhyChooseUsSection = () => {
  const reasons = [
    {
      icon: BadgePercent,
      title: 'Affordable Prices',
      description:
        'We offer competitive prices on all our products. Quality home appliances that fit your budget.',
    },
    {
      icon: Award,
      title: 'Good Quality Products',
      description:
        'We only stock genuine products from reputable brands. No compromise on quality.',
    },
    {
      icon: Headphones,
      title: 'Friendly Support',
      description:
        'Our staff provides personalized guidance to help you choose the right appliance for your needs.',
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
        'We don\'t disappear after the sale. Need help? We\'re here for you.',
    },
    {
      icon: Clock,
      title: 'Multiple Brands',
      description:
        'Choose from a variety of trusted brands. Find the perfect match for your home.',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-primary font-semibold mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Qadeeri Electronics Difference
          </h2>
          <p className="text-muted-foreground text-lg">
            We're not just another electronics store. Here's what makes us special.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="relative p-6 bg-muted/30 border border-border group hover:bg-primary hover:border-primary transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary group-hover:bg-primary-foreground flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                  <reason.icon className="w-6 h-6 text-primary-foreground group-hover:text-primary transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary-foreground text-lg mb-2 transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-primary-foreground/80 transition-colors duration-300">
                    {reason.description}
                  </p>
                </div>
              </div>
              <div className="absolute top-4 right-4 text-6xl font-bold text-muted/50 group-hover:text-primary-foreground/10 transition-colors duration-300">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
