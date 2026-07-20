'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { NOVELS_DATA } from '../../data/novelsData';
import { useCart } from '../../context/CartContext';

export default function NovelsPage() {
  const router = useRouter();
  const { addToCart } = useCart();

  const handleOrderNow = (novel: typeof NOVELS_DATA[0]) => {
    addToCart(novel);
    router.push('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-10 py-4 sm:py-8 text-[#3E2723]">
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#B85C7C]">Urdu Novels Catalog</h1>
        <p className="text-[#3E2723]/70 max-w-lg mx-auto text-xs sm:text-base px-2">
          Browse our curated catalog featuring legendary works from Nemrah Ahmad, Umera Ahmed, Noor Rajpoot, and Mehr un Nisa.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {NOVELS_DATA.map((n) => (
          <div key={n.id} className="glossy-card p-4 sm:p-6 rounded-3xl hover:scale-[1.02] transition duration-300 flex flex-col justify-between">
            <div>
              <div className="h-48 sm:h-60 bg-slate-100 rounded-2xl overflow-hidden mb-3 shadow-md border border-white/60">
                <img src={n.coverImage} alt={n.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-mono text-[#3E2723]/50">{n.id}</span>
                {/* Fixed: n.genre ko n.category se badal diya hai */}
                <span className="px-3 py-1 bg-[#E8A0BF]/30 text-[#B85C7C] text-[10px] sm:text-xs font-semibold rounded-full border border-[#E8A0BF]/50 shadow-inner">
                  {n.category}
                </span>
              </div>
              <h3 className="text-lg sm:text-2xl font-serif font-bold text-[#3E2723] mb-0.5">{n.title}</h3>
              <p className="text-[11px] sm:text-xs text-[#B85C7C] font-semibold mb-2">By {n.author}</p>
              <p className="text-[#3E2723]/80 text-xs sm:text-sm leading-relaxed mb-3">{n.desc}</p>
              
              {n.status && (
                <p className="text-[10px] font-bold text-[#B85C7C] bg-white/80 p-2 rounded-xl mb-3 border border-rose-200/60 shadow-inner">
                  {n.status}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-[#B85C7C]/10 flex justify-between items-center">
              <span className="font-bold text-sm sm:text-base text-[#3E2723]">PKR {n.price}</span>
              <button
                onClick={() => handleOrderNow(n)}
                className="glossy-btn-gold px-5 py-2.5 text-[#3E2723] text-xs font-bold rounded-2xl hover:scale-105 active:scale-95 transition duration-200"
              >
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}