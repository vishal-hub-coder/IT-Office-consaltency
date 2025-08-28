import React from "react";

const Contact = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-4"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1521790361543-f645cf042ec4?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="backdrop-blur-md bg-white/30 shadow-xl rounded-2xl p-8 max-w-3xl w-full border border-white/40">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-white mb-4 drop-shadow-lg">
          Get In Touch
        </h2>
        <p className="text-center text-white/90 mb-8">
          We'd love to hear from you! Please fill out the form below.
        </p>

        {/* Form */}
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-white font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-white/50 bg-white/20 text-white placeholder-white/70 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-white font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-white/50 bg-white/20 text-white placeholder-white/70 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-white font-medium mb-2">
              Subject
            </label>
            <input
              type="text"
              placeholder="Enter subject"
              className="w-full border border-white/50 bg-white/20 text-white placeholder-white/70 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-white font-medium mb-2">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full border border-white/50 bg-white/20 text-white placeholder-white/70 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-600 transition duration-300 shadow-lg"
            >
              Send Message
            </button>
          </div>
        </form>

        {/* Contact Info */}
     <div className="mt-10 text-center text-white">
  <p className="mb-2 font-semibold tracking-wide">
     123 Business Street, Mumbai, India
  </p>
  <p className="mb-2 font-semibold tracking-wide">
     +91 98765 43210
  </p>
  <p className="font-semibold tracking-wide">
    V-Solutioninfo@company.com
  </p>
</div>

      </div>
    </div>
  );
};

export default Contact;
