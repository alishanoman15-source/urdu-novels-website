'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../../context/CartContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-3 px-4">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-800">Your Cart Is Empty</h2>
        <p className="text-xs sm:text-sm text-slate-600">Please add novels to your catalog before checking out.</p>
        <button onClick={() => router.push('/services')} className="px-4 py-2 bg-[#B85C7C] text-white rounded-xl text-xs font-semibold">
          Return To Catalog
        </button>
      </div>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    clearCart();
    setTimeout(() => {
      router.push('/');
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-8 text-[#3E2723] space-y-6 sm:space-y-10">
      <div className="text-center space-y-1 border-b border-[#E8A0BF]/30 pb-4">
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#B85C7C]">Secure Checkout</h1>
        <p className="text-xs sm:text-sm text-slate-600">Provide your details to complete your order.</p>
      </div>

      {isOrdered ? (
        <div className="max-w-lg mx-auto p-6 sm:p-12 text-center bg-white/90 rounded-2xl sm:rounded-3xl shadow-xl border border-rose-100 space-y-4">
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-green-700">Order Placed Successfully!</h2>
          <p className="text-xs sm:text-sm text-slate-700">Order reference: <span className="font-mono text-green-700 bg-green-50 px-2 py-0.5 rounded">ORD-123456</span>.</p>
          <p className="text-[10px] text-slate-500">Redirecting to Homepage...</p>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          
          {/* Form */}
          <div className="md:col-span-2 bg-white/90 p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#E8A0BF]/30 shadow-md space-y-4 sm:space-y-6">
            <h3 className="text-base sm:text-xl font-bold font-serif text-[#B85C7C] border-b border-rose-100 pb-2">Delivery Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#3E2723]/80 uppercase tracking-wider mb-1">Full Name</label>
                <input type="text" placeholder="e.g. Alisha Noman" className="w-full px-3 py-2.5 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] text-sm rounded-xl focus:border-[#B85C7C] focus:outline-none" required />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#3E2723]/80 uppercase tracking-wider mb-1">Email Address</label>
                <input type="email" placeholder="sarah@example.com" className="w-full px-3 py-2.5 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] text-sm rounded-xl focus:border-[#B85C7C] focus:outline-none" required />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#3E2723]/80 uppercase tracking-wider mb-1">Shipping Address</label>
              <input type="text" placeholder="Apartment, Street, House No." className="w-full px-3 py-2.5 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] text-sm rounded-xl focus:border-[#B85C7C] focus:outline-none" required />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#3E2723]/80 uppercase tracking-wider mb-1">City</label>
              <input type="text" placeholder="Lahore / Sialkot / Karachi" className="w-full px-3 py-2.5 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] text-sm rounded-xl focus:border-[#B85C7C] focus:outline-none" required />
            </div>

            <h3 className="text-base sm:text-xl font-bold font-serif text-[#B85C7C] border-b border-rose-100 pb-2 pt-2">Payment Method</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="p-3.5 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] text-sm rounded-xl flex items-center gap-3 cursor-pointer">
                <input type="radio" name="paymentMethod" value="cash" className="accent-[#B85C7C]" defaultChecked />
                <span>Cash On Delivery</span>
              </label>
              <label className="p-3.5 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] text-sm rounded-xl flex items-center gap-3 cursor-pointer">
                <input type="radio" name="paymentMethod" value="card" className="accent-[#B85C7C]" />
                <span>Credit / Debit Card</span>
              </label>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-white/90 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#E8A0BF]/30 shadow-md space-y-4">
            <h3 className="text-base sm:text-xl font-bold font-serif text-[#B85C7C] border-b border-rose-100 pb-2">Order Summary</h3>
            
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.novel.id} className="flex gap-3 items-center border-b border-slate-100 pb-3">
                  <img src={item.novel.coverImage} alt={item.novel.title} className="w-10 h-12 object-cover rounded-lg shadow shrink-0" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold font-serif text-slate-900">{item.novel.title}</h4>
                    <p className="text-[10px] text-slate-500">By {item.novel.author}</p>
                    <p className="text-xs font-bold text-[#B85C7C]">PKR {item.novel.price} x {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-rose-100 space-y-3">
              <div className="flex justify-between items-center font-serif font-bold text-slate-900 text-sm sm:text-base">
                <span>Total Payable</span>
                <span className="text-lg sm:text-2xl text-[#B85C7C]">PKR {cartTotal}</span>
              </div>
              <button type="submit" className="w-full py-3 bg-[#B85C7C] hover:bg-[#a04e6a] text-white font-bold rounded-xl text-xs sm:text-sm shadow transition">
                Place Order Now
              </button>
            </div>
          </div>

        </form>
      )}
    </div>
  );
}