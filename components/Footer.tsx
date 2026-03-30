import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0D2818] text-slate-300 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-bold text-white mb-6 tracking-tighter">
              UNNATHI<span className="text-orange-500">.</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Revolutionizing construction with sustainable, ready-made housing solutions. 
              Build your future in just 4 days with Unnathi Easy Homes.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Navigation</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="hover:text-orange-400 transition">Home</Link></li>
              <li><Link href="#process" className="hover:text-orange-400 transition">How it Works</Link></li>
              <li><Link href="#models" className="hover:text-orange-400 transition">Housing Models</Link></li>
              <li><Link href="#about" className="hover:text-orange-400 transition">About Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Housing Models */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Our Models</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-orange-400 cursor-pointer transition">Residential Houses</li>
              <li className="hover:text-orange-400 cursor-pointer transition">Guest Houses</li>
              <li className="hover:text-orange-400 cursor-pointer transition">Office Rooms</li>
              <li className="hover:text-orange-400 cursor-pointer transition">Labour Quarters</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-orange-500 font-bold">A:</span>
                <span>Near Fruits Valley Homestay,<br />Chikkamagaluru, Karnataka</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-orange-500 font-bold">P:</span>
                <span>+91 [Insert Phone]</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-orange-500 font-bold">E:</span>
                <span>info@unnathieasyhomes.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Unnathi Easy Homes. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-slate-500">
            <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition">Terms of Service</span>
            <Link href="https://fruitsvalleystay.com" target="_blank" className="text-orange-500 font-bold hover:underline">
              Visit Fruits Valley Stay
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}