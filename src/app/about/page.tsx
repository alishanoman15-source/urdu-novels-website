import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | NovelVerse',
  description: 'Learn about NovelVerse publishing platform and our passion for literature.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 py-8 text-[#3E2723]">
      <div className="border-b border-[#E8A0BF]/30 pb-6 text-center sm:text-left">
        <h1 className="text-4xl font-serif font-bold text-[#B85C7C]">About NovelVerse</h1>
        <p className="text-[#E8B86D] mt-2 font-semibold">Connecting Readers With World-Class Authors</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-[#3E2723]/80 leading-relaxed text-sm sm:text-base">
          <p>
            Welcome to <strong>NovelVerse</strong>, a modern publishing and distribution ecosystem dedicated to high-quality literature.
          </p>
          <p>
            We curate and publish captivating novel series across multiple non-romance genres—ranging from high-suspense thrillers to inspiring social narratives.
          </p>
        </div>
        <div className="bg-white/90 border border-[#E8A0BF]/40 p-8 rounded-3xl shadow-sm space-y-4">
          <h2 className="text-xl font-serif font-bold text-[#B85C7C]">Core Objectives</h2>
          <ul className="space-y-3 text-sm text-[#3E2723]/80">
            <li className="flex items-center gap-2"><span className="text-[#E8B86D] font-bold">•</span> Curated Quality Bestsellers</li>
            <li className="flex items-center gap-2"><span className="text-[#E8B86D] font-bold">•</span> Seamless Cross-Platform Reading UI</li>
            <li className="flex items-center gap-2"><span className="text-[#E8B86D] font-bold">•</span> Exclusive Author Collaboration</li>
            <li className="flex items-center gap-2"><span className="text-[#E8B86D] font-bold">•</span> Global Reader Accessibility</li>
          </ul>
        </div>
      </div>
    </div>
  );
}