import Image from "next/image";

export default function Blog() {
  const posts = [
    {
      title: "The Future of Sustainable Luxury Real Estate",
      category: "Architecture",
      date: "Oct 12, 2023",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Interior Design Trends for Modern Penthouses",
      category: "Design",
      date: "Sep 28, 2023",
      image: "https://images.unsplash.com/photo-1600607687931-ce8e0026e471?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Investing in European Coastal Properties",
      category: "Market Insights",
      date: "Sep 15, 2023",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">Our Latest Blog & Articles</h2>
            <p className="text-lg text-gray-600">
              Insights, trends, and inspiration from the world of luxury real estate.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <button className="text-gray-900 font-medium hover:text-gray-600 transition-colors uppercase tracking-wide text-sm border-b border-gray-900 pb-1">
              View All Articles
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${post.image}')` }}
                />
              </div>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-sm font-medium text-gray-900 uppercase tracking-wide">{post.category}</span>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-sm text-gray-500">{post.date}</span>
              </div>
              <h3 className="text-2xl font-serif text-gray-900 leading-tight group-hover:text-gray-600 transition-colors">
                {post.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
