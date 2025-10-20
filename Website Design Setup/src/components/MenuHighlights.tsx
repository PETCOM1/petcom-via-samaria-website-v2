interface MenuHighlightsProps {
  items: Array<{
    image: string;
    name: string;
    description: string;
  }>;
}

export function MenuHighlights({ items }: MenuHighlightsProps) {
  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-['Poppins'] text-black mb-2 text-3xl md:text-4xl" style={{ fontWeight: 600 }}>
            Menu Highlights
          </h2>
          <div
            className="h-1 w-20 rounded-full mx-auto mb-4"
            style={{ backgroundColor: 'var(--bakery-yellow)' }}
          ></div>
          <p className="text-gray-600">Our Most Loved Dishes ❤️</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
                  <span className="text-2xl">❤️</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-['Poppins'] text-black mb-2 text-xl" style={{ fontWeight: 600 }}>
                  {item.name}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://wa.me/27716868381"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 rounded-full transition-all hover:scale-105 hover:shadow-xl"
            style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)' }}
          >
            View Full Menu & Order
          </a>
        </div>
      </div>
    </section>
  );
}
