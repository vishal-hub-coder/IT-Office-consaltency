import React from "react";

const blogPosts = [
  {
    id: 1,
    title: "The Future of Consultancy in IT",
    date: "August 28, 2025",
    author: "Vishal Chaubey",
    image: "https://source.unsplash.com/800x400/?technology,office",
    excerpt:
      "Discover how IT consultancy is shaping the future of businesses with cloud, AI, and automation...",
  },
  {
    id: 2,
    title: "Top 5 Trends in Web Development",
    date: "August 20, 2025",
    author: "Team V-Solution",
    image: "https://source.unsplash.com/800x400/?coding,web",
    excerpt:
      "From React to AI-powered applications, web development is evolving faster than ever...",
  },
  {
    id: 3,
    title: "Why Cybersecurity Matters in 2025",
    date: "August 10, 2025",
    author: "Security Expert",
    image: "https://source.unsplash.com/800x400/?cybersecurity,hacking",
    excerpt:
      "As technology grows, so do cyber threats. Here’s how businesses can stay protected...",
  },
];

const Blog = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-10 px-5">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Our Blog
      </h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
          >
            <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
            <div className="p-5">
              <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-500 text-sm mb-2">
                {post.date} • {post.author}
              </p>
              <p className="text-gray-700 mb-4">{post.excerpt}</p>
              <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
