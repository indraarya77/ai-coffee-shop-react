import { Link } from 'react-router-dom';
import { CheckCircle, MapPin, Clock, Coffee } from 'lucide-react';

export default function Success() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
        <CheckCircle className="w-10 h-10" />
      </div>
      
      <h1 className="text-4xl font-bold text-[#2d1a12] mb-4">Thank You!</h1>
      <p className="text-lg text-gray-600 mb-8">Your order has been received and is being prepared.</p>

      <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm text-left max-w-xl mx-auto mb-8">
        <div className="flex justify-between items-center border-b border-gray-100 pb-6 mb-6">
          <div>
            <p className="text-sm text-gray-500 mb-1">Order Number</p>
            <p className="font-bold text-lg">#BRW-8492</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 mb-1">Total Amount</p>
            <p className="font-bold text-lg text-[#b84b14]">$9.72</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#b84b14]/10 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-[#b84b14]" />
            </div>
            <div>
              <h4 className="font-semibold text-[#2d1a12]">Estimated Pickup Time</h4>
              <p className="text-gray-600">Today, 10:45 AM (in ~10 mins)</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#b84b14]/10 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#b84b14]" />
            </div>
            <div>
              <h4 className="font-semibold text-[#2d1a12]">Pickup Location</h4>
              <p className="text-gray-600">Downtown Roastery<br/>123 Coffee Lane, Seattle, WA 98101</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#b84b14]/10 flex items-center justify-center shrink-0">
              <Coffee className="w-5 h-5 text-[#b84b14]" />
            </div>
            <div>
              <h4 className="font-semibold text-[#2d1a12]">Order Details</h4>
              <ul className="text-gray-600 mt-1 space-y-1">
                <li>1x Signature Caramel Latte (Regular, Oat Milk)</li>
                <li>1x Butter Croissant (Warmed)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link 
          to="/menu" 
          className="px-8 py-4 bg-[#b84b14] text-white rounded-full font-medium hover:bg-[#9a3e10] transition-colors w-full sm:w-auto"
        >
          Order Again
        </Link>
        <Link 
          to="/" 
          className="px-8 py-4 bg-white border border-gray-200 text-[#2d1a12] rounded-full font-medium hover:bg-gray-50 transition-colors w-full sm:w-auto"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
