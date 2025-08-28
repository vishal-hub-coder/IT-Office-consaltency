import React, { useState } from "react";
import TeamBg from "../../assets/ourteam.jpg";
import vishal from "../../assets/vishal.jpg";
const teamMembers = [
  {
    name: "Vishal Chaubey",
    role: "Founder & CEO",
    email: "chuabeyvishal9918@gmail.com",
    about: "Visionary leader driving innovation at V-Solution InfoTech.",
    image: vishal,
  },
  {
    name: "Aarav Sharma",
    role: "Lead Developer",
    email: "aarav@vsolution.com",
    about: "Expert in full-stack development and scalable architecture.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Priya Singh",
    role: "UI/UX Designer",
    email: "priya@vsolution.com",
    about: "Creative designer with a passion for user-friendly interfaces.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rahul Mehta",
    role: "Project Manager",
    email: "rahul@vsolution.com",
    about: "Experienced project manager ensuring smooth delivery.",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
  },
];

const OurTeam = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <div
      className="bg-gray-900 bg-cover bg-center bg-no-repeat min-h-screen flex flex-col items-center justify-center px-6 py-16 relative"
      style={{ backgroundImage: `url(${TeamBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>

      <div className="relative max-w-6xl w-full text-center text-white">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-6">
          Meet Our Team
        </h2>
        <p className="text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto">
          At <span className="font-semibold">V-Solution InfoTech</span>, our strength lies in our people.
          Passionate, creative, and driven individuals working together to bring innovation to life.
        </p>

        {/* Team Members */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-90 shadow-lg rounded-2xl p-6 flex flex-col items-center text-gray-900 transform hover:scale-105 hover:bg-blue-500 hover:text-white transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedMember(member)}
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-28 h-28 rounded-full border-4 border-blue-400 mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-sm font-medium">{member.role}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12">
          <button className="px-6 py-3 bg-blue-500 text-white font-medium rounded-lg shadow-md hover:bg-blue-600 transition duration-300">
            Join Our Team
          </button>
        </div>
      </div>

      {/* Bottom Slide Profile Modal */}
     {selectedMember && (
  <div
    className="fixed inset-0 flex items-end justify-center bg-black bg-opacity-50 z-50"
    onClick={() => setSelectedMember(null)} // clicking anywhere closes
  >
    <div
      className="bg-white rounded-t-3xl w-full max-w-lg p-6 animate-slide-up relative"
      onClick={(e) => e.stopPropagation()} // prevent modal from closing when clicked inside
    >
      {/* Close Button */}
      <div className="flex justify-end">
        <button
          onClick={() => setSelectedMember(null)}
          className="text-gray-600 text-2xl hover:text-red-500"
        >
          &times;
        </button>
      </div>

      <div className="flex flex-col items-center text-center">
        <img
          src={selectedMember.image}
          alt={selectedMember.name}
          className="w-28 h-28 rounded-full border-4 border-blue-500 mb-4 object-cover"
        />
        <h3 className="text-2xl font-bold text-gray-800">
          {selectedMember.name}
        </h3>
        <p className="text-blue-600 font-medium">{selectedMember.role}</p>
        <p className="text-gray-600 mt-2">{selectedMember.email}</p>
        <p className="text-gray-700 mt-4">{selectedMember.about}</p>
      </div>
    </div>
  </div>
)}


      {/* Animation */}
      <style>{`
        .animate-slide-up {
          animation: slideUp 0.4s ease-out;
        }
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default OurTeam;
