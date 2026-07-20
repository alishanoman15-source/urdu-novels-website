export default function Footer() {
  return (
    <footer className="bg-[#B85C7C] text-[#FFF8F0] mt-auto py-8 border-t border-[#d47898]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <div>
          <p className="text-base font-serif font-bold text-[#E8B86D] tracking-wide uppercase">
            NovelVerse Publications
          </p>
          <p className="text-xs text-[#FFF8F0]/80 mt-1">Bringing Stories, Imaginations & Literature To Life.</p>
        </div>
        <p className="text-xs text-[#FFF8F0]/80">
          © {new Date().getFullYear()} NovelVerse Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}