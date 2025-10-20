import { Navbar2 } from './components/Navbar2';
import { Hero2 } from './components/Hero2';
import { About2 } from './components/About2';
import { Gallery2 } from './components/Gallery2';
import { MenuHighlights2 } from './components/MenuHighlights2';
import { Contact2 } from './components/Contact2';
import { Footer2 } from './components/Footer2';

// Import product images
import sconesImage from 'figma:asset/f04b6aa45258864c776b868ff9a68a6a1cda707d.png';
import rusksImage from 'figma:asset/ce599defd537881500a3f6e7cc0f030a069107c4.png';
import scones2Image from 'figma:asset/b649f315e390523d93d2e5515096eaf2b3a58cea.png';

export default function App() {
  const galleryImages = [
    {
      src: sconesImage,
      caption: 'Freshly Baked Scones'
    },
    {
      src: rusksImage,
      caption: 'Homemade Rusks'
    },
    {
      src: scones2Image,
      caption: 'Oven-Fresh Delights'
    }
  ];

  const menuItems = [
    {
      image: sconesImage,
      name: 'Golden Scones',
      description: 'Buttery, fluffy scones baked fresh every morning. Perfect with butter and jam.'
    },
    {
      image: rusksImage,
      name: 'Traditional Rusks',
      description: 'Crispy, wholesome rusks made with love. Perfect for dunking in your coffee or tea.'
    },
    {
      image: scones2Image,
      name: 'Breakfast Specials',
      description: 'Start your day right with our hearty breakfast options and fresh pastries.'
    },
    {
      image: 'https://images.unsplash.com/photo-1745667142184-92683499211a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBpbnRlcmlvciUyMHdhcm18ZW58MXx8fHwxNzYwNzg0NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      name: 'Fresh Breads',
      description: 'Artisan breads baked daily. From sourdough to whole wheat, we have it all.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar2 />
      <Hero2 backgroundImage="https://images.unsplash.com/photo-1567386389188-0a185cb71381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcmVzdGF1cmFudCUyMGludGVyaW9yfGVufDF8fHx8MTc2MDgxMDQ4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
      <About2 image="https://images.unsplash.com/photo-1578366941741-9e517759c620?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBzdGFmZiUyMGNvb2tpbmd8ZW58MXx8fHwxNzYwODEwNDg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
      <Gallery2 images={galleryImages} />
      <MenuHighlights2 items={menuItems} />
      <Contact2 />
      <Footer2 />
    </div>
  );
}
