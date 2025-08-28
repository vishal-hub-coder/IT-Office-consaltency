import React from "react";
import AboutImage from "../../assets/AboutImage.jpg";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Image */}
        <div className="flex justify-center">
          <img
            src={AboutImage}
            alt="About Us"
            className="rounded-2xl shadow-lg w-[90%] md:w-full"
          />
        </div>

        {/* Right Side - Content */}
        <div className="text-gray-800">
          <h2 className="text-4xl font-bold mb-6 text-red-500">About Us</h2>
          <p className="text-lg leading-relaxed mb-4">
            Welcome to <span className="font-semibold">V-Solution InfoTech</span>! 
            We are a passionate team of professionals dedicated to delivering 
            innovative IT solutions, consultancy, and digital services that 
            empower businesses to grow and thrive in today’s fast-paced world.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            With years of expertise in software development, web solutions, and 
            business consultancy, we ensure that every client receives tailored 
            strategies and impactful solutions that drive success.
          </p>
          
          <ul className="list-disc list-inside text-lg space-y-2 mb-6">
            <li>🔹 IT Consultancy & Business Solutions</li>
            <li>🔹 Web & Mobile Application Development</li>
            <li>🔹 Cloud & Digital Transformation</li>
            <li>🔹 Customer-Centric Approach</li>
          </ul>

          <button className="px-6 py-3 bg-red-500 text-white font-medium rounded-lg shadow-md hover:bg-red-600 transition duration-300">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
