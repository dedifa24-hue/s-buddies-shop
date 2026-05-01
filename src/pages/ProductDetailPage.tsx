import { useParams, Link } from 'react-router-dom';
import CustomPreview from '../components/CustomPreview';
import { useCart } from '../context/CartContext';
import { ChevronRight, Star, Share2, Heart } from 'lucide-react';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      productId: id || 'default_product',
      name: `Signature Custom Item ${id || ''}`,
      price: 24000,
      quantity: 1,
      options: 'Default Option'
    });
  };

  return (
    <div className="py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-sb-main transition-colors">Home</Link>
        <ChevronRight size={16} />
        <span className="uppercase tracking-widest text-xs font-bold">Shop</span>
        <ChevronRight size={16} />
        <span className="text-gray-900 font-medium">Signature Custom Item {id}</span>
      </nav>

      {/* Main Product Info (Simplified for layout) */}
      <div className="flex flex-col lg:flex-row gap-12 mb-16">
        {/* Product Images Placeholder */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          <div className="aspect-square bg-gray-100 rounded-3xl flex items-center justify-center p-12">
            <div className="w-full h-full bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center">
              <span className="text-gray-400 font-medium">Main Product Image</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={`aspect-square bg-gray-100 rounded-xl cursor-pointer ${i === 1 ? 'border-2 border-sb-main' : 'border border-transparent'}`}></div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="w-full lg:w-1/2 flex flex-col pt-4">
          <div className="mb-2">
            <span className="sb-badge mb-4">Best Seller</span>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Signature Custom Item</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-yellow-400">
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
              </div>
              <span className="text-sm text-gray-500 underline cursor-pointer">128 Reviews</span>
            </div>
            <p className="text-2xl font-bold text-sb-main mb-8">₩ 24,000</p>
            <p className="text-gray-600 leading-relaxed mb-8">
              최상급 소재로 제작된 프리미엄 커스텀 굿즈입니다. 당신만의 특별한 문구와 색상을 조합하여 일상을 더욱 감각적으로 만들어보세요. S-Buddies의 시그니처 디자인이 적용되었습니다.
            </p>
          </div>

          <div className="mt-auto flex gap-4 pt-8 border-t border-gray-100">
            <button className="w-14 h-14 flex items-center justify-center rounded-2xl border border-gray-200 text-gray-500 hover:text-red-500 hover:border-red-500 transition-colors active:scale-95">
              <Heart size={24} />
            </button>
            <button className="w-14 h-14 flex items-center justify-center rounded-2xl border border-gray-200 text-gray-500 hover:text-sb-main hover:border-sb-main transition-colors active:scale-95">
              <Share2 size={24} />
            </button>
            <button 
              onClick={handleAddToCart}
              className="flex-1 sb-button bg-gray-900 text-white hover:bg-gray-800"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Custom Preview Section */}
      <div className="mb-16">
        <CustomPreview />
      </div>

    </div>
  );
}
