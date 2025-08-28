import React, { useRef } from "react";
import { Link } from "react-router-dom";
import Vishal from "../../assets/vishal.jpg";
import Office from "../../assets/office.jpg";
import Bussigness from "../../assets/bussigness.jpg";
import Cyber from "../../assets/cyber.jpg";
import Ecommerce from "../../assets/Ecommerce.jpg";
import BackgroundImage from "../../assets/backegorundImage.jpg";
import Video from "../../assets/video.mp4"

const projects = [
  {
    title: "E-Commerce Website",
    description: "A modern e-commerce platform with payment integration.",
    image: Ecommerce,
  },
  {
    title: "Mobile Banking App",
    description: "A secure and user-friendly mobile banking application.",
    image: Bussigness,
  },
  {
    title: "Cyber Security Dashboard",
    description: "Real-time monitoring and threat detection system.",
    image: Cyber,
  },
  {
    title: "Business Consultancy",
    description: "Smart IT consultancy solutions for growing businesses.",
    image: Office,
  },
];

const team = [
  {
    name: "Vishal Chaubey",
    role: "Founder & CEO",
    image: Vishal,
    about: "Visionary leader driving innovation at V-Solution InfoTech.",
  },
  {
    name: "Priya Sharma",
    role: "Lead Developer",
    image: "https://source.unsplash.com/200x200/?woman,developer",
    about: "Expert in full-stack development and cloud technologies.",
  },
  {
    name: "Rahul Verma",
    role: "Cybersecurity Specialist",
    image: "https://source.unsplash.com/200x200/?man,security",
    about: "Protecting businesses from evolving cyber threats.",
  },
  {
    name: "Anjali Gupta",
    role: "UI/UX Designer",
    image: "https://source.unsplash.com/200x200/?woman,designer",
    about: "Designs user-friendly and visually stunning interfaces.",
  },
];

const testimonials = [
  {
    name: "Arjun Mehta",
    feedback:
      "The team delivered our project ahead of schedule with top-notch quality. Highly recommended!",
    rating: 5,
    image: "https://source.unsplash.com/100x100/?man,client",
  },
  {
    name: "Sneha Kapoor",
    feedback:
      "Amazing experience! They built a secure mobile app that my customers love using every day.",
    rating: 5,
    image: "https://source.unsplash.com/100x100/?woman,client",
  },
  {
    name: "Rohit Agarwal",
    feedback:
      "Their cybersecurity services gave us peace of mind. Professional and reliable team!",
    rating: 4,
    image: "https://source.unsplash.com/100x100/?man,business",
  },
  {
    name: "Priya Singh",
    feedback:
      "Professional team, great UI/UX design, and excellent support throughout the project.",
    rating: 5,
    image: "https://source.unsplash.com/100x100/?woman,client2",
  },
];

const Portfolio = () => {
  const carouselRef = useRef(null);

  const scrollLeft = () => {
    carouselRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    carouselRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div
      style={{
        backgroundImage: `url(${BackgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      <div className="bg-black bg-opacity-40 min-h-screen text-gray-100 font-sans">
        {/* Hero */}
        <header className="py-24 px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 animate-fadeIn">
            Our Portfolio
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto animate-fadeIn delay-200">
            Explore our latest projects, innovative solutions, and talented team
            making it all possible.
          </p>
        </header>

        {/* Projects + Right-Side Advertisement */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Projects Left Side */}
            <div className="md:col-span-2 grid gap-12 md:grid-cols-2">
              {projects.map((project, i) => (
                <div
                  key={i}
                  className="bg-white bg-opacity-80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transform transition duration-500 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold mb-2 text-gray-800">
                      {project.title}
                    </h3>
                    <p className="text-gray-600">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Advertisement Right Side */}
      <div className="md:col-span-1 flex items-center justify-center">
  <div className="bg-indigo-600 text-white rounded-2xl h-[600px] p-6 flex flex-col items-center justify-center shadow-2xl">
    <h3 className="text-3xl font-bold mb-4 text-center">Advertisement</h3>

    {/* Video Ad */}
    <video
      className="rounded-lg mb-6 w-full h-[600px] object-cover"
      src={Video}
      controls
      autoPlay
      loop
      muted
    >
      Your browser does not support the video tag.
    </video>

    <button className="bg-white text-indigo-700 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition">
      Learn More
    </button>
  </div>
</div>



          </div>
        </section>

        {/* Team */}
        <section className="py-20 px-6 bg-black bg-opacity-20">
          <h2 className="text-4xl font-bold text-center mb-16">
            Meet Our Team
          </h2>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
            {team.map((member, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-indigo-500 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-800">
                  {member.name}
                </h3>
                <p className="text-indigo-600 font-medium">{member.role}</p>
                <p className="text-gray-600 mt-2">{member.about}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Carousel */}
        <section className="py-20 px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            What Our Clients Say
          </h2>
          <div className="relative max-w-6xl mx-auto">
            <div
              ref={carouselRef}
              className="flex gap-8 overflow-x-auto scroll-smooth px-6 py-4 scrollbar-hide"
            >
              {testimonials.map((client, i) => (
                <div
                  key={i}
                  className="flex-none w-64 bg-white rounded-3xl p-8 flex flex-col items-center shadow-xl hover:shadow-2xl transform hover:scale-105 transition duration-500"
                >
                  <img
                    src={client.image}
                    alt={client.name}
                    className="w-24 h-24 rounded-full border-4 border-indigo-500 object-cover mb-4"
                  />
                  <h3 className="font-semibold text-lg text-gray-800">
                    {client.name}
                  </h3>
                  <p className="text-gray-600 italic text-center mt-2 text-sm">
                    "{client.feedback}"
                  </p>
                  <div className="flex justify-center mt-3 text-yellow-400">
                    {Array.from({ length: client.rating }).map((_, idx) => (
                      <span key={idx}>⭐</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-indigo-600 text-white p-3 rounded-full hover:bg-indigo-700 shadow-lg"
            >
              ◀
            </button>
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-indigo-600 text-white p-3 rounded-full hover:bg-indigo-700 shadow-lg"
            >
              ▶
            </button>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 text-white py-20 px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Want to Work With Us?</h2>
          <p className="mb-8 text-lg md:text-xl">
            Let's create something extraordinary together. Reach out today!
          </p>
          <Link to={`/contact`}>
            <button className="bg-white text-indigo-700 px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition">
              Contact Us
            </button>
          </Link>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 py-8 text-center">
          <p>© {new Date().getFullYear()} V-Solution InfoTech. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Portfolio;
