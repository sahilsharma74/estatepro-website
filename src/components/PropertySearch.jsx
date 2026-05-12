"use client";

import { useState } from "react";
import { Search, MapPin, Home, IndianRupee, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PropertySearch({ onSearch }) {
  const router = useRouter();
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    price: ""
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (onSearch) {
        await onSearch(filters);
      } else {
        const query = new URLSearchParams();
        if (filters.location) query.append("location", filters.location);
        if (filters.type) query.append("type", filters.type);
        if (filters.price) query.append("price", filters.price);
        router.push(`/?${query.toString()}#properties`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-full shadow-2xl w-full">
      <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-4">
        
        <div className="flex-1 w-full flex items-center bg-gray-50 border border-gray-100 rounded-xl md:rounded-full px-4 py-3 hover:border-gray-300 transition-colors">
          <MapPin className="text-gray-400 mr-3" size={20} />
          <input
            type="text"
            name="location"
            placeholder="Location, neighborhood, city"
            className="w-full bg-white outline-none text-black placeholder:text-gray-500"
            value={filters.location}
            onChange={handleChange}
          />
        </div>

        <div className="flex-1 w-full flex items-center bg-gray-50 border border-gray-100 rounded-xl md:rounded-full px-4 py-3 hover:border-gray-300 transition-colors">
          <Home className="text-gray-400 mr-3" size={20} />
          <select
            name="type"
            className="w-full bg-white outline-none text-black appearance-none cursor-pointer"
            value={filters.type}
            onChange={handleChange}
          >
            <option value="" className="bg-white text-black">Property Type</option>
            <option value="Apartment" className="bg-white text-black">Apartment</option>
            <option value="Villa" className="bg-white text-black">Villa</option>
            <option value="Building" className="bg-white text-black">Building</option>
            <option value="Land" className="bg-white text-black">Land</option>
            <option value="Office" className="bg-white text-black">Office</option>
            <option value="Shop" className="bg-white text-black">Shop</option>
          </select>
        </div>

        <div className="flex-1 w-full flex items-center bg-gray-50 border border-gray-100 rounded-xl md:rounded-full px-4 py-3 hover:border-gray-300 transition-colors">
          <IndianRupee className="text-gray-400 mr-3" size={20} />
          <select
            name="price"
            className="w-full bg-white outline-none text-black appearance-none cursor-pointer"
            value={filters.price}
            onChange={handleChange}
          >
            <option value="" className="bg-white text-black">Price Range</option>
            <option value="0-1000000" className="bg-white text-black">Up to ₹10,00,000</option>
            <option value="1000000-3000000" className="bg-white text-black">₹10,00,000 - ₹30,00,000</option>
            <option value="3000000-5000000" className="bg-white text-black">₹30,00,000 - ₹50,00,000</option>
            <option value="5000000+" className="bg-white text-black">₹50,00,000+</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto bg-gray-900 hover:bg-gray-800 disabled:bg-gray-700 text-white px-8 py-3.5 rounded-xl md:rounded-full font-medium tracking-wide uppercase flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
        >
          {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Search size={20} />}
          <span>{isLoading ? "Searching..." : "Search"}</span>
        </button>
      </form>
    </div>
  );
}
