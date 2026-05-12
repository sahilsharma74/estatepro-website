"use client";

import { use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Bed, Bath, Square, Phone, Mail, Calendar, CheckCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { formatPrice } from "@/utils/formatters";
import { useProperties } from "@/context/PropertyContext";

export default function PropertyDetails({ params }) {
  const { properties, isInitialized } = useProperties();
  // Unwrap params using React.use() to comply with Next.js 15+ dynamic route requirements
  const { id } = use(params);
  
  if (!isInitialized) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const property = properties.find(p => p.id === id);

  if (!property) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      {/* Property Hero */}
      <div className="pt-24 pb-12 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-3 text-sm">
                <span className="bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full">{property.type}</span>
                <span className="bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full">For Sale</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">{property.title}</h1>
              <div className="flex items-center text-gray-500 text-lg">
                <MapPin className="mr-2" size={20} />
                {property.location}
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                {formatPrice(property.price)}
              </div>
              <p className="text-gray-500 text-lg">Est. Mortgage: {formatPrice(property.price * 0.005)}/mo</p>
            </div>
          </div>

          {/* Main Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[50vh] md:h-[60vh] rounded-3xl overflow-hidden mb-12">
            <div className="md:col-span-3 relative h-full">
              <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
            </div>
            <div className="hidden md:flex flex-col gap-4 h-full">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" alt="Interior" className="w-full h-full object-cover rounded-xl" />
              <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80" alt="Interior" className="w-full h-full object-cover rounded-xl" />
            </div>
          </div>

          {/* Property Content */}
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-2/3">
              {/* Quick Specs */}
              <div className="flex flex-wrap gap-8 py-6 border-b border-gray-200 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Bed size={24} /></div>
                  <div>
                    <p className="text-gray-500 text-sm">Bedrooms</p>
                    <p className="font-bold text-xl">{property.beds}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Bath size={24} /></div>
                  <div>
                    <p className="text-gray-500 text-sm">Bathrooms</p>
                    <p className="font-bold text-xl">{property.baths}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Square size={24} /></div>
                  <div>
                    <p className="text-gray-500 text-sm">Square Area</p>
                    <p className="font-bold text-xl">{property.sqft} sqft</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Calendar size={24} /></div>
                  <div>
                    <p className="text-gray-500 text-sm">Year Built</p>
                    <p className="font-bold text-xl">2023</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About this property</h2>
                <p className="text-gray-600 leading-relaxed text-lg mb-6">
                  {property.description}
                  {" "}This exceptional property offers a unique blend of luxury, comfort, and style. Designed with modern aesthetics and functionality in mind, it features expansive living areas, premium finishes, and abundant natural light throughout.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg">
                  The gourmet kitchen is equipped with top-of-the-line appliances, custom cabinetry, and a large center island perfect for entertaining. The master suite provides a serene retreat with a spa-like bathroom and generous walk-in closet space.
                </p>
              </div>

              {/* Features & Amenities */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Features & Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {["Smart Home System", "Central Air", "Hardwood Floors", "Swimming Pool", "Security System", "2-Car Garage", "Outdoor Kitchen", "Wine Cellar", "Home Theater"].map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="text-green-500" size={20} />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar / Contact Agent */}
            <div className="lg:w-1/3">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 sticky top-32">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Contact Agent</h3>

                <div className="flex items-center gap-4 mb-8">
                  <img src="https://i.pravatar.cc/150?img=68" alt="Agent" className="w-16 h-16 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-lg text-gray-900">Sahil Sharma</p>
                    <p className="text-gray-500">Real Estate Consultant</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <a href="tel:+919356091581" className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors">
                    <Phone size={18} />
                    <span>+91 9356091581</span>
                  </a>
                  <a href="mailto:sahilsharma74100@gmail.com" className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors">
                    <Mail size={18} />
                    <span>sahilsharma74100@gmail.com</span>
                  </a>
                </div>

                <form className="space-y-4">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <input type="email" placeholder="Your Email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <input type="tel" placeholder="Your Phone" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <textarea placeholder="I am interested in this property..." rows="3" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"></textarea>
                  <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-colors shadow-lg hover:shadow-xl hover:shadow-blue-500/30">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
