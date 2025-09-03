import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const Places = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Carousel data
  const slides = [
    {
      id: 1,
      category: "BUSINESSES",
      title: "L&T Finance",
      description:
        "We have been part of countless family celebrations, like moving from a rented place to a dream home in a prime locality. Every milestone matters, and our comprehensive property services make these moments even more memorable.",
      buttonText: "Read More →",
      image: "/images/building1.jpg", // Replace with actual image path
    },
    {
      id: 2,
      category: "RESIDENTIAL",
      title: "Premium Apartments",
      description:
        "Discover luxury living spaces designed for modern families. Our residential properties offer the perfect blend of comfort, convenience, and contemporary design in prime locations.",
      buttonText: "Explore →",
      image: "/images/building2.jpg", // Replace with actual image path
    },
    {
      id: 3,
      category: "COMMERCIAL",
      title: "Office Spaces",
      description:
        "Find the ideal commercial space for your business growth. Our portfolio includes modern office complexes with state-of-the-art facilities and strategic locations.",
      buttonText: "View Details →",
      image: "/images/building3.jpg", // Replace with actual image path
    },
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="py-6 sm:py-8 md:py-12 lg:py-16 xl:py-24 bg-gradient-to-br from-green-900 via-green-800 to-yellow-600 relative overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black opacity-20"></div>

      <div className="max-w-[1300px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="flex flex-col lg:grid lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12 items-center min-h-[350px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-[500px]"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              {/* Image Section - Top on mobile, Right on desktop */}
              <motion.div
                className="relative w-full order-1 lg:order-2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="relative rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden shadow-lg sm:shadow-xl lg:shadow-2xl">
                  <Image
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    width={600}
                    height={400}
                    className="object-cover w-full h-[180px] xs:h-[200px] sm:h-[240px] md:h-[280px] lg:h-[350px] xl:h-[400px]"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
              </motion.div>

              {/* Content Section - Bottom on mobile, Left on desktop */}
              <div className="space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 text-white order-2 lg:order-1 text-center lg:text-left px-2 sm:px-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <span className="text-xs sm:text-sm font-medium tracking-wider text-green-300 uppercase">
                    {slides[currentSlide].category}
                  </span>
                </motion.div>

                <motion.h2
                  className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {slides[currentSlide].title}
                </motion.h2>

                <motion.p
                  className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed max-w-full lg:max-w-xl mx-auto lg:mx-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  {slides[currentSlide].description}
                </motion.p>

                <motion.button
                  className="inline-flex items-center px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 bg-transparent border border-white sm:border-2 text-white font-medium text-xs sm:text-sm md:text-base rounded-md sm:rounded-lg hover:bg-white hover:text-green-800 transition-all duration-300 w-auto justify-center lg:justify-start min-w-[120px] sm:min-w-[140px]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {slides[currentSlide].buttonText}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators - Always visible */}
          <div className="flex justify-center space-x-2 mt-4 sm:mt-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-white w-4 sm:w-6" : "bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Navigation arrows - Hidden on mobile, visible on larger screens */}
          <div className="hidden md:block">
            <button
              onClick={prevSlide}
              className="absolute left-2 lg:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-1.5 sm:p-2 rounded-full transition-all duration-300 z-10"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 lg:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-1.5 sm:p-2 rounded-full transition-all duration-300 z-10"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* Touch/Swipe area for mobile navigation */}
          <div className="block md:hidden">
            <div
              className="absolute inset-0 z-5 flex"
              style={{ pointerEvents: "none" }}
            >
              <button
                onClick={prevSlide}
                className="w-1/2 h-full"
                style={{ pointerEvents: "auto" }}
                aria-label="Previous slide"
              />
              <button
                onClick={nextSlide}
                className="w-1/2 h-full"
                style={{ pointerEvents: "auto" }}
                aria-label="Next slide"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Places;
