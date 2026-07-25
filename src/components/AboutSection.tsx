import { Shield, Heart, ThumbsUp, Users } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

const AboutSection = () => {
  const values = [
    {
      icon: Shield,
      title: 'Trusted Service',
      description: 'Years of reliable service in Malir, Karachi',
    },
    {
      icon: ThumbsUp,
      title: 'Quality Products',
      description: 'Only genuine products from top brands',
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your satisfaction is our priority',
    },
    {
      icon: Users,
      title: 'Expert Guidance',
      description: 'Friendly staff to help you choose right',
    },
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-primary font-semibold mb-3">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Your Neighborhood Electronics Store
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Qadeeri Electronics is a trusted local store located on Main Malir Tanki Road, 
              Karachi. We take pride in providing our community with reliable home appliances 
              at prices that don't break the bank.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              From cooling solutions like fans and ACs to kitchen essentials like stoves and 
              chimneys, we stock a wide variety of products from multiple well-known brands. 
              Our friendly staff is always ready to guide you in making the right choice for 
              your home.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex items-start gap-3 p-4 bg-muted/50 border border-border"
                >
                  <value.icon className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-primary p-8 md:p-12">
              <div className="text-primary-foreground">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Serving Karachi for Years
                </h3>
                <p className="text-primary-foreground/90 mb-6">
                  We've built lasting relationships with families across Malir and beyond. 
                  When you shop with us, you become part of our extended family.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-4xl font-bold"><AnimatedCounter end={500} suffix="+" /></p>
                    <p className="text-sm text-primary-foreground/80">Happy Customers</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold"><AnimatedCounter end={50} suffix="+" /></p>
                    <p className="text-sm text-primary-foreground/80">Product Varieties</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold"><AnimatedCounter end={10} suffix="+" /></p>
                    <p className="text-sm text-primary-foreground/80">Trusted Brands</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold">24/7</p>
                    <p className="text-sm text-primary-foreground/80">Customer Support</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-secondary -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
