import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";
import Pagination from "../componen/Pagination";
import HeroSlider from "../componen/Heroslider";

export default function Destinasi() {
  const [destinasi, setDestinasi] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:1337/api/destinasis?populate=*", {
      headers: {
        Authorization: `Bearer 1ae7d77efbebcd0c120c43b2caf947e7123b03f49a427254000b171c32f07f0279bc1d23cce4b8389170b1f9fdbe384d5661a35a1e420096a9bdb1cd8e321c3fc63d20d48ddc678a09d237a11c6a65cba98823eb48ae409f7f170c977271ee4fe51ef1389ef3831be942d7e20e274deadefd7ea134069f66aece3f5d2d644d4d`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setDestinasi(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal fetch destinasi:", err);
        setLoading(false);
      });
  }, []);

  // Mapping manual judul -> halaman berbeda
  const getSlug = (title) => {
    const lower = title.toLowerCase();
    if (lower.includes("gibeon")) return "/gibeon";
    if (lower.includes("gunung")) return "/gunung";
    if (lower.includes("hotel")) return "/hotel";
    if (lower.includes("eden")) return "/eden";
    if (lower.includes("sipinsur")) return "/sipinsur";
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSlider />
      <div className="bg-blue-100 p-4 space-y-8">
        {loading ? (
          <p className="text-center text-gray-600">Loading destinasi...</p>
        ) : (
          destinasi.map((item) => {
            const imageUrl =
              item.image?.[0]?.url
                ? `http://localhost:1337${item.image[0].url}`
                : "/placeholder.jpg";

            const slug = getSlug(item.titel);

            return (
              <div
                key={item.id}
                className="bg-white p-4 rounded-lg shadow-md space-y-4"
              >
                {/* Judul dan Rating */}
                <div>
                  <h2 className="text-lg font-bold mb-1">{item.titel}</h2>
                  <div className="text-yellow-400 text-xl">
                    {item.Reting || "★★★★★"}
                  </div>
                </div>

                {/* Gambar klik -> halaman berbeda */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    {slug ? (
                      <Link to={slug}>
                        <img
                          src={imageUrl}
                          alt={item.titel}
                          className="w-full h-90 object-cover rounded-md cursor-pointer hover:opacity-80 transition"
                        />
                      </Link>
                    ) : (
                      <img
                        src={imageUrl}
                        alt={item.titel}
                        className="w-full h-90 object-cover rounded-md"
                      />
                    )}
                  </div>

                  {/* Peta */}
                  <div className="flex-1">
                    <iframe
                      src={item.linkMap}
                      className="w-full h-90 rounded-md"
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>
            );
          })
        )}

        <Pagination />
        <Footer />
      </div>
    </div>
  );
}
