export default function ModelsGallery() {
  const models = [
    {
      name: "The Essential Studio",
      type: "Residential",
      size: "350 sq.ft",
      features: ["1 Bedroom", "Self-Insulating", "4-Day Build"],
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Executive Site Office",
      type: "Commercial",
      size: "450 sq.ft",
      features: ["Portable", "AC Ready", "Soundproof"],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "The Homestay Suite",
      type: "Guest House",
      size: "280 sq.ft",
      features: ["Eco-friendly", "Modern Bath", "Fast Setup"],
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="models" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-bold text-[#1B4332] mb-4">Our Ready-Made Models</h2>
          <p className="text-slate-500 max-w-md text-lg">
            Precision-engineered structures tailored for living, working, and hosting.
          </p>
        </div>
        <button className="hidden md:block border-b-2 border-orange-500 pb-1 font-bold text-orange-600 hover:text-orange-700 transition">
          View All 5 Models →
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {models.map((model, index) => (
          <div key={index} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="h-64 overflow-hidden relative">
              <img 
                src={model.image} 
                alt={model.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#1B4332]">
                {model.type}
              </div>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{model.name}</h3>
                <span className="text-orange-600 font-mono text-sm">{model.size}</span>
              </div>
              <ul className="space-y-2">
                {model.features.map((feat, i) => (
                  <li key={i} className="text-slate-500 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full mt-8 bg-slate-50 group-hover:bg-[#1B4332] group-hover:text-white py-3 rounded-xl font-semibold transition-colors">
                Enquire Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}