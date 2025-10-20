import { ArrowUpRight } from 'lucide-react';

interface MenuHighlights2Props {
  items: Array<{
    image: string;
    name: string;
    description: string;
  }>;
}

export function MenuHighlights2({ items }: MenuHighlights2Props) {
  return (
    <section id="menu" className="py-20 relative overflow-hidden" style={{ backgroundColor: 'var(--jet-black)' }}>
      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'var(--bakery-yellow)' }}></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'var(--bakery-yellow)' }}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 mb-4 border-2" style={{ borderColor: 'var(--bakery-yellow)' }}>
            <span className="uppercase tracking-widest text-sm" style={{ color: 'var(--bakery-yellow)', fontWeight: 700 }}>Menu</span>
          </div>
          <h2 className="font-['Poppins'] text-white text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            Our Bestsellers
          </h2>
          <p className="text-white/60 text-lg">Handpicked favorites that keep our customers coming back ❤️</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {items.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white overflow-hidden transition-all duration-500 hover:shadow-2xl"
            >
              <div className="grid md:grid-cols-2">
                {/* Image */}
                <div className="relative h-64 md:h-auto overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <div className="w-12 h-1 mb-4 transition-all duration-300 group-hover:w-20" style={{ backgroundColor: 'var(--bakery-yellow)' }}></div>
                    <h3 className="font-['Poppins'] text-black text-2xl mb-3" style={{ fontWeight: 700 }}>
                      {item.name}
                    </h3>
                    <p className="text-black/60">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-black/40 group-hover:text-black transition-colors">
                    <span className="text-sm uppercase tracking-wider" style={{ fontWeight: 600 }}>Learn More</span>
                    <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </div>

              {/* Hover corner accent */}
              <div 
                className="absolute top-0 left-0 w-0 h-0 transition-all duration-300 group-hover:w-20 group-hover:h-20"
                style={{ 
                  borderTop: '40px solid var(--bakery-yellow)',
                  borderRight: '40px solid transparent'
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://wa.me/27716868381"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-5 transition-all hover:scale-105"
            style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)' }}
          >
            <span className="uppercase tracking-wider" style={{ fontWeight: 700 }}>Order Full Menu via WhatsApp</span>
          </a>
          <p className="text-white/40 mt-4 text-sm">Delivery available around Braamfontein</p>
        </div>
      </div>
    </section>
  );
}
