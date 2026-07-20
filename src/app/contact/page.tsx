import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | NovelVerse',
  description: 'Reach out to NovelVerse support and editorial team.',
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-10 py-8 text-[#3E2723]">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-serif font-bold text-[#B85C7C]">Contact Editorial Team</h1>
        <p className="text-[#3E2723]/70 text-sm sm:text-base">Authors, reviewers, and readers — submit your message below.</p>
      </div>

      <form className="bg-white/90 p-6 sm:p-10 rounded-3xl border border-[#E8A0BF]/30 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-[#3E2723]/80 uppercase tracking-wider mb-2">Full Name</label>
            <input type="text" placeholder="Sarah Jenkins" className="w-full px-4 py-3 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] rounded-2xl focus:border-[#B85C7C] focus:outline-none" required />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#3E2723]/80 uppercase tracking-wider mb-2">Email Address</label>
            <input type="email" placeholder="sarah@example.com" className="w-full px-4 py-3 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] rounded-2xl focus:border-[#B85C7C] focus:outline-none" required />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#3E2723]/80 uppercase tracking-wider mb-2">Subject</label>
          <input type="text" placeholder="Manuscript Submission / Inquiry" className="w-full px-4 py-3 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] rounded-2xl focus:border-[#B85C7C] focus:outline-none" required />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#3E2723]/80 uppercase tracking-wider mb-2">Message</label>
          <textarea rows={4} placeholder="Type your detailed message here..." className="w-full px-4 py-3 bg-[#FFF8F0] border border-[#E8A0BF]/40 text-[#3E2723] rounded-2xl focus:border-[#B85C7C] focus:outline-none" required></textarea>
        </div>
        <button type="submit" className="w-full py-3.5 bg-[#B85C7C] hover:bg-[#a04e6a] text-white font-bold rounded-2xl shadow-sm hover:scale-[1.01] transition duration-200">
          Submit Message
        </button>
      </form>
    </div>
  );
}