import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('Regular');
  const [milk, setMilk] = useState('Whole Milk');
  const [sweetness, setSweetness] = useState('Normal (100%)');

  // Mock product data based on the screenshot
  const product = {
    name: "Signature Caramel Latte",
    price: "$5.50",
    description: "Our signature espresso blend combined with velvety steamed milk and our house-made caramel syrup. Finished with a light dusting of sea salt.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnmHsr6wm73I3Qqohd0VuXkCdgZsNUBCh5J9oTsc_QyPMqa4i6of2gju3dvRF2BDdqFXBn6n19u7Dt7nX86RPtivl9jmVduTq0ZSN-TfVGbGbRKZmelio4aUv6y7VnBdigAQUjYaubyENBwCbcaz2_UdRgv4Ki2yaJBvI1SUTXJ4cby18xsR04DcjLzhppjxY4cuVJiW8QW_y-ff_zpGdn2H323oO5DGzaZ_igp7jnNLXoybeQI5wSC8pbLPGfPYkgfO0zzftZQxCg",
    thumbs: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEiltRtfYFXvBF30kZt3HQgTlCgnFV-pZ-zolPBqQV5WXI-HVpZm-OI9qFiq2MrlbvRsDYiQWJkKuZfup7PeKBitr6b0Q3_1RiEY6tzkRaxWdSPXx5b0x0LHCymKAd4ac2QU4ykkPVJBFiuw_Ipre8Bu_aGIC_c6TLnU47Xme0Vqaducw0KxC9L7sW-gjkTyIDvq5lMKVgQAbDvfjxXrhIyFwO2nh9SsAZlNOwvM11e5f0w54PjA0f6ca6sP8P2DmJr59utfiHC5nn",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCd6ZyKTn88NyHXTRz38ZRxjL60kAXKlVi2ZhjWB_ho_nHgvFIufKSZXyFrSHMzbCdvc55PIMdnGLXUATYHIgrdyZOM1g2EzArjR_nRAisLs5JduSysK5LG3_rHIVf-oEzyXchtam595PMFf_pBdt1fyaSrgaJ0jmNSE89Kp2oiuxbqgONlfyuZW_3voXYh3KeIIjOfpqLAQFvtg-KJXfM9Ky2OfmGwm5leAnhMU_lqbcdYIqCca-iQ-I-32ncgbRZfVIHBXKpD7Jdw"
    ]
  };

  const handleAddToCart = () => {
    // In a real app, this would add to context/state
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/menu" className="inline-flex items-center text-gray-500 hover:text-[#b84b14] mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="aspect-square rounded-xl overflow-hidden border-2 border-[#b84b14] cursor-pointer">
              <img src={product.image} alt="Thumbnail" className="w-full h-full object-cover" />
            </div>
            {product.thumbs.map((thumb, idx) => (
              <div key={idx} className="aspect-square rounded-xl overflow-hidden border border-gray-200 cursor-pointer hover:border-[#b84b14] transition-colors opacity-70 hover:opacity-100">
                <img src={thumb} alt="Thumbnail" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[#2d1a12] mb-2">{product.name}</h1>
            <p className="text-2xl font-semibold text-[#b84b14] mb-4">{product.price}</p>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-6 mb-8">
            {/* Size */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Size</h3>
              <div className="flex flex-wrap gap-3">
                {['Small', 'Regular', 'Large'].map(s => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-6 py-3 rounded-xl border font-medium transition-all ${
                      size === s 
                        ? 'border-[#b84b14] bg-[#b84b14]/5 text-[#b84b14]' 
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Milk */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Milk Option</h3>
              <div className="flex flex-wrap gap-3">
                {['Whole Milk', 'Oat Milk (+0.50)', 'Almond Milk (+0.50)', 'Soy Milk'].map(m => (
                  <button
                    key={m}
                    onClick={() => setMilk(m)}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                      milk === m 
                        ? 'border-[#b84b14] bg-[#b84b14]/5 text-[#b84b14]' 
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Sweetness */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Sweetness</h3>
              <div className="flex flex-wrap gap-3">
                {['None (0%)', 'Less (50%)', 'Normal (100%)', 'Extra (150%)'].map(sw => (
                  <button
                    key={sw}
                    onClick={() => setSweetness(sw)}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                      sweetness === sw 
                        ? 'border-[#b84b14] bg-[#b84b14]/5 text-[#b84b14]' 
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {sw}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border border-gray-200 rounded-xl h-14">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 h-full text-gray-500 hover:text-[#b84b14] transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="w-8 text-center font-semibold text-lg">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 h-full text-gray-500 hover:text-[#b84b14] transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            
            <button 
              onClick={handleAddToCart}
              className="flex-grow h-14 bg-[#b84b14] hover:bg-[#9a3e10] text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Cart - ${(5.50 * quantity).toFixed(2)}
            </button>
          </div>

          {/* Nutritional Facts */}
          <div className="border-t border-gray-100 pt-8">
            <h3 className="text-lg font-semibold text-[#2d1a12] mb-4">Nutritional Facts</h3>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Calories</span>
                <span className="font-medium">240 kcal</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Total Fat</span>
                <span className="font-medium">7g</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Total Carbohydrates</span>
                <span className="font-medium">35g</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Protein</span>
                <span className="font-medium">9g</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Caffeine</span>
                <span className="font-medium">150mg</span>
              </div>
              <p className="text-xs text-gray-400 mt-4">
                * Nutritional information is based on standard recipes and may vary based on customization.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
