import { ArrowRight, Star } from 'lucide-react';

interface Hero2Props {
  backgroundImage: string;
}

export function Hero2({ backgroundImage }: Hero2Props) {
  const scrollToMenu = () => {
    const element = document.getElementById('menu');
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
    <section id="hero" className="relative min-h-screen flex items-center" style={{ backgroundColor: 'var(--jet-black)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2" style={{ borderColor: 'var(--bakery-yellow)' }}>
              <Star size={16} fill="var(--bakery-yellow)" color="var(--bakery-yellow)" />
              <span className="uppercase tracking-wider text-sm" style={{ color: 'var(--bakery-yellow)' }}>Fresh Daily</span>
            </div>

            <h1 className="font-['Poppins']" style={{ fontWeight: 700 }}>
              <div className="text-5xl md:text-7xl mb-4">
                TASTE THE
              </div>
              <div className="text-6xl md:text-8xl" style={{ color: 'var(--bakery-yellow)' }}>
                JOY
              </div>
            </h1>

            <div className="space-y-4">
              <p className="text-xl text-white/80 max-w-md">
                Where every meal is a celebration and every bite creates a memory worth savoring.
              </p>
              <p className="text-white/60">
                📍 No.2 Henri Street, Braamfontein
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToMenu}
                className="group flex items-center gap-3 px-8 py-4 transition-all hover:gap-5"
                style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)' }}
              >
                <span className="uppercase tracking-wider" style={{ fontWeight: 700 }}>View Menu</span>
                <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
              </button>

              <a
                href="https://wa.me/27716868381"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 border-2 transition-all hover:bg-white hover:text-black"
                style={{ borderColor: 'var(--bakery-yellow)', color: 'var(--bakery-yellow)' }}
              >
                <span className="uppercase tracking-wider" style={{ fontWeight: 700 }}>Order Now</span>
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: 'var(--bakery-yellow)' }}></div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: 'var(--bakery-yellow)' }}></div>
            
            {/* Main Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-transparent rounded-3xl"></div>
              <img
                src={backgroundImage}
                alt="Via Samaria Bakery"
                className="w-full h-[600px] object-cover rounded-3xl shadow-2xl"
              />
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 p-6 rounded-2xl shadow-2xl backdrop-blur-md" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
                <div className="text-center">
                  <div className="text-4xl mb-2">❤️</div>
                  <div className="text-black text-sm uppercase tracking-wider" style={{ fontWeight: 700 }}>
                    Edible Hugs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
