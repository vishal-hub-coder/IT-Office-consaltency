import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOen, setServicesOen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [career, setCareer] = useState(false);
  const [blog, setBlog] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-[#210546af]">

      <div className="text-2xl font-bold text-red-600 cursor-pointer">
        <Link to="/">
        
        V-Solution
        </Link>
      </div>


      <ul className="hidden md:flex gap-8 text-gray-100 font-medium relative">
        <Link to={`/`}>
          <li className="hover:text-red-400 cursor-pointer transition duration-300">
            Home
          </li>
        </Link>


        <div
          className="relative"
          onMouseEnter={() => setAboutOpen(true)}
          onMouseLeave={() => setAboutOpen(false)}
        >
          <Link to={`about`}>
            <li className="hover:text-red-400 cursor-pointer transition duration-300">
              About
            </li>
          </Link>


          {aboutOpen && (
            <div className="absolute left-0 top-10 bg-white shadow-lg rounded-lg p-4 w-48 text-gray-700 z-50">
              <ul className="flex flex-col gap-3">
                <Link to="/mission">
                  <li className="hover:text-red-600 transition">Mission</li>
                </Link>
                <Link to="/vision">
                  <li className="hover:text-red-600 transition">Vision</li>
                </Link>
                <Link to="/our-team">
                  <li className="hover:text-red-600 transition">Our Team</li>
                </Link>
              </ul>
            </div>
          )}
        </div>


        <div className="relative" onMouseEnter={() => setServicesOen(true)} onMouseLeave={() => setServicesOen(false)}>
          <Link to={`/services`}>
            <li className="hover:text-red-400 cursor-pointer transition duration-300">
              Services
            </li>

          </Link>

          {servicesOen && (
            <div className="absolute left-0 top-10 bg-white shadow-lg rounded-lg p-4 w-48 text-gray-700 z-50 ">
              <ul className="flex flex-col gap-3 ">
                <Link to={`web-dev`}><li className="hover:text-red-600 transition">Web Development</li></Link>
                <Link to={`web-dev`}><li className="hover:text-red-600 transition">IT Consaltancy</li></Link>
                <Link to={`web-dev`}><li className="hover:text-red-600 transition">Mobile App</li></Link>
                <Link to={`web-dev`}><li className="hover:text-red-600 transition">Cyber Security</li></Link>
              </ul>

            </div>
          )}


        </div>



        <div className="relative" onMouseEnter={() => setPortfolioOpen(true)} onMouseLeave={() => setPortfolioOpen(false)}>


          <Link to={`portfolio`}>
            <li className="hover:text-red-400 cursor-pointer transition duration-300">
              Portfolio
            </li>
          </Link>

          {portfolioOpen && (
            <div className="absolute left-0 top-10 bg-white shadow-lg rounded-lg p-4 w-48 text-gray-700 z-50">
              <ul className="flex flex-col gap-3">
                <Link to={`project1`}><li className="hover:text-red-600 transition">Project-1</li></Link>
                <Link to={`project2`}><li className="hover:text-red-600 transition">Project-2</li></Link>
                <Link to={`project3`}><li className="hover:text-red-600 transition">Project-3</li></Link>
                <Link to={`project4`}><li className="hover:text-red-600 transition">Project-4</li></Link>
                <Link to={`project5`}><li className="hover:text-red-600 transition">Project-5</li></Link>
              </ul>
            </div>
          )}
        </div>

        <div
          className="relative"
          onMouseEnter={() => setCareer(true)}
          onMouseLeave={() => setCareer(false)}
        >
          <Link to={`/career`}>
            <li className="hover:text-red-400 cursor-pointer transition duration-300">
              Career
            </li>
          </Link>

          {career && (
            <div className="absolute left-0 top-10 bg-white shadow-lg rounded-lg p-4 w-48 text-gray-700 z-50">
              <ul className="flex flex-col gap-3">
                <Link to="/career/jobs">
                  <li className="hover:text-red-600 transition">Job Listing</li>
                </Link>

                <button className="bg-[#f58686] text-white text-sm font-medium w-20 py-1 rounded-md hover:bg-red-500 transition duration-300 shadow-sm">
                  <Link to="/apply-form"> Apply Now</Link>
                 
                </button>



              </ul>
            </div>
          )}
        </div>




        <div className="relative" onMouseEnter={() => setBlog(true)} onMouseLeave={()=>(setBlog(false))}>


          <Link to={`blog`}>
            <li className="hover:text-red-400 cursor-pointer transition duration-300">
              Blog
            </li>
          </Link>

          {blog && (
            <div className="absolute left-0 top-10 bg-white shadow-lg rounded-lg p-4 w-48 text-gray-700 z-50">
              <ul className="flex flex-col gap-3">

                <Link to="/i-news"><li>Insigth/News</li></Link>
                <Link to="/seo-actions"><li>SEO Actions</li></Link>

              </ul>

            </div>
          )}
        </div>

        <Link to={`contact`}>
          <li className="hover:text-red-400 cursor-pointer transition duration-300">
            Contact
          </li>
        </Link>
      </ul>



      {/* Mobile Menu Button */}
     {/* Mobile Menu Button */}
<div 
  className="md:hidden text-gray-100 cursor-pointer text-2xl"
  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
>
  {mobileMenuOpen ? "✕" : "☰"}
</div>
{/* Mobile Menu */}
{mobileMenuOpen && (
  <ul className="flex flex-col gap-4 absolute top-16 left-0 w-full bg-[#210546] text-gray-100 p-4 md:hidden z-50">
    <Link to="/" onClick={() => setMobileMenuOpen(false)}>
      <li className="hover:text-red-400 cursor-pointer transition duration-300">Home</li>
    </Link>
    <Link to="/about" onClick={() => setMobileMenuOpen(false)}>
      <li className="hover:text-red-400 cursor-pointer transition duration-300">About</li>
    </Link>
    <Link to="/services" onClick={() => setMobileMenuOpen(false)}>
      <li className="hover:text-red-400 cursor-pointer transition duration-300">Services</li>
    </Link>
    <Link to="/portfolio" onClick={() => setMobileMenuOpen(false)}>
      <li className="hover:text-red-400 cursor-pointer transition duration-300">Portfolio</li>
    </Link>
    <Link to="/career" onClick={() => setMobileMenuOpen(false)}>
      <li className="hover:text-red-400 cursor-pointer transition duration-300">Career</li>
    </Link>
    <Link to="/blog" onClick={() => setMobileMenuOpen(false)}>
      <li className="hover:text-red-400 cursor-pointer transition duration-300">Blog</li>
    </Link>
    <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
      <li className="hover:text-red-400 cursor-pointer transition duration-300">Contact</li>
    </Link>
  </ul>
)}


    </nav>
  );
};

export default Navbar;
