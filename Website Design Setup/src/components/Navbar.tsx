import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
              <span className="text-black">🥖</span>
            </div>
            <span className="font-['Poppins'] text-black hidden sm:block">Via Samaria</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-black hover:opacity-70 transition-opacity"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-black hover:opacity-70 transition-opacity"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="text-black hover:opacity-70 transition-opacity"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-black hover:opacity-70 transition-opacity"
            >
              Contact
            </button>
            <a
              href="https://wa.me/27716868381"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-full transition-transform hover:scale-105"
              style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)' }}
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-4 py-2 text-black hover:bg-gray-100 rounded-lg"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left px-4 py-2 text-black hover:bg-gray-100 rounded-lg"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="block w-full text-left px-4 py-2 text-black hover:bg-gray-100 rounded-lg"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-2 text-black hover:bg-gray-100 rounded-lg"
            >
              Contact
            </button>
            <a
              href="https://wa.me/27716868381"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-6 py-2 rounded-full"
              style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)' }}
            >
              Order Now
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
