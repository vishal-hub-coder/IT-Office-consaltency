import React from "react";

import ServiceIcon1 from "../../assets/services1.jpg";
import ServiceIcon2 from "../../assets/services1.jpg";
import ServiceIcon3 from "../../assets/services1.jpg";
import ServiceIcon4 from "../../assets/services1.jpg";
import Bgimage from "../../assets/bgimages.jpg";
import VideoAd from "../../assets/video.mp4";

const services = [
  {
    title: "Web Development",
    description: "Modern and responsive websites using the latest technologies.",
    icon: ServiceIcon1,
  },
  {
    title: "Mobile Apps",
    description: "Cross-platform mobile applications for iOS and Android.",
    icon: ServiceIcon2,
  },
  {
    title: "Cyber Security",
    description: "Protect your business with top-notch cybersecurity solutions.",
    icon: ServiceIcon3,
  },
  {
    title: "Business Consultancy",
    description: "Expert IT consultancy to help your business grow.",
    icon: ServiceIcon4,
  },
];

const Services = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${Bgimage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      {/* Overlay for readability */}
      <div className="bg-black bg-opacity-40 min-h-screen text-gray-100">
        {/* Hero */}
        <header className="py-20 px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-white">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200">
            Explore the range of services we provide to help your business succeed.
          </p>
        </header>

        {/* Services + Right-side Video */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Services Left Side */}
            <div className="md:col-span-2 grid gap-12 md:grid-cols-2">
              {services.map((service, i) => (
                <div
                  key={i}
                  className="bg-white bg-opacity-90 rounded-2xl p-8 text-center shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-[0_0_25px_0_rgba(59,130,246,0.7)]"
                >
                  <div className="w-full h-48 md:h-56 mb-6 overflow-hidden rounded-xl">
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <h3 className="text-2xl font-semibold mb-2 text-gray-800">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>

            {/* Right Side Video / Advertisement */}
            <div className="md:col-span-1 flex items-center justify-center">
              <div className="bg-indigo-600 bg-opacity-90 text-white rounded-2xl p-6 flex flex-col items-center justify-center shadow-2xl">
                <h3 className="text-3xl font-bold mb-4 text-center">Advertisement</h3>

                <video
                  className="rounded-lg mb-6 w-full h-[400px] object-cover"
                  src={VideoAd}
                  controls
                  autoPlay
                  loop
                  muted
                >
                  Your browser does not support the video tag.
                </video>

                <button className="bg-white text-indigo-700 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 text-white py-20 px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Want to Work With Us?</h2>
          <p className="mb-8 text-lg md:text-xl">
            Let's create something extraordinary together. Reach out today!
          </p>
          <a
            href="/contact"
            className="bg-white text-indigo-700 px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition"
          >
            Contact Us
          </a>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 py-8 text-center">
          <p>© {new Date().getFullYear()} V-Solution InfoTech. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Services;
