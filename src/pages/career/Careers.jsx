import React from "react";
import Career from "../../assets/career.jpg";
import { Link } from "react-router-dom";

const Careers = () => {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      location: "Remote",
      type: "Full-time",
      description:
        "We are looking for a skilled React developer to join our frontend team. You'll build modern, responsive UIs and collaborate with designers & backend engineers.",
      skills: ["React.js", "Tailwind CSS", "JavaScript", "REST APIs"],
    },
    {
      id: 2,
      title: "Backend Developer",
      location: "Bangalore, India",
      type: "Full-time",
      description:
        "Work on Node.js and MongoDB APIs, building scalable backend systems to support high-performance web applications.",
      skills: ["Node.js", "Express.js", "MongoDB", "API Design"],
    },
    {
      id: 3,
      title: "UI/UX Designer",
      location: "Remote",
      type: "Contract",
      description:
        "Design intuitive, beautiful, and user-friendly experiences for our digital products.",
      skills: ["Figma", "Wireframing", "Prototyping", "User Research"],
    },
  ];

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${Career})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h1 className="text-5xl font-extrabold text-white mb-4 tracking-wide">
            Careers at V-Solution
          </h1>
          <p className="text-lg text-gray-200">
            🚀 Be part of a fast-growing tech company. Work with great minds,
            build meaningful products, and grow your career with us.
          </p>
        </div>

        {/* Job Listings */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white/90 backdrop-blur-md shadow-lg rounded-2xl p-6 hover:shadow-2xl transition border border-gray-100"
            >
              <h2 className="text-2xl font-semibold text-gray-900">
                {job.title}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                📍 {job.location} • {job.type}
              </p>
              <p className="text-gray-700 mt-4">{job.description}</p>

              {/* Skills Section */}
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-800 mb-2">
                  Required Skills:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Apply Button */}
              <Link to="/apply-form">
                <button className="mt-6 w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                  Apply Now
                </button>
              </Link>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-200">
          <p>
            Didn't find a role that suits you? Send us your resume at{" "}
            <span className="text-blue-400 font-medium">
              careers@vsolution.com
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Careers;
