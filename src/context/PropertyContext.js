"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { properties as initialProperties } from "@/data/properties";

import { useAuth } from "@/context/AuthContext";

const PropertyContext = createContext();

export const PropertyProvider = ({ children }) => {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Load from localStorage on mount
    const savedProperties = localStorage.getItem("aurelian_properties");
    if (savedProperties) {
      setProperties(JSON.parse(savedProperties));
    } else {
      // Add default metadata to initial properties for testing
      const defaultProps = initialProperties.map(p => ({
        ...p,
        ownerId: "admin_id",
        createdBy: "Admin",
        createdAt: new Date().toISOString(),
        status: "For Sale"
      }));
      setProperties(defaultProps);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    // Save to localStorage whenever properties change
    if (isInitialized) {
      localStorage.setItem("aurelian_properties", JSON.stringify(properties));
    }
  }, [properties, isInitialized]);

  const addProperty = (newProperty) => {
    const propertyWithId = {
      ...newProperty,
      id: Date.now().toString(),
      beds: newProperty.beds || 3,
      baths: newProperty.baths || 2,
      sqft: newProperty.sqft || 2000,
      description: newProperty.description || "A beautiful property listed on Aurelian.",
      ownerId: user?.id || "guest",
      createdBy: user?.name || "Guest",
      createdAt: new Date().toISOString(),
      status: "For Sale"
    };
    setProperties((prev) => [propertyWithId, ...prev]);
  };

  const deleteProperty = (id) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      setProperties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const updateProperty = (id, updatedData) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
    );
  };

  return (
    <PropertyContext.Provider value={{ properties, addProperty, deleteProperty, updateProperty, isInitialized }}>
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperties = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error("useProperties must be used within a PropertyProvider");
  }
  return context;
};
