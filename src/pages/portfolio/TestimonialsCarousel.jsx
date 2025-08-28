import React, { useRef } from "react";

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

const TestimonialsCarousel = () => {
  const carouselRef = useRef(null);

  const scrollLeft = () => {
    carouselRef.current.scrollBy({ left: -250, behavior: "smooth" });
  };

  const scrollRight = () => {
    carouselRef.current.scrollBy({ left: 250, behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">
        What Our Clients Say
      </h2>

      <div className="relative max-w-6xl mx-auto">
        {/* Carousel Container */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto scroll-smooth px-6 py-4 scrollbar-hide"
        >
          {testimonials.map((client, index) => (
            <div
              key={index}
              className="flex-none w-56 bg-white rounded-full p-6 flex flex-col items-center shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={client.image}
                alt={client.name}
                className="w-24 h-24 rounded-full border-4 border-indigo-500 object-cover mb-4"
              />
              <h3 className="font-semibold text-lg">{client.name}</h3>
              <p className="text-gray-600 italic text-center text-sm mt-2">
                "{client.feedback}"
              </p>
              <div className="flex justify-center mt-2 text-yellow-400">
                {Array.from({ length: client.rating }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Prev/Next Buttons */}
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
  );
};

export default TestimonialsCarousel;
