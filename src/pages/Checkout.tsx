import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Wallet, MapPin, ChevronRight } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link to="/menu" className="inline-flex items-center text-gray-500 hover:text-[#b84b14] mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Continue Shopping
        </Link>
        <h1 className="text-3xl font-bold text-[#2d1a12]">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Forms */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Contact Info */}
          <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-semibold text-[#2d1a12] mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#b84b14]/20 focus:border-[#b84b14] outline-none transition-all" defaultValue="John" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#b84b14]/20 focus:border-[#b84b14] outline-none transition-all" defaultValue="Doe" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#b84b14]/20 focus:border-[#b84b14] outline-none transition-all" defaultValue="john.doe@example.com" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#b84b14]/20 focus:border-[#b84b14] outline-none transition-all" defaultValue="+1 (555) 123-4567" />
              </div>
            </div>
          </section>

          {/* Pickup Method */}
          <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-semibold text-[#2d1a12] mb-4">Pickup Details</h2>
            <div className="flex gap-4 mb-6">
              <label className="flex-1 relative">
                <input type="radio" name="pickup" className="peer sr-only" defaultChecked />
                <div className="p-4 rounded-xl border-2 border-gray-200 peer-checked:border-[#b84b14] peer-checked:bg-[#b84b14]/5 cursor-pointer transition-all">
                  <div className="font-semibold text-[#2d1a12] mb-1">In-Store Pickup</div>
                  <div className="text-sm text-gray-500">Ready in 10-15 mins</div>
                </div>
              </label>
              <label className="flex-1 relative">
                <input type="radio" name="pickup" className="peer sr-only" />
                <div className="p-4 rounded-xl border-2 border-gray-200 peer-checked:border-[#b84b14] peer-checked:bg-[#b84b14]/5 cursor-pointer transition-all">
                  <div className="font-semibold text-[#2d1a12] mb-1">Curbside</div>
                  <div className="text-sm text-gray-500">We'll bring it out</div>
                </div>
              </label>
            </div>
            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
              <MapPin className="w-5 h-5 text-[#b84b14] shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-[#2d1a12]">Downtown Roastery</div>
                <div className="text-sm text-gray-500">123 Coffee Lane, Seattle, WA 98101</div>
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-semibold text-[#2d1a12] mb-4">Payment Method</h2>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-xl border-2 border-[#b84b14] bg-[#b84b14]/5 cursor-pointer">
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" className="w-5 h-5 text-[#b84b14] focus:ring-[#b84b14]" defaultChecked />
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-[#2d1a12]">Credit Card</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="w-8 h-5 bg-gray-200 rounded"></div>
                  <div className="w-8 h-5 bg-gray-200 rounded"></div>
                </div>
              </label>
              
              {/* Card Details (expanded) */}
              <div className="p-4 bg-white border border-gray-100 rounded-xl space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Card Number</label>
                  <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#b84b14]/20 focus:border-[#b84b14] outline-none transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#b84b14]/20 focus:border-[#b84b14] outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">CVC</label>
                    <input type="text" placeholder="123" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#b84b14]/20 focus:border-[#b84b14] outline-none transition-all" />
                  </div>
                </div>
              </div>

              <label className="flex items-center justify-between p-4 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" className="w-5 h-5 text-[#b84b14] focus:ring-[#b84b14]" />
                  <div className="flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-[#2d1a12]">Digital Wallet</span>
                  </div>
                </div>
              </label>
            </div>
          </section>

        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-28">
            <h2 className="text-xl font-semibold text-[#2d1a12] mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {/* Item 1 */}
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCi7uDdhnX3x3IMHcRCH5KvNtdM9eOVFeMc_lJu5uEVL9kfbV4VitUK8Laz61ERatpYSA8G8hn6qp7Nb0zNNJnSeRs98AT8AFe7WyDCi0AaqDKQAPRAsQvnOpwxopcLDG5cU8TWAVkyh_3zkm6tq7ydaTS7OMMbq_PWf2el6V3goZECw2E9yAuuCcbLi7TLFfiV_51iJu2NXsZHQwqjChZKkOs2mS6LLnQqpOzyjqWEf_Ko1AJI6YeiZiS-rOL9EZLnpAAs1tmrFPS" alt="Item" className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between">
                    <h4 className="font-medium text-[#2d1a12]">Signature Caramel Latte</h4>
                    <span className="font-medium">$5.50</span>
                  </div>
                  <p className="text-sm text-gray-500">Regular, Oat Milk</p>
                  <div className="text-sm text-gray-500 mt-1">Qty: 1</div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdZKUDygbT4tQKnGdFCWn2rqmZzZj9oBz-yL0e_8WxP_G3aeNBQBaKAMS8q3Lyoltq7bwdKMDGe9yuQ2q5Cku734qBWwSMf4d8uNSZxCEM_4CQScwQy7YLZbe3aH8qstMbmM7A3ylJ7E_DFqg3WxNG90x7rGXZDoigQFdd9iJAObBmj5DZ6PthOFUzI-9hD-UkPlWZ3ayxHGLvpowSWyo0t5UAlyGFvlMnEXwX8FMIfHVAOOU55FphwLKDiWzCpbBodbW76bXsTe4C" alt="Item" className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between">
                    <h4 className="font-medium text-[#2d1a12]">Butter Croissant</h4>
                    <span className="font-medium">$3.50</span>
                  </div>
                  <p className="text-sm text-gray-500">Warmed</p>
                  <div className="text-sm text-gray-500 mt-1">Qty: 1</div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>$9.00</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>$0.72</span>
              </div>
              <div className="flex justify-between font-bold text-lg text-[#2d1a12] pt-2 border-t border-gray-100">
                <span>Total</span>
                <span>$9.72</span>
              </div>
            </div>

            <button 
              onClick={handlePlaceOrder}
              className="w-full py-4 bg-[#b84b14] hover:bg-[#9a3e10] text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              Place Order <ChevronRight className="w-5 h-5" />
            </button>
            <p className="text-xs text-center text-gray-500 mt-4">
              By placing your order, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
