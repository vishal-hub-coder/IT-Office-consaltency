import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home.jsx";

import Contact from "./pages/Contact.jsx";
import Portfolio from "./pages/portfolio/Portfolio.jsx";
import Blog from "./pages/Blog.jsx"
import ApplyForm from "./pages/ApplyForm.jsx";
import About from "./pages/AboutPage/About.jsx";
import Mission from "./pages/AboutPage/Mission.jsx";
import Vision from "./pages/AboutPage/Vision.jsx";
import OurTeam from "./pages/AboutPage/OurTeam.jsx";
import Services from "./pages/services/Services.jsx";
import WebPage from "./pages/services/WebPage.jsx";
import TestimonialsCarousel from "./pages/portfolio/TestimonialsCarousel.jsx";
import Careers from "./pages/career/Careers.jsx";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/portfolio" element={<Portfolio/>} />
        <Route path="/career" element={<Careers/>}/>
        <Route path="/blog" element={<Blog/>}/>
        <Route path="/apply-form" element={<ApplyForm/>}/>

        {/* About Section */}
        <Route path="/mission" element={<Mission/>}/>
        <Route path="/vision" element={<Vision/>}/>
        <Route path="/our-team" element={<OurTeam/>}/>

        {/* Services section */}
        <Route path="web-dev" element={<WebPage/>}/>
        <Route path="/testiminal" element={<TestimonialsCarousel/>}/>
        
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
