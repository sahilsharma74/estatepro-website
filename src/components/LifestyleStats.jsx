import Image from "next/image";

export default function LifestyleStats() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 leading-tight">
              Explore Spaces, <br /> Elevate Your Lifestyle
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At Aurelian, we redefine the standard of luxury living. With a commitment to excellence and a passion for architectural brilliance, we help you discover properties that match your unique aspirations.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
              <div>
                <p className="text-4xl font-serif text-gray-900 mb-2">200K+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Satisfied Clients</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-gray-900 mb-2">100+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Global Partners</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-gray-900 mb-2">50K+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Properties Sold</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-gray-900 mb-2">5+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Years of Excellence</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80')" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
