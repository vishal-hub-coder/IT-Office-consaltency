import React from "react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Web Development",
    description:
      "We build modern, responsive, and SEO-friendly websites to boost your online presence.",
    icon: "🌐",
  },
  {
    title: "IT Consultancy",
    description:
      "Get expert IT consulting services to optimize your business operations and strategies.",
    icon: "💼",
  },
  {
    title: "Mobile Application",
    description:
      "Custom iOS and Android apps designed for performance, security, and user experience.",
    icon: "📱",
  },
  {
    title: "Cyber Security",
    description:
      "Protect your digital assets with advanced cybersecurity solutions and audits.",
    icon: "🔐",
  },
];

export default function WebPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Your Trusted IT Partner
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          We provide Web Development, IT Consultancy, Mobile Application, and
          Cyber Security services to help your business thrive in the digital
          world.
        </p>
      </header>

      {/* Services Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Core Services
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Elevate Your Business?</h2>
        <p className="mb-6">
          Let’s build something amazing together. Get in touch with our experts
          today.
        </p>
        <Link to="/contact">
                <button className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition">
          Contact Us
        </button>
        </Link>

      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© {new Date().getFullYear()} V-Solution InfoTech. All rights reserved.</p>
      </footer>
    </div>
  );
}
