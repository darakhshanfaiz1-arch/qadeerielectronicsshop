import { 
  Tv, 
  Fan, 
  Flame, 
  Waves, 
  Wind, 
  ThermometerSun, 
  Refrigerator,
  ChefHat,
  Zap,
  MoreHorizontal
} from 'lucide-react';

const ProductsSection = () => {
  const products = [
    {
      icon: Tv,
      name: 'LED TVs',
      description: 'Smart & HD TVs from top brands',
      color: 'bg-primary',
    },
    {
      icon: Waves,
      name: 'Washing Machines',
      description: 'Automatic & semi-automatic',
      color: 'bg-secondary',
    },
    {
      icon: Flame,
      name: 'Stoves & Ranges',
      description: 'Gas & electric cooking stoves',
      color: 'bg-accent',
    },
    {
      icon: Fan,
      name: 'Ceiling Fans',
      description: 'Stylish & energy efficient',
      color: 'bg-primary',
    },
    {
      icon: Wind,
      name: 'AC/DC Fans',
      description: 'All types of standing fans',
      color: 'bg-secondary',
    },
    {
      icon: ChefHat,
      name: 'Kitchen Chimneys',
      description: 'Keep your kitchen smoke-free',
      color: 'bg-accent',
    },
    {
      icon: ThermometerSun,
      name: 'Geysers',
      description: 'Instant & storage water heaters',
      color: 'bg-primary',
    },
    {
      icon: Zap,
      name: 'Room Heaters',
      description: 'Stay warm in winter',
      color: 'bg-secondary',
    },
    {
      icon: Refrigerator,
      name: 'Refrigerators',
      description: 'Single & double door fridges',
      color: 'bg-accent',
    },
    {
      icon: MoreHorizontal,
      name: 'And More...',
      description: 'Many more home appliances',
      color: 'bg-muted',
    },
  ];

  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-primary font-semibold mb-3">
            Our Products
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything Your Home Needs
          </h2>
          <p className="text-muted-foreground text-lg">
            We stock a wide range of home appliances from trusted brands. 
            Visit our store to explore our complete collection.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <div
              key={product.name}
              className="group bg-card p-6 border border-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`w-14 h-14 ${product.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <product.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
              <p className="text-sm text-muted-foreground">{product.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Looking for something specific? We might have it!
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            Contact us to inquire
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
