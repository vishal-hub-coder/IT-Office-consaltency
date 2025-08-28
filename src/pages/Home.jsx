import React, { useState, useEffect } from "react";
import BackgroundImage from "../assets/MainBGImage.jpg";
import ChatBot from "../components/ChatBot";
import { Link } from "react-router-dom";

const Home = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [userName, setUserName] = useState("");

useEffect(() => {
  const savedName = localStorage.getItem("userName");
  if (savedName) {
    setUserName(savedName);
    return;
  }

  const timer = setTimeout(() => setShowLogin(true), 5000);
  return () => clearTimeout(timer);
}, []);



  const handleLogin = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const mobile = e.target.mobile.value;

    if (!name || !email || !password || !mobile) return;

    localStorage.setItem("userName", name);
    setUserName(name);
    setShowLogin(false);
    console.log("Name ",name);
    console.log(showLogin);
    
    
  };

  return (
    <div className="relative min-h-screen bg-gray-100">
      {/* Navbar */}
      {/* <nav className="flex justify-start items-center px-8 py-4 shadow-md bg-[#210546af] fixed w-full z-40 gap-3">
        <Link to="/" className="text-2xl font-bold text-red-600 cursor-pointer">
          V-Solution
        </Link>
        {userName && (
          <span className="text-sm text-white bg-blue-600 px-2 py-1 rounded-full shadow">
            {userName}
          </span>
        )}
      </nav> */}

      {/* Hero Section */}
      <div className="relative flex flex-col md:flex-row items-center justify-between px-10 bg-gray-100 pt-20 h-screen">
        {/* Left Content Section */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-snug">
            Empowering Businesses with <br />
            <span className="text-blue-600">Innovative IT Solutions</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-lg mx-auto md:mx-0">
            V Solution Company helps you transform ideas into reality with cutting-edge 
            technology, scalable software, and digital innovation.
          </p>

          <div className="mt-8 flex justify-center md:justify-start gap-4">
            <Link to="/services">
              <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow hover:bg-blue-700 transition">
                Get Started
              </button>
            </Link>
            <button className="px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="mt-10 md:mt-0 w-full md:w-[500px] h-[500px] rounded-2xl overflow-hidden shadow-lg mx-auto md:mx-0">
          <img
            src={BackgroundImage}
            alt="Main Background"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Welcome Section */}
      <section className="py-20 bg-gray-50">
        <h1 className="text-4xl md:text-5xl text-center font-bold text-gray-800">
          Welcome to V-Solution
        </h1>
        <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto text-lg">
          Discover how our IT solutions can accelerate your business growth with efficiency and innovation.
        </p>
      </section>

      {/* Chatbot */}
      <ChatBot />

      {/* Login Form */}
      {showLogin && !userName && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-10 w-96 relative">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Login</h2>
            <form className="flex flex-col gap-4" onSubmit={handleLogin}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="mobile"
                placeholder="Mobile No"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold shadow hover:bg-blue-700 transition mt-2"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
