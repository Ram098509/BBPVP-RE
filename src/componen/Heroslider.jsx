import React, { useState, useEffect } from "react";

const API_URL = "http://localhost:1337/api/hero-sliders?populate=*";
const BEARER_TOKEN = "1ae7d77efbebcd0c120c43b2caf947e7123b03f49a427254000b171c32f07f0279bc1d23cce4b8389170b1f9fdbe384d5661a35a1e420096a9bdb1cd8e321c3fc63d20d48ddc678a09d237a11c6a65cba98823eb48ae409f7f170c977271ee4fe51ef1389ef3831be942d7e20e274deadefd7ea134069f66aece3f5d2d644d4d";
const STRAPI_BASE_URL = "http://localhost:1337";

export default function HeroSlider() {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${BEARER_TOKEN}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        // Ambil semua image URL dari response
        const heroSliders = data.data;
        const imageUrls = [];

        heroSliders.forEach((slider) => {
          slider.image.forEach((img) => {
            if (img.url) {
              imageUrls.push(STRAPI_BASE_URL + img.url);
            }
          });
        });

        setSlides(imageUrls);
      })
      .catch((err) => {
        console.error("Gagal mengambil data slider:", err);
      });
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [slides]);

  const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  if (slides.length === 0) {
    return (
      <section className="w-full h-[90vh] flex items-center justify-center bg-gray-200 text-gray-700 text-xl">
        Loading slider...
      </section>
    );
  }

  return (
    <section className="relative w-full h-[90vh] overflow-hidden">
      {slides.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-20" : "opacity-0 z-10"
          }`}
        >
          <img src={img} alt={`Slide ${index}`} className="w-full h-full object-cover" />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-20"></div>

      {/* Konten Tengah */}
      <div className="relative z-30 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-cyan-300 mb-4">Lake Toba</h1>
        <p className="text-xl md:text-2xl text-cyan-100 mb-8">A Natural Wonder in the Heart of Sumatera</p>

        {/* Search Input */}
        <div className="bg-white/80 backdrop-blur-sm rounded-md flex items-center px-4 py-2 w-[90%] max-w-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" placeholder="Search..." className="bg-transparent focus:outline-none w-full placeholder-gray-500 text-gray-800" />
        </div>
      </div>

      {/* Prev/Next Buttons */}
      <button onClick={prevSlide} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/40 text-white rounded-full p-2 z-30 hover:bg-black/60 transition">
        &#10094;
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/40 text-white rounded-full p-2 z-30 hover:bg-black/60 transition">
        &#10095;
      </button>
    </section>
  );
}
