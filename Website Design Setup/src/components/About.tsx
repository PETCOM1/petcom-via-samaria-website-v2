interface AboutProps {
  image: string;
}

export function About({ image }: AboutProps) {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <div className="mb-4">
              <h2 className="font-['Poppins'] text-black mb-2 text-3xl md:text-4xl" style={{ fontWeight: 600 }}>
                About Us
              </h2>
              <div
                className="h-1 w-20 rounded-full"
                style={{ backgroundColor: 'var(--bakery-yellow)' }}
              ></div>
            </div>

            <div className="space-y-4 text-gray-700">
              <p>
                We don't just serve meals — we serve <span className="italic" style={{ color: 'var(--bakery-yellow)', fontWeight: 500 }}>edible hugs</span>.
              </p>
              
              <p>
                Founded with a vision to bring warmth, flavor, and joy to every table, Via Samaria Eatery & Bakery is more than a place to eat—it's a home away from home. We believe that food has the power to connect people, spark conversations, and create lasting memories.
              </p>

              <p>
                From our freshly baked breads and pastries each morning to our hearty, soul-warming meals, everything we make is crafted with love, care, and the finest ingredients. Our team is passionate about what we do, and it shows in every dish that leaves our kitchen.
              </p>

              <p>
                Whether you're stopping by for a quick coffee and muffin, enjoying a leisurely brunch with friends, or ordering a meal to savor at home, we're here to make your day a little brighter—one delicious bite at a time.
              </p>

              <p className="italic pt-2" style={{ color: 'var(--bakery-yellow)' }}>
                Come for the food. Stay for the feeling.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl opacity-20 blur-xl" style={{ backgroundColor: 'var(--bakery-yellow)' }}></div>
            <img
              src={image}
              alt="Via Samaria bakery staff"
              className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
