import React from 'react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Visual/Image */}
          <div className="relative">
            <div className="aspect-[4/5] bg-slate-200 rounded-3xl overflow-hidden shadow-2xl">
              {/* Replace with a photo of the founder or a completed project */}
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800" 
                alt="Sustainable Construction"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Experience Badge */}
            <div className="absolute -bottom-8 -right-8 bg-orange-500 text-white p-8 rounded-2xl shadow-xl hidden lg:block">
              <p className="text-4xl font-bold">100+</p>
              <p className="text-sm font-semibold uppercase tracking-wider">Structures Built</p>
            </div>
          </div>

          {/* Right Side: Content */}
          <div>
            <span className="text-orange-600 font-bold uppercase tracking-widest mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1B4332] mb-8 leading-tight">
              Reimagining the way India builds.
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Unnathi Easy Homes was born out of a simple frustration: Why does building a home have to be slow, messy, and expensive?
              </p>
              <p>
                Our founder realized that traditional "wet construction" was outdated. By merging engineering precision with sustainable materials, we developed a <strong>Ready-Made Housing system</strong> that cuts construction time by 90%.
              </p>
              <p>
                But we didn't just want you to take our word for it. We built <strong>Fruits Valley Homestay</strong> as a living laboratory. Every guest room there is a real-world demonstration of our technology—proving that eco-friendly, modular homes are just as durable and beautiful as traditional ones.
              </p>
            </div>

            {/* Core Values Mini-Grid */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              <div>
                <h4 className="font-bold text-[#1B4332] mb-2">The Vision</h4>
                <p className="text-sm text-slate-500">To make high-quality, sustainable housing accessible to every family.</p>
              </div>
              <div>
                <h4 className="font-bold text-[#1B4332] mb-2">The Mission</h4>
                <p className="text-sm text-slate-500">Eliminating construction waste through modular engineering.</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}