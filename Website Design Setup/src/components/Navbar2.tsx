import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export function Navbar2() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
      style={{ 
        backgroundColor: isScrolled ? 'var(--jet-black)' : 'transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center space-x-3"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center transform rotate-12" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
                <span className="text-2xl transform -rotate-12">🥖</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="font-['Poppins'] text-white" style={{ fontWeight: 700 }}>
                VIA SAMARIA
              </div>
              <div className="text-xs" style={{ color: 'var(--bakery-yellow)' }}>
                Eatery & Bakery
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-white hover:opacity-70 transition-opacity uppercase tracking-wider text-sm"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-white hover:opacity-70 transition-opacity uppercase tracking-wider text-sm"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="text-white hover:opacity-70 transition-opacity uppercase tracking-wider text-sm"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-white hover:opacity-70 transition-opacity uppercase tracking-wider text-sm"
            >
              Contact
            </button>
            <a
              href="https://wa.me/27716868381"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-none skew-x-[-12deg] transition-all hover:skew-x-0"
              style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)' }}
            >
              <Phone size={16} className="skew-x-[12deg]" />
              <span className="skew-x-[12deg] uppercase tracking-wider text-sm" style={{ fontWeight: 600 }}>Order</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 bg-black/95 backdrop-blur-sm rounded-lg">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-4 py-2 text-white hover:bg-white/10 rounded-lg uppercase tracking-wider text-sm"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left px-4 py-2 text-white hover:bg-white/10 rounded-lg uppercase tracking-wider text-sm"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="block w-full text-left px-4 py-2 text-white hover:bg-white/10 rounded-lg uppercase tracking-wider text-sm"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-2 text-white hover:bg-white/10 rounded-lg uppercase tracking-wider text-sm"
            >
              Contact
            </button>
            <a
              href="https://wa.me/27716868381"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-6 py-3 uppercase tracking-wider text-sm"
              style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)', fontWeight: 600 }}
            >
              <Phone size={16} />
              Order
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
