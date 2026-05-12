"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How do you select properties for your portfolio?",
      answer: "We employ a rigorous selection process, evaluating properties based on location, architectural significance, build quality, and investment potential. Only homes meeting our strict criteria for luxury and refinement make it into our exclusive portfolio."
    },
    {
      question: "What makes your service different from traditional agencies?",
      answer: "Aurelian offers a bespoke, concierge-level service. We don't just sell homes; we curate lifestyles. Our team provides end-to-end support, from initial consultation to post-purchase design and management."
    },
    {
      question: "Do you offer international property investments?",
      answer: "Yes, we have a global network of partners and feature exclusive listings in major luxury markets worldwide, including Paris, Dubai, New York, and Tokyo."
    },
    {
      question: "How can I schedule a private viewing?",
      answer: "Private viewings can be arranged by contacting our dedicated concierge team via the inquiry form on any property listing, or by calling our global office directly."
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">Everything you need to know about our services and process.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === index ? "bg-white shadow-md" : "bg-transparent"
              }`}
            >
              <button
                className="w-full px-6 py-6 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="text-xl font-medium text-gray-900">{faq.question}</span>
                <ChevronDown 
                  className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${
                    openIndex === index ? "transform rotate-180" : ""
                  }`}
                />
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
