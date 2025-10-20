import { MapPin, MessageCircle, Clock, Send } from 'lucide-react';

export function Contact2() {
  return (
    <section id="contact" className="relative py-20 bg-white overflow-hidden">
      {/* Diagonal top accent */}
      <div 
        className="absolute top-0 left-0 right-0 h-40 transform origin-top-left -skew-y-3"
        style={{ backgroundColor: 'var(--bakery-yellow)' }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-8">
              <div className="inline-block px-6 py-2 mb-4" style={{ backgroundColor: 'var(--jet-black)', color: 'var(--bakery-yellow)' }}>
                <span className="uppercase tracking-widest text-sm" style={{ fontWeight: 700 }}>Get In Touch</span>
              </div>
              <h2 className="font-['Poppins'] text-black text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
                Let's Connect!
              </h2>
              <p className="text-black/60 text-lg">
                Have questions? Want to place an order? We're just a message away.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-6">
              {/* Location */}
              <div className="flex gap-4 p-6 bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
                    <MapPin className="text-black" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-black mb-2" style={{ fontWeight: 600 }}>Visit Us</h3>
                  <p className="text-black/60">
                    No.2 Henri Street<br />
                    Braamfontein, Johannesburg
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-4 p-6 bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
                    <MessageCircle className="text-black" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-black mb-2" style={{ fontWeight: 600 }}>WhatsApp</h3>
                  <a
                    href="https://wa.me/27716868381"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black/60 hover:text-black transition-colors underline"
                  >
                    +27 71 686 8381
                  </a>
                </div>
              </div>

              {/* Delivery */}
              <div className="flex gap-4 p-6 bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
                    <Clock className="text-black" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-black mb-2" style={{ fontWeight: 600 }}>Delivery Area</h3>
                  <p className="text-black/60">
                    Available around Braamfontein
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right CTA */}
          <div className="relative">
            <div className="p-12 text-center" style={{ backgroundColor: 'var(--jet-black)' }}>
              <div className="mb-8">
                <div className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
                  <Send className="text-black" size={40} />
                </div>
                <h3 className="font-['Poppins'] text-white text-3xl mb-4" style={{ fontWeight: 700 }}>
                  Ready to Order?
                </h3>
                <p className="text-white/60 mb-8">
                  Send us a message on WhatsApp and we'll get back to you right away!
                </p>
              </div>

              <a
                href="https://wa.me/27716868381"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-5 transition-all hover:scale-105"
                style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)' }}
              >
                <MessageCircle size={24} />
                <span className="uppercase tracking-wider" style={{ fontWeight: 700 }}>
                  Chat With Us
                </span>
              </a>

              <p className="text-white/40 mt-6 text-sm">Click to open WhatsApp</p>
            </div>

            {/* Decorative element */}
            <div 
              className="absolute -bottom-6 -right-6 w-full h-full border-4 -z-10"
              style={{ borderColor: 'var(--bakery-yellow)' }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
