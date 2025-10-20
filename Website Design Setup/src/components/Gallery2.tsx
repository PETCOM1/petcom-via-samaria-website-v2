interface Gallery2Props {
  images: Array<{ src: string; caption: string }>;
}

export function Gallery2({ images }: Gallery2Props) {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 mb-4" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
            <span className="uppercase tracking-widest text-sm text-black" style={{ fontWeight: 700 }}>Gallery</span>
          </div>
          <h2 className="font-['Poppins'] text-black text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            Fresh From Our Oven
          </h2>
          <p className="text-black/60 text-lg">Every creation made with passion & precision</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden"
            >
              {/* Image */}
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-3"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="h-1 w-12 mb-3" style={{ backgroundColor: 'var(--bakery-yellow)' }}></div>
                  <h3 className="text-white font-['Poppins'] text-xl" style={{ fontWeight: 600 }}>
                    {image.caption}
                  </h3>
                </div>
              </div>

              {/* Corner accent */}
              <div 
                className="absolute top-0 right-0 w-16 h-16 transform translate-x-12 -translate-y-12 rotate-45 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
                style={{ backgroundColor: 'var(--bakery-yellow)' }}
              ></div>
            </div>
          ))}
        </div>

        {/* Bottom decorative line */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-black/20"></div>
          <div className="w-3 h-3 rotate-45" style={{ backgroundColor: 'var(--bakery-yellow)' }}></div>
          <div className="h-px w-20 bg-black/20"></div>
        </div>
      </div>
    </section>
  );
}
