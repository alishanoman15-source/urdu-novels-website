import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-8 sm:space-y-16 py-4 sm:py-8 text-[#3E2723]">
      
      {/* Hero Section */}
      <section className="text-center space-y-4 sm:space-y-6 max-w-4xl mx-auto px-4 py-8 sm:py-14 bg-white/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-[#E8A0BF]/30 shadow-sm">
        <span className="inline-block px-3 py-1 bg-[#E8A0BF]/20 text-[#B85C7C] text-[11px] sm:text-sm font-semibold rounded-full border border-[#E8A0BF]/40 uppercase tracking-wider">
          Literary Excellence & Publishing
        </span>
        <h1 className="text-2xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#3E2723] leading-tight">
          Discover Extraordinary <span className="text-[#B85C7C]">Novels & Bestsellers</span>
        </h1>
        <p className="text-xs sm:text-base lg:text-lg text-[#3E2723]/80 max-w-2xl mx-auto leading-relaxed px-2">
          Step into worlds of fiction, mystery, social drama, and historical sagas. NovelVerse brings you handpicked masterpieces from top authors.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2 sm:pt-4">
          <Link
            href="/services"
            className="w-full sm:w-auto px-6 py-2.5 sm:py-3.5 bg-[#E8B86D] hover:bg-[#d8a85d] text-[#3E2723] text-sm font-bold rounded-xl sm:rounded-2xl shadow-sm hover:scale-105 transition duration-200"
          >
            Explore Catalog
          </Link>
          <Link
            href="/about"
            className="w-full sm:w-auto px-6 py-2.5 sm:py-3.5 bg-[#B85C7C] hover:bg-[#a04e6a] text-white text-sm font-semibold rounded-xl sm:rounded-2xl shadow-sm hover:scale-105 transition duration-200"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto">
        <div className="p-5 sm:p-8 bg-white/80 rounded-2xl sm:rounded-3xl border border-[#E8A0BF]/30 hover:border-[#B85C7C] transition duration-300 shadow-sm">
          <span className="text-[10px] sm:text-xs font-semibold text-[#B85C7C] uppercase tracking-widest block mb-1 sm:mb-2">Category 01</span>
          <h3 className="text-lg sm:text-xl font-bold font-serif text-[#3E2723] mb-1 sm:mb-2">Islamic & Spiritual</h3>
          <p className="text-[#3E2723]/70 text-xs sm:text-sm leading-relaxed">Inspiring narratives focusing on faith, ethics, and transformational life journeys.</p>
        </div>
        <div className="p-5 sm:p-8 bg-white/80 rounded-2xl sm:rounded-3xl border border-[#E8A0BF]/30 hover:border-[#B85C7C] transition duration-300 shadow-sm">
          <span className="text-[10px] sm:text-xs font-semibold text-[#B85C7C] uppercase tracking-widest block mb-1 sm:mb-2">Category 02</span>
          <h3 className="text-lg sm:text-xl font-bold font-serif text-[#3E2723] mb-1 sm:mb-2">Suspense & Mystery</h3>
          <p className="text-[#3E2723]/70 text-xs sm:text-sm leading-relaxed">Uncover mind-bending judicial thrillers, murder mysteries, and deep plot twists.</p>
        </div>
        <div className="p-5 sm:p-8 bg-white/80 rounded-2xl sm:rounded-3xl border border-[#E8A0BF]/30 hover:border-[#B85C7C] transition duration-300 shadow-sm sm:col-span-2 lg:col-span-1">
          <span className="text-[10px] sm:text-xs font-semibold text-[#B85C7C] uppercase tracking-widest block mb-1 sm:mb-2">Category 03</span>
          <h3 className="text-lg sm:text-xl font-bold font-serif text-[#3E2723] mb-1 sm:mb-2">Social & Historical</h3>
          <p className="text-[#3E2723]/70 text-xs sm:text-sm leading-relaxed">Thought-provoking social commentary, family sagas, and historical fiction.</p>
        </div>
      </section>

    </div>
  );
}