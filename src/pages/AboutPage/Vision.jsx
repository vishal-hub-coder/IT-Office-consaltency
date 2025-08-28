import React from "react";
import VisionImg from "../../assets/vision.jpg"; // Add your vision image in assets

const Vision = () => {
  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat min-h-screen flex flex-col items-center justify-center px-6 py-16"
      style={{ backgroundImage: `url(${VisionImg})` }}
    >
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>

      <div className="relative max-w-6xl w-full text-center text-white">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 mb-6 drop-shadow-lg">
          Our Vision
        </h2>
        <p className="text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto text-gray-200">
          At <span className="font-semibold text-blue-300">V-Solution InfoTech</span>, 
          our vision is to be a global leader in technology and innovation,
          pioneering digital solutions that inspire progress, empower people,
          and shape the future of businesses across industries.
        </p>

        {/* Vision Cards */}
        <div className="grid md:grid-cols-3 gap-10 px-4">
          {/* Card 1 */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl p-8 hover:scale-105 hover:shadow-blue-500/40 transition-all duration-500">
            <div className="text-4xl mb-3">🚀</div>
            <h3 className="text-2xl font-semibold mb-3 text-blue-300">Growth</h3>
            <p className="text-gray-200">
              We envision continuous growth by creating scalable and sustainable
              solutions for enterprises worldwide.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl p-8 hover:scale-105 hover:shadow-cyan-400/40 transition-all duration-500 delay-100">
            <div className="text-4xl mb-3">💡</div>
            <h3 className="text-2xl font-semibold mb-3 text-cyan-300">Innovation</h3>
            <p className="text-gray-200">
              Our vision is to drive innovation that inspires change and sets
              new benchmarks in the IT industry.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl p-8 hover:scale-105 hover:shadow-purple-400/40 transition-all duration-500 delay-200">
            <div className="text-4xl mb-3">🌍</div>
            <h3 className="text-2xl font-semibold mb-3 text-purple-300">Global Reach</h3>
            <p className="text-gray-200">
              We aim to expand globally, impacting lives and businesses through
              advanced technology and smart solutions.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:shadow-blue-500/50 hover:scale-105 transition-transform duration-300">
            Be Part of Our Vision
          </button>
        </div>
      </div>
    </div>
  );
};

export default Vision;
