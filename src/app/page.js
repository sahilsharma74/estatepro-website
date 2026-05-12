"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PropertySearch from "@/components/PropertySearch";
import dynamic from "next/dynamic";
const PropertyCard = dynamic(() => import("@/components/PropertyCard"), { ssr: false });
import DiscoverSpaces from "@/components/DiscoverSpaces";
import Features from "@/components/Features";
import LifestyleStats from "@/components/LifestyleStats";
import FAQ from "@/components/FAQ";
import Blog from "@/components/Blog";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import { useProperties } from "@/context/PropertyContext";

function HomeContent() {
  const { properties: allProperties, isInitialized } = useProperties();
  const searchParams = useSearchParams();
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    if (!isInitialized) return;

    let filtered = [...allProperties];
    
    const location = searchParams.get("location");
    const type = searchParams.get("type");
    const price = searchParams.get("price");

    if (location) {
      filtered = filtered.filter(p => 
        p.location.toLowerCase().includes(location.toLowerCase()) ||
        p.title.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (type) {
      filtered = filtered.filter(p => p.type === type);
    }

    if (price) {
      const [minStr, maxStr] = price.split("-");
      const min = parseInt(minStr) || 0;
      
      if (maxStr) {
        const max = parseInt(maxStr);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
      } else if (price.includes("+")) {
        filtered = filtered.filter(p => p.price >= min);
      }
    }

    setProperties(filtered);
  }, [searchParams, allProperties, isInitialized]);

  if (!isInitialized) {
    return <div className="min-h-screen flex items-center justify-center">Loading properties...</div>;
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <Hero>
        <PropertySearch />
      </Hero>

      <DiscoverSpaces />

      <section className="py-24" id="properties">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">Explore Spaces to Call Home</h2>
              <p className="text-lg text-gray-600">
                Explore our hand-picked selection of premium properties across the country.
              </p>
            </div>
            <div className="mt-6 md:mt-0">
              <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                View All Properties →
              </button>
            </div>
          </div>

          {properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No properties found</h3>
              <p className="text-gray-600">Try adjusting your search criteria.</p>
              <button 
                onClick={() => window.location.href = '/'}
                className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-full font-medium cursor-pointer hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Features />
      <LifestyleStats />
      <FAQ />
      <Blog />
      <Newsletter />
      <Footer />
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}
