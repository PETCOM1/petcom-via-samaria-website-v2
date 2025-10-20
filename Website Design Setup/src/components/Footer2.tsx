export function Footer2() {
  return (
    <footer className="py-16 text-white" style={{ backgroundColor: 'var(--jet-black)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center transform rotate-12" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
                <span className="text-2xl transform -rotate-12">🥖</span>
              </div>
              <div>
                <div className="font-['Poppins']" style={{ fontWeight: 700, color: 'var(--bakery-yellow)' }}>
                  VIA SAMARIA
                </div>
                <div className="text-white/60 text-sm">Eatery & Bakery</div>
              </div>
            </div>
            <p className="text-white/60 text-sm italic">
              Where flavor meets heart — every meal a celebration, every bite a memory.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4 uppercase tracking-wider text-sm" style={{ fontWeight: 700 }}>Quick Links</h3>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">Menu</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4 uppercase tracking-wider text-sm" style={{ fontWeight: 700 }}>Contact</h3>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>📍 No.2 Henri Street<br />Braamfontein, Johannesburg</li>
              <li>
                <a 
                  href="https://wa.me/27716868381"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  📱 +27 71 686 8381
                </a>
              </li>
              <li className="flex gap-3 pt-2">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: 'var(--bakery-yellow)' }}
                  aria-label="Instagram"
                >
                  <span className="text-black">📷</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: 'var(--bakery-yellow)' }}
                  aria-label="Facebook"
                >
                  <span className="text-black">👍</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <div>
            © 2025 Via Samaria Eatery & Bakery. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Website by</span>
            <span style={{ color: 'var(--bakery-yellow)', fontWeight: 600 }}>Petcom Digital and Software Distribution</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
