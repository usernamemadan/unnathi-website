import React from 'react';
import ModelsGallery from "@/components/ModelsGallery";
import AboutSection from "@/components/AboutSection";

export default function UnnathiHome() {
  return (
    <main className="min-h-screen bg-[#F8F9F1] text-slate-800">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center bg-[#1B4332] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
        <div className="relative z-10 max-w-5xl px-6 text-center">
          <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase mb-4 inline-block">
            Eco-Tech Innovation
          </span>
          <h1 className="text-5xl md:text-8xl font-bold mb-6 leading-tight">
            Your Dream Home <br /> Built in <span className="text-orange-400">4 Days.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto">
            Unnathi Easy Homes: High-quality, portable, and sustainable ready-made houses designed for a lifetime, delivered in a week.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105">
              View Our Models
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#1B4332] px-10 py-4 rounded-lg font-bold text-lg transition-all">
              Consult an Expert
            </button>
          </div>
        </div>
      </section>

      {/* 2. THE FRUITS VALLEY BRIDGE (The "Live Showroom") */}
      <section className="bg-orange-50 py-12 border-y border-orange-100">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Experience our technology first-hand.</h2>
            <p className="text-slate-600">All rooms at <span className="font-bold text-orange-600">Fruits Valley Homestay</span> are built using Unnathi technology.</p>
          </div>
          <a href="https://fruitsvalleystay.com" target="_blank" className="bg-[#1B4332] text-white px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition">
            Book a "Test Stay" →
          </a>
        </div>
      </section>

      {/* 3. CORE STATS GRID */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 text-center">
          <StatBox 
            title="4 Days" 
            subtitle="Construction Time" 
            description="From foundation to finish, we complete your home in record time without compromising quality."
          />
          <StatBox 
            title="60% Savings" 
            subtitle="Cost Effective" 
            description="Save significantly on labor and material waste compared to traditional concrete construction."
          />
          <StatBox 
            title="Portable" 
            subtitle="Shifting Homes" 
            description="Our unique modular design allows you to disassemble and relocate your house whenever you need."
          />
        </div>
      </section>

      {/* 4. THE MODELS GALLERY SECTION */}
      <ModelsGallery />

      {/* 5. HOW IT WORKS */}
      <section id="process" className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">From Foundation to Finish</h2>
            <p className="text-slate-400 max-w-2xl">We’ve re-engineered construction. No more months of waiting, no more cement dust, and no more hidden costs.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', label: 'Consultation', desc: 'We help you choose the right model and analyze your site.' },
              { step: '02', label: 'Precision Fabrication', desc: 'Your concrete panels are manufactured with 100% accuracy off-site.' },
              { step: '03', label: '4-Day Assembly', desc: 'Our expert team assembles the structure on your plot in record time.' },
              { step: '04', label: 'Move In', desc: 'Fittings, paint, and finishing—your sustainable home is ready.' }
            ].map((item) => (
              <div key={item.step} className="border-l border-slate-700 pl-6 py-4">
                <span className="text-orange-500 font-mono text-xl block mb-4">{item.step}</span>
                <h3 className="text-xl font-bold mb-2">{item.label}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT US SECTION */}
      <AboutSection />

      {/* 7. FINAL CALL TO ACTION */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto bg-[#1B4332] p-12 rounded-3xl text-white shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to build your dream home?</h2>
          <p className="text-lg text-green-100 mb-10 italic">
            "Own a home for 60% less cost than traditional concrete construction."
          </p>
          <button className="bg-orange-500 text-white px-12 py-4 rounded-xl font-bold text-xl hover:bg-orange-600 transition shadow-lg">
            Download Price List (PDF)
          </button>
        </div>
      </section>

    </main>
  );
}

// Helper component for the Stats Section
function StatBox({ title, subtitle, description }: { title: string; subtitle: string; description: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <h3 className="text-6xl font-black text-[#1B4332] mb-2">{title}</h3>
      <p className="text-orange-600 font-bold uppercase tracking-widest mb-4">{subtitle}</p>
      <p className="text-slate-500 leading-relaxed">{description}</p>
    </div>
  );
}