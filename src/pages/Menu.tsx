import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';

const CATEGORIES = ['All', 'Espresso Bar', 'Manual Brew', 'Tea & Refreshers', 'Pastries'];

const PRODUCTS = [
  {
    id: 1,
    name: 'Cappuccino',
    description: 'Rich espresso with equal parts steamed milk and foam.',
    price: '$4.50',
    category: 'Espresso Bar',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpF9IRLDwAxd0BFu2Ebuf4gnV9u8EkFnqxZHKyCf43-2X5DI5-dUOK5HUqGxNzys7_3GwqIp_us1-VWvYrLoPu9UXL5s78z8XXHoeeS1xGSBmJ8knUkjesr_USufDrGEHujtgf_-RyqJK0c4Qkx--aSTY9Z5_tBVaHtDZMmFeSYUqdBw-kGd_kjnWgID9g2kv4McI_c-pXDK1IJgBgqfDVZeAGXlYTBXsPjNFYbXrDWK8bXjABOXNqTV3yJOYst4KEmS-pqGM0s7c1'
  },
  {
    id: 2,
    name: 'Flat White',
    description: 'Double ristretto with smooth, velvety microfoam.',
    price: '$4.75',
    category: 'Espresso Bar',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYUS7J4-pvsm3I5s78Hm_-jQ-uLul_MOZWKQHdvQJR1Ho2gZwttgjAWnXDmw8KK-A70xER2InDPxs4oKoXxoDWcZLOMrDMpoAzCH2R6FL06jdv3odcQVKrgPVexD99qWxVoGyT39eODuxLKiOA9KUk1NMM67DoU3GzEKCM6PP0wU2w6Oe3CoAnZNWUXo31rUTwkx75eh6EFIl79LRzDpJCqwXp90wN86Yj74BWu9GdCr_dYi3FJoEqT8tQofoFTsn2FeCH2vV9UPKl'
  },
  {
    id: 3,
    name: 'Spanish Latte',
    description: 'Espresso with condensed milk and textured milk.',
    price: '$5.50',
    category: 'Espresso Bar',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFCYGZOGdwoKJZcTkpCWN76BqfCzWbYfbL9a_ifp8r8e3VcjMGOVy3aUemzasJ51pp52VBfQV_MxipCHbYJapCE0VvQjXHzcwaX26kQmrpqPZUYXPn4BeIdyIDd9ns7_gxUzU4EloXYe9PZJS1sM1yzY8iuN8_9Ymk9_K8K67IUX3kLp6QIhTy-8r5Q4qCb2Z9ewhdzHS371ia1bEWrT2GBdc1Gt411k4L76ySXAwHr6sW5cu2PyisTc3G30aYLIYafD3BpghvhUwj'
  },
  {
    id: 4,
    name: 'V60 Ethiopia',
    description: 'Pour-over with bright floral and citrus notes.',
    price: '$6.00',
    category: 'Manual Brew',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtJ2Y1r42WJlVnuJngCJMtCXOdLqNl3NOzmBxlnX-ZYqbbJNOg2v3XChOSy3aaiUSOmT6HiyoIkH-sNabslsXgXhpspYX1hEHvLeCT0VO2nDuhkysSX_zr07VSo1Hr7KPsd3Asb4AvZhT4yE1ru8Zv60eXnJtOki8mcQxl_rN25rbmKqqMgl9kIK_NNoTlzS6RJRzzjHtp51Vqeknr8L9PcxZ5KzAndtZIEZ03alN9X0Y0XjtWrGD8Y7cyh8K88Tb3SBPBxpJIKq_L'
  },
  {
    id: 5,
    name: 'Hibiscus Iced Tea',
    description: 'Refreshing tart hibiscus brewed cold.',
    price: '$4.00',
    category: 'Tea & Refreshers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKO2Ve6HkVOIZxxMv829OEXI0hQxvtjDoGe7AkXBdmd9UOrIeSfCCKoSutR_F2k62KtHKVh8aopQUMSF7-y249ZKkUD8RR0GUodIXG36kSrVh09EDEvHbv7TCotpepF-MlfbHpfZRuz-Fu8sQcJcGo-1BN1TZ7G1da5aHxh40C7zDIRkpU2XOPnyM1YrUrWBInIf37EkhwTNZt8zAUASELtCEQ9UDvEAQqx_av4F8hfwJZkf-xyljB8emXHM7t5jJmmtYKYcMHtIA3'
  },
  {
    id: 6,
    name: 'Butter Croissant',
    description: 'Flaky, buttery, freshly baked daily.',
    price: '$3.50',
    category: 'Pastries',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3zappl6Falooxg9cursbdzUD4HPqewBL87LOs2Unq13RbThdEpvCNuo6fyUnYzAi-Cs3vffwypjw--VRUzUiEa1P76dv2H2uALAmYpTLbWSsbGJoxfV6yfixleEC0bx2uo-1EQGL2rvFdd31MviGLO6zL1xTW6h1psOKEPZOk76bsHE770_-R71YkW3UdZNO3Z-w3Vzsy5uDsaaORjUERTCHA-ht5iN_1WOYN1nraLNlXRHwLiUS2_NZgxsKt8D2FYL_WZ1wh4yOn'
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="sticky top-28">
            <h1 className="text-3xl font-bold text-[#2d1a12] mb-8">Menu</h1>
            
            <div className="relative mb-8">
              <input 
                type="text" 
                placeholder="Search menu..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b84b14]/20 focus:border-[#b84b14] transition-all"
              />
              <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            </div>

            <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide">
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-4 py-3 rounded-xl text-left font-medium transition-colors ${
                    activeCategory === category 
                      ? 'bg-[#b84b14] text-white' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-grow">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow group flex flex-col">
                <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-bold text-lg text-[#2d1a12] group-hover:text-[#b84b14] transition-colors">{product.name}</h3>
                    </Link>
                    <span className="font-semibold text-[#b84b14]">{product.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-4 flex-grow">{product.description}</p>
                  <button className="w-full py-3 flex items-center justify-center gap-2 bg-gray-50 hover:bg-[#b84b14] text-[#2d1a12] hover:text-white rounded-xl font-medium transition-colors">
                    <Plus className="w-4 h-4" /> Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-24">
              <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              <button 
                onClick={() => {setSearchQuery(''); setActiveCategory('All');}}
                className="mt-4 text-[#b84b14] font-medium hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
