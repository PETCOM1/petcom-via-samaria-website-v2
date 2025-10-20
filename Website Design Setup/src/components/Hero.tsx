import { ChevronDown } from 'lucide-react';

interface HeroProps {
  backgroundImage: string;
}

export function Hero({ backgroundImage }: HeroProps) {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6 inline-block px-6 py-2 rounded-full border-2 border-white/30 backdrop-blur-sm">
          <span className="text-white/90">Welcome to a Taste of Joy!</span>
        </div>
        
        <h1 className="text-white mb-6 text-4xl md:text-6xl lg:text-7xl font-['Poppins']" style={{ fontWeight: 700 }}>
          Via Samaria Eatery & Bakery
        </h1>
        
        <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
          Where flavor meets heart — every meal a celebration, every bite a memory.
        </p>

        <button
          onClick={scrollToAbout}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full transition-all hover:scale-105 hover:shadow-xl"
          style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)' }}
        >
          Explore More
          <ChevronDown size={20} />
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white/70" size={32} />
      </div>
    </section>
  );
}
