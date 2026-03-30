import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-black text-[#1B4332] tracking-tighter">
          UNNATHI<span className="text-orange-500">.</span>
        </div>
        <div className="hidden md:flex gap-8 font-medium text-slate-600">
  <Link href="/" className="hover:text-green-700 transition">Home</Link>
  <Link href="/gallery" className="hover:text-green-700 transition">Gallery</Link>
  <Link href="/#process" className="hover:text-green-700 transition">How it Works</Link>
  <Link href="/contact" className="hover:text-green-700 transition">Contact</Link> {/* Add this */}
</div>
        <button className="bg-[#1B4332] text-white px-5 py-2 rounded-lg text-sm font-bold">
          Get a Quote
        </button>
      </div>
    </nav>
  );
}