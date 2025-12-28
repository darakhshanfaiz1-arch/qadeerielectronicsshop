import { MapPin, Phone, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const phoneNumber = '+923001234567';
  const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}`;

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-secondary flex items-center justify-center">
                <span className="text-secondary-foreground font-bold text-xl">Q</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Qadeeri Electronics</h3>
                <p className="text-xs text-background/70">Your Trusted Electronics Store</p>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Quality home appliances at affordable prices. Serving Karachi with trust and dedication.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Products
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#location" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Location
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-secondary" />
                <span className="text-background/70">Main Malir Tanki Road, Karachi</span>
              </li>
              <li>
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-secondary transition-colors"
                >
                  <Phone className="w-4 h-4 text-secondary" />
                  <span>0300-1234567</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-secondary transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-secondary" />
                  <span>WhatsApp Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-6 text-center">
          <p className="text-background/50 text-sm">
            © {currentYear} Qadeeri Electronics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
