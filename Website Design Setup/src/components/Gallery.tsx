import { useState } from 'react';

interface GalleryProps {
  images: Array<{ src: string; caption: string }>;
}

export function Gallery({ images }: GalleryProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20" style={{ backgroundColor: 'var(--warm-gray)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-['Poppins'] text-black mb-2 text-3xl md:text-4xl" style={{ fontWeight: 600 }}>
            Gallery
          </h2>
          <div
            className="h-1 w-20 rounded-full mx-auto mb-4"
            style={{ backgroundColor: 'var(--bakery-yellow)' }}
          ></div>
          <p className="text-gray-600">A glimpse into our world of flavors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="text-center px-4">
                  <p className="text-white text-xl font-['Poppins']" style={{ fontWeight: 600 }}>
                    {image.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
