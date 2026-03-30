import React from 'react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F8F9F1]">
      {/* Header Section */}
      <section className="bg-[#1B4332] py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Get in Touch</h1>
        <p className="text-green-100 max-w-2xl mx-auto text-lg">
          Whether you're looking for a new home or a site office, our team is ready to help you build it in record time.
        </p>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left: Contact Info & WhatsApp */}
          <div>
            <h2 className="text-3xl font-bold text-[#1B4332] mb-6">Contact Information</h2>
            <p className="text-slate-600 mb-10 text-lg">
              Visit our "Live Showroom" at Fruits Valley Homestay to see our construction technology in person.
            </p>

            <div className="space-y-8">
              <ContactInfoItem 
                icon="📍" 
                title="Office & Showroom" 
                detail="Near Fruits Valley Homestay, Chikkamagaluru, Karnataka, India" 
              />
              <ContactInfoItem 
                icon="📞" 
                title="Phone" 
                detail="+91 [Insert Number]" 
              />
              <ContactInfoItem 
                icon="✉️" 
                title="Email" 
                detail="info@unnathieasyhomes.com" 
              />
            </div>

            {/* Direct WhatsApp Call to Action */}
            <div className="mt-12 p-8 bg-green-100 rounded-2xl border border-green-200">
              <h3 className="font-bold text-green-900 mb-2">Need a quick quote?</h3>
              <p className="text-green-800 mb-6">Message us directly on WhatsApp for pricing details.</p>
              <a 
                href="https://wa.me/91YOURNUMBERHERE" 
                target="_blank" 
                className="inline-block bg-[#25D366] text-white px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition shadow-md"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right: The Form */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
            <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
            
            {/* Using Web3Forms for Static Hosting Support */}
            <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
              {/* Replace 'YOUR_ACCESS_KEY_HERE' with a key from web3forms.com */}
              <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Full Name</label>
                  <input type="text" name="name" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Email Address</label>
                  <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Interested Model</label>
                <select name="model" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 outline-none">
                  <option>Residential House</option>
                  <option>Guest House</option>
                  <option>Office Room</option>
                  <option>Labour Quarter</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Your Message</label>
                <textarea name="message" rows={4} required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition"></textarea>
              </div>

              <button type="submit" className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition shadow-lg">
                Send Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}

function ContactInfoItem({ icon, title, detail }: { icon: string; title: string; detail: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-xl border border-slate-100">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-slate-900">{title}</h4>
        <p className="text-slate-500">{detail}</p>
      </div>
    </div>
  );
}