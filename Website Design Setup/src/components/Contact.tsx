import { MapPin, MessageCircle, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 text-white" style={{ backgroundColor: 'var(--jet-black)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-['Poppins'] mb-2 text-3xl md:text-4xl" style={{ fontWeight: 600, color: 'var(--bakery-yellow)' }}>
            Contact Us
          </h2>
          <div
            className="h-1 w-20 rounded-full mx-auto mb-4"
            style={{ backgroundColor: 'var(--bakery-yellow)' }}
          ></div>
          <p className="text-white/80">We'd love to hear from you!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Location */}
          <div className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
              <MapPin className="text-black" size={32} />
            </div>
            <h3 className="mb-3 text-xl" style={{ color: 'var(--bakery-yellow)' }}>
              Location
            </h3>
            <p className="text-white/80">
              No.2 Henri Street<br />
              Braamfontein<br />
              Johannesburg
            </p>
          </div>

          {/* WhatsApp */}
          <div className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
              <MessageCircle className="text-black" size={32} />
            </div>
            <h3 className="mb-3 text-xl" style={{ color: 'var(--bakery-yellow)' }}>
              WhatsApp
            </h3>
            <a
              href="https://wa.me/27716868381"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-white transition-colors underline"
            >
              +27 71 686 8381
            </a>
            <p className="text-white/60 mt-2">Click to chat</p>
          </div>

          {/* Delivery */}
          <div className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
              <Clock className="text-black" size={32} />
            </div>
            <h3 className="mb-3 text-xl" style={{ color: 'var(--bakery-yellow)' }}>
              Delivery
            </h3>
            <p className="text-white/80">
              Available around<br />
              Braamfontein area
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <a
            href="https://wa.me/27716868381"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full transition-all hover:scale-105 hover:shadow-2xl"
            style={{ backgroundColor: 'var(--bakery-yellow)', color: 'var(--jet-black)' }}
          >
            <MessageCircle size={24} />
            <span className="font-['Poppins']" style={{ fontWeight: 600 }}>
              Order via WhatsApp
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
