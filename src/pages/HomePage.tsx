import { Link } from 'react-router-dom';
import DropTimer from '../components/DropTimer';
import FeedGallery from '../components/FeedGallery';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const dropDate = new Date();
  dropDate.setDate(dropDate.getDate() + 3);

  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative rounded-[2rem] overflow-hidden bg-sb-secondary min-h-[500px] flex items-center mt-4">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-sb-main rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 p-8 md:p-16 max-w-2xl">
          <span className="sb-badge bg-white/10 text-white border border-white/20 mb-6">Limited Edition</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Design Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-200">
              Unique Vibe.
            </span>
          </h1>
          <p className="text-gray-300 text-lg mb-10 max-w-md">
            S-Buddies와 함께 일상 속 작은 디테일을 완성하세요. 나만의 문구가 새겨진 프리미엄 커스텀 굿즈.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/product/1" className="sb-button bg-white text-sb-secondary hover:bg-gray-100 flex items-center gap-2">
              Shop Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Drops */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <span className="sb-category mb-2 block">Exclusive Drops</span>
            <h2 className="text-3xl font-bold tracking-widest text-sb-secondary uppercase">Limited Items</h2>
          </div>
          <DropTimer targetDate={dropDate} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map((item) => (
            <Link to={`/product/${item}`} key={item} className="group block">
              <div className="sb-card overflow-hidden">
                <div className="aspect-[4/3] bg-gray-100 relative p-6 flex flex-col items-center justify-center group-hover:bg-gray-200 transition-colors">
                  {item === 1 ? (
                     <div className="w-32 h-32 bg-sb-main rounded-xl shadow-lg border-b-8 border-sb-main-light transform group-hover:scale-105 transition-transform duration-500"></div>
                  ) : (
                    <div className="w-24 h-32 bg-sb-secondary rounded-full shadow-lg border-2 border-white transform group-hover:scale-105 transition-transform duration-500"></div>
                  )}
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-sb-main shadow-sm uppercase tracking-widest">
                      D-3
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1 block">Keycap / Custom</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Signature Artisan Keycap {item}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-sb-main">₩ 24,000</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Feed Gallery */}
      <FeedGallery />
    </div>
  );
}
