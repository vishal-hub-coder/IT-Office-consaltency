import React from "react";
import MissionImg from "../../assets/mission.jpg";

const Mission = () => {
  return (
    <div
      className="bg-gray-900 bg-cover bg-center bg-no-repeat min-h-screen flex flex-col items-center justify-center px-6 py-16 relative"
      style={{ backgroundImage: `url(${MissionImg})` }}
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      <div className="relative max-w-6xl w-full text-center text-white">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-red-400 mb-6">
          Our Mission
        </h2>
        <p className="text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto">
          At <span className="font-semibold">V-Solution InfoTech</span>, our
          mission is to empower businesses with innovative IT solutions and
          consultancy services that foster digital growth, improve efficiency,
          and create lasting impact. We strive to be a trusted partner in driving
          technological transformation and success for our clients worldwide.
        </p>

        {/* Mission Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-#2e1b1b bg-opacity-90 shadow-lg rounded-2xl p-6 
            transition-all duration-500 delay-100 hover:bg-red-500 hover:text-white hover:scale-105">
            <h3 className="text-xl font-semibold mb-3">
              💡 Innovation
            </h3>
            <p>
              We aim to bring cutting-edge solutions that help businesses stay
              ahead in a rapidly evolving digital landscape.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-#311d1d bg-opacity-90 shadow-lg rounded-2xl p-6 
            transition-all duration-500 delay-100 hover:bg-green-500 hover:text-white hover:scale-105">
            <h3 className="text-xl font-semibold mb-3">
              🤝 Client Success
            </h3>
            <p>
              Our mission is centered around client success, ensuring that every
              project delivers measurable value and sustainable growth.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-hsl(0, 28%, 13%) bg-opacity-90 shadow-lg rounded-2xl p-6 
            transition-all duration-500 delay-100 hover:bg-blue-500 hover:text-white hover:scale-105">
            <h3 className="text-xl font-semibold mb-3">
              🌍 Impact
            </h3>
            <p>
              We are committed to making a positive global impact by leveraging
              technology to solve real-world challenges.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12">
          <button className="px-6 py-3 bg-red-500 text-white font-medium rounded-lg shadow-md 
            hover:bg-#2c2424-600 transition duration-300">
            Join Our Journey
          </button>
        </div>
      </div>
    </div>
  );
};

export default Mission;
