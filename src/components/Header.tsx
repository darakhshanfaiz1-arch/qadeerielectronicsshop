import { Phone, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import logoAsset from '@/assets/qadeeri-logo.png.asset.json';
import { useActiveSection } from '@/hooks/use-active-section';

const navLinks = [
  { href: '#about', id: 'about', label: 'About Us' },
  { href: '#store', id: 'store', label: 'Our Store' },
  { href: '#products', id: 'products', label: 'Products' },

  { href: '#brands', id: 'brands', label: 'Brands' },
  { href: '#why-us', id: 'why-us', label: 'Why Choose Us' },
  { href: '#location', id: 'location', label: 'Location' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(navLinks.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-soft' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-16' : 'h-20 md:h-24'}`}>
          <a href="#home" className="group flex items-center gap-2" aria-label="Qadeeri Electronics home">
            <img
              src={logoAsset.url}
              alt="Qadeeri Electronics logo"
              className={`w-auto transition-all duration-500 group-hover:scale-105 ${scrolled ? 'h-10' : 'h-11 md:h-14'}`}
            />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.id ? 'true' : undefined}
                className={`story-link text-sm font-medium transition-colors duration-300 ${
                  active === link.id ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+923452733796"
              className="hidden items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary md:flex"
            >
              <Phone className="h-4 w-4 text-primary" />
              <span>0345-2733796</span>
            </a>
            <Button
              asChild
              className="btn-shine hidden rounded-full px-5 transition-transform duration-300 hover:scale-[1.04] sm:inline-flex"
            >
              <a href="https://maps.app.goo.gl/rY58EvPkq4tTaKz49" target="_blank" rel="noopener noreferrer">
                Visit Shop
              </a>
            </Button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-full p-2 transition-colors hover:bg-muted lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="animate-fade-in border-t border-border/60 py-4 lg:hidden" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-3 transition-colors ${
                  active === link.id ? 'text-primary' : 'text-foreground hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="mt-4 w-full rounded-full">
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Visit Shop</a>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
