import React from 'react';

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233",
    title: "Eco-Studio Exterior",
    category: "Residential"
  },
  {
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c",
    title: "Modern Site Office",
    category: "Commercial"
  },
  {
    url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf",
    title: "Fruits Valley Interior",
    category: "Interior"
  },
  {
    url: "https://images.unsplash.com/photo-1449156059431-7890e37269b9",
    title: "4-Day Assembly Process",
    category: "Construction"
  },
  {
    url: "https://images.unsplash.com/photo-1413847601773-4565c4008f3a",
    title: "Sustainable Wood Finish",
    category: "Materials"
  },
  {
    url: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09",
    title: "Prefabricated Panel Detail",
    category: "Construction"
  }
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#1B4332] py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Project Gallery</h1>
        <p className="text-green-100 max-w-2xl mx-auto text-lg">
          A visual journey through our sustainable builds, from modular components to dream homes.
        </p>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-md">
              <img 
                src={`${image.url}?auto=format&fit=crop&q=80&w=800`} 
                alt={image.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-1">
                  {image.category}
                </span>
                <h3 className="text-white font-bold text-xl">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#F8F9F1] py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-[#1B4332] mb-6">Inspired by what you see?</h2>
        <button className="bg-orange-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition shadow-lg">
          Start Your Project
        </button>
      </section>
    </div>
  );
}