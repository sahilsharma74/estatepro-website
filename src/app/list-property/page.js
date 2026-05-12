"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useProperties } from "@/context/PropertyContext";
import { useRouter } from "next/navigation";

export default function ListProperty() {
  const { addProperty } = useProperties();
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    location: "",
    type: "",
    status: "For Sale",
    imageUrl: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProperty = {
      ...formData,
      price: Number(formData.price),
      image: formData.imageUrl, // Map imageUrl to image property
    };
    addProperty(newProperty);
    alert("Property listed successfully!");
    router.push("/#properties");
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-grow pt-32 pb-20 container mx-auto px-4 md:px-6 flex justify-center">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 w-full max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-serif text-gray-900 mb-8 text-center">List Your Property</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white text-black placeholder-gray-500" placeholder="e.g. Modern Luxury Villa" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹)</label>
                <input type="number" name="price" value={formData.price} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white text-black placeholder-gray-500" placeholder="e.g. 50,00,000" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                <select name="type" value={formData.type} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 cursor-pointer bg-white text-black">
                  <option value="" className="bg-white text-black">Select Type</option>
                  <option value="Apartment" className="bg-white text-black">Apartment</option>
                  <option value="Villa" className="bg-white text-black">Villa</option>
                  <option value="Building" className="bg-white text-black">Building</option>
                  <option value="Land" className="bg-white text-black">Land</option>
                  <option value="Office" className="bg-white text-black">Office</option>
                  <option value="Shop" className="bg-white text-black">Shop</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Status</label>
                <select name="status" value={formData.status} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 cursor-pointer bg-white text-black">
                  <option value="For Sale" className="bg-white text-black">For Sale</option>
                  <option value="For Rent" className="bg-white text-black">For Rent</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input type="text" name="location" value={formData.location} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white text-black placeholder-gray-500" placeholder="e.g. Beverly Hills, CA" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
              <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white text-black placeholder-gray-500 mb-4" placeholder="https://example.com/image.jpg" />
              
              {formData.imageUrl && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Image Preview</p>
                  <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-gray-100 shadow-inner bg-gray-50">
                    <img 
                      src={formData.imageUrl} 
                      alt="Property Preview" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80";
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
            <button type="submit" className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-colors shadow-lg cursor-pointer text-lg tracking-wide">
              Submit Listing
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </main>
  );
}
