import React, { useState } from "react";
import ServicesImag from "../assets/ServicesImage.jpg";

const ApplyForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    resume: null,
    message: "",
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === "file" ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted ✅", formData);
    alert("Your application has been submitted!");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-4"
      style={{
        backgroundImage: `url(${ServicesImag})`,
      }}
    >
      <div className="backdrop-blur-md bg-white/30 shadow-xl rounded-2xl p-8 max-w-2xl w-full border border-white/40">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-white mb-6 drop-shadow-lg">
          Apply Now
        </h2>
        <p className="text-center text-white/90 mb-8">
          Fill out the form below and join our team 🚀
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div>
            <label className="block text-white font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full border border-white/50 bg-white/20 text-white placeholder-white/70 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-white font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-white/50 bg-white/20 text-white placeholder-white/70 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your email"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-white font-medium mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full border border-white/50 bg-white/20 text-white placeholder-white/70 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your phone number"
            />
          </div>

          {/* Resume Upload */}
          <div>
            <label className="block text-white font-medium mb-2">
              Upload Resume
            </label>
            <div className="relative">
              <input
                type="file"
                name="resume"
                id="resume"
                onChange={handleChange}
                required
                className="hidden"
              />
              <label
                htmlFor="resume"
                className="cursor-pointer flex items-center justify-center px-4 py-2 border border-white/50 bg-white/20 text-white rounded-lg hover:bg-red-400/50 transition"
              >
                {formData.resume ? formData.resume.name : "Choose File"}
              </label>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-white font-medium mb-2">
              Message
            </label>
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-white/50 bg-white/20 text-white placeholder-white/70 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Write your message..."
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-500 text-white text-lg font-semibold py-3 rounded-lg hover:bg-red-600 transition-all duration-300 shadow-lg"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyForm;
