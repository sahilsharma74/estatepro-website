"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Square, Heart, Trash2, ImageOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/utils/formatters";

import { useProperties } from "@/context/PropertyContext";
import { useAuth } from "@/context/AuthContext";

export default function PropertyCard({ property }) {
  const { user } = useAuth();
  const { deleteProperty, updateProperty } = useProperties();
  const [imgSrc, setImgSrc] = useState(property.image || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80");
  const [isFavorited, setIsFavorited] = useState(false);

  const isOwner = user && (user.id === property.ownerId || user.role === "admin");

  const handleRemoveImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm("Remove property image?")) {
      updateProperty(property.id, { image: "" });
      setImgSrc("https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80");
    }
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    deleteProperty(property.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={imgSrc}
          alt={property.title}
          onError={() => setImgSrc("https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80")}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs tracking-wider uppercase font-medium text-gray-900 shadow-sm">
            {property.type}
          </div>
          <div className={`px-3 py-1 rounded-full text-xs tracking-wider uppercase font-bold shadow-sm ${property.status === "For Sale" ? "bg-blue-600 text-white" :
            property.status === "For Rent" ? "bg-green-600 text-white" : "bg-red-600 text-white"
            }`}>
            {property.status || "For Sale"}
          </div>
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsFavorited(!isFavorited);
            }}
            className={`p-2 backdrop-blur-sm rounded-full transition-all shadow-sm ${isFavorited ? "bg-red-500 text-white" : "bg-white/70 text-gray-500 hover:text-red-500 hover:bg-white"
              }`}
          >
            <Heart size={18} fill={isFavorited ? "currentColor" : "none"} />
          </button>
          {isOwner && (
            <>
              <button
                onClick={handleRemoveImage}
                title="Remove Image"
                className="p-2 bg-white/70 hover:bg-white backdrop-blur-sm rounded-full text-gray-500 hover:text-orange-500 transition-colors shadow-sm"
              >
                <ImageOff size={18} />
              </button>
              <button
                onClick={handleDelete}
                title="Delete Property"
                className="p-2 bg-red-500/80 hover:bg-red-600 backdrop-blur-sm rounded-full text-white transition-colors shadow-sm"
              >
                <Trash2 size={18} />
              </button>
            </>
          )}
        </div>
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-lg text-white font-bold text-lg">
          {formatPrice(property.price)}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center text-gray-500 text-sm mb-2">
          <MapPin size={16} className="mr-1" />
          {property.location}
        </div>
        <h3 className="text-2xl font-serif text-gray-900 mb-4 line-clamp-1">
          {property.title}
        </h3>

        <div className="grid grid-cols-3 gap-4 border-y border-gray-100 py-4 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Bed size={18} className="text-gray-400" />
            <span className="font-medium">{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Bath size={18} className="text-gray-400" />
            <span className="font-medium">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Square size={18} className="text-gray-400" />
            <span className="font-medium">{property.sqft} sqft</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
              <img src="https://i.pravatar.cc/150?img=68" alt="Agent" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Sahil Sharma</p>
              <p className="text-xs text-gray-500">Real Estate Consultant</p>
            </div>
          </div>
          <Link href={`/property/${property.id}`} className="bg-gray-100 hover:bg-gray-900 hover:text-white text-gray-900 px-5 py-2.5 rounded-full text-sm font-medium tracking-wide uppercase transition-colors">
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
