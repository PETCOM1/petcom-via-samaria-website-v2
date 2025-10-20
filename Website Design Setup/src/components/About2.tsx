import { Heart, Coffee, Award } from 'lucide-react';

interface About2Props {
  image: string;
}

export function About2({ image }: About2Props) {
  return (
    <section id="about" className="relative py-20 overflow-hidden" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
      {/* Diagonal background */}
      <div className="absolute inset-0 bg-white transform origin-top-left -skew-y-3"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image First */}
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10">
              <img
                src={image}
                alt="Via Samaria team"
                className="w-full h-[500px] object-cover rounded-none shadow-2xl"
              />
            </div>
            
            {/* Decorative frame */}
            <div 
              className="absolute -top-6 -left-6 w-full h-full border-4 rounded-none -z-10"
              style={{ borderColor: 'var(--jet-black)' }}
            ></div>
          </div>

          {/* Text Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <div className="inline-block px-4 py-2 mb-4" style={{ backgroundColor: 'var(--jet-black)', color: 'var(--bakery-yellow)' }}>
                <span className="uppercase tracking-widest text-sm" style={{ fontWeight: 700 }}>Our Story</span>
              </div>
              <h2 className="font-['Poppins'] text-black text-4xl md:text-5xl mb-6" style={{ fontWeight: 700 }}>
                More Than Just Food
              </h2>
            </div>

            <div className="space-y-4 text-black/80">
              <p className="text-lg">
                We don't just serve meals — we serve <span className="italic px-2 py-1" style={{ backgroundColor: 'var(--jet-black)', color: 'var(--bakery-yellow)', fontWeight: 600 }}>edible hugs</span>.
              </p>
              
              <p>
                Founded with a vision to bring warmth, flavor, and joy to every table, Via Samaria Eatery & Bakery is more than a place to eat—it's a home away from home.
              </p>

              <p>
                From our freshly baked breads and pastries each morning to our hearty, soul-warming meals, everything we make is crafted with love, care, and the finest ingredients.
              </p>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: 'var(--jet-black)' }}>
                  <Heart className="text-white" fill="white" size={28} />
                </div>
                <div className="text-black text-sm" style={{ fontWeight: 600 }}>Made with Love</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: 'var(--jet-black)' }}>
                  <Coffee className="text-white" size={28} />
                </div>
                <div className="text-black text-sm" style={{ fontWeight: 600 }}>Fresh Daily</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: 'var(--jet-black)' }}>
                  <Award className="text-white" size={28} />
                </div>
                <div className="text-black text-sm" style={{ fontWeight: 600 }}>Top Quality</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom diagonal */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white transform origin-bottom-left skew-y-3"></div>
    </section>
  );
}
