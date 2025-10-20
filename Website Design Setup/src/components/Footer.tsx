import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 text-white border-t border-white/10" style={{ backgroundColor: 'var(--jet-black)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--bakery-yellow)' }}>
              <span className="text-2xl">🥖</span>
            </div>
            <span className="font-['Poppins'] text-xl" style={{ fontWeight: 600, color: 'var(--bakery-yellow)' }}>
              Via Samaria
            </span>
          </div>

          {/* Social Links Placeholder */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
              aria-label="Instagram"
            >
              📷
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
              aria-label="Facebook"
            >
              👍
            </a>
          </div>

          {/* Tagline */}
          <p className="text-white/60 text-center italic">
            Where flavor meets heart — every meal a celebration, every bite a memory.
          </p>

          {/* Divider */}
          <div className="w-full max-w-md h-px bg-white/10"></div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-white/60">
            <span>© 2025 Via Samaria Eatery & Bakery</span>
          </div>

          {/* Developer Credit */}
          <div className="flex items-center gap-2 text-white/40">
            <span>Made with</span>
            <Heart size={16} className="fill-red-500 text-red-500" />
            <span>by</span>
            <span style={{ color: 'var(--bakery-yellow)' }}>GeekDevStudio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
