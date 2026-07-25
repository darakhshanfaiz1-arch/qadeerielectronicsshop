import { MapPin, Phone, MessageCircle, Mail, Facebook, Instagram, Wrench, Truck, ShieldCheck, Headphones, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoAsset from '@/assets/qadeeri-logo.png.asset.json';

const TikTokIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.87a8.16 8.16 0 0 0 4.77 1.52V6.94a4.85 4.85 0 0 1-1.84-.25z" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const phoneNumber = '+923452733796';
  const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}`;

  const quickLinks = [
    { href: '#about', label: 'About Us' },
    { href: '#products', label: 'Products' },
    { href: '#why-us', label: 'Why Choose Us' },
    { href: '#location', label: 'Location' },
    { href: '#contact', label: 'Contact' },
  ];

  const services = [
    { icon: Truck, label: 'Home Delivery' },
    { icon: Wrench, label: 'Installation Support' },
    { icon: ShieldCheck, label: 'Warranty Assistance' },
    { icon: Headphones, label: 'After-Sale Service' },
  ];

  const socials = [
    { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/qadeerielectronics/' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/qadeerielectronics/' },
    { icon: TikTokIcon, label: 'TikTok', href: 'https://www.tiktok.com/@qadeerielectronicsshop' },
    { icon: MessageCircle, label: 'WhatsApp', href: whatsappLink },
  ];

  return (
    <footer className="relative overflow-hidden bg-foreground text-background">
      {/* Ambient premium glow */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      {/* Top hairline */}
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-secondary/60 to-transparent" />

      <div className="container relative mx-auto px-4 pt-16 pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div className="animate-fade-in">
            <Link to="/" className="group inline-flex items-center gap-3">
              <div className="relative flex h-11 w-11 items-center justify-center bg-[#05558f] transition-transform duration-500 group-hover:rotate-3 group-hover:scale-105">
                <span className="font-serif text-2xl font-bold text-primary-foreground">Q</span>
                <span className="absolute inset-0 border border-secondary/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold tracking-tight">Qadeeri Electronics</h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-background/60">Trusted since day one</p>
              </div>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-background/70">
              A family-run electronics destination in Karachi, curating quality home appliances from the brands you trust — at prices that feel fair.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group relative flex h-10 w-10 items-center justify-center border border-background/15 bg-background/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
                >
                  <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in" style={{ animationDelay: '80ms' }}>
            <h4 className="mb-5 font-serif text-sm uppercase tracking-[0.25em] text-background/90">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-background/70 transition-colors duration-300 hover:text-secondary"
                  >
                    <span className="h-px w-4 bg-background/30 transition-all duration-300 group-hover:w-8 group-hover:bg-secondary" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="animate-fade-in" style={{ animationDelay: '160ms' }}>
            <h4 className="mb-5 font-serif text-sm uppercase tracking-[0.25em] text-background/90">Our Services</h4>
            <ul className="space-y-3">
              {services.map(({ icon: Icon, label }) => (
                <li key={label} className="group flex items-center gap-3 text-sm text-background/70 transition-colors duration-300 hover:text-background">
                  <span className="flex h-8 w-8 items-center justify-center border border-background/15 bg-background/5 transition-all duration-300 group-hover:border-secondary group-hover:text-secondary">
                    <Icon className="h-4 w-4" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-fade-in" style={{ animationDelay: '240ms' }}>
            <h4 className="mb-5 font-serif text-sm uppercase tracking-[0.25em] text-background/90">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span>Main Malir Tanki Road,<br />Karachi, Pakistan</span>
              </li>
              <li>
                <a href={`tel:${phoneNumber}`} className="group flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-secondary">
                  <Phone className="h-4 w-4 text-secondary transition-transform duration-300 group-hover:rotate-12" />
                  <span>0345-2733796</span>
                </a>
              </li>
              <li>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-secondary">
                  <MessageCircle className="h-4 w-4 text-secondary transition-transform duration-300 group-hover:scale-110" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a href="mailto:info@qadeerielectronics.com" className="group flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-secondary">
                  <Mail className="h-4 w-4 text-secondary" />
                  <span>info@qadeerielectronics.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-background/20 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-background/60 md:flex-row">
          <p className="tracking-wide">
            © {currentYear} <span className="font-serif text-background/80">Qadeeri Electronics</span>. Crafted with care in Karachi.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="story-link transition-colors hover:text-secondary">Privacy Policy</Link>
            <span className="h-3 w-px bg-background/20" />
            <Link to="/terms" className="story-link transition-colors hover:text-secondary">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
