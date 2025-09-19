import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";

export default function Lokasi() {
  const [lokasi, setLokasi] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:1337/api/kebaliks?populate=*", {
      headers: {
        Authorization:
          "bearer 1ae7d77efbebcd0c120c43b2caf947e7123b03f49a427254000b171c32f07f0279bc1d23cce4b8389170b1f9fdbe384d5661a35a1e420096a9bdb1cd8e321c3fc63d20d48ddc678a09d237a11c6a65cba98823eb48ae409f7f170c977271ee4fe51ef1389ef3831be942d7e20e274deadefd7ea134069f66aece3f5d2d644d4d",
      },
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.data && json.data.length > 0) {
          setLokasi(json.data[0]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetch lokasi:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading data lokasi...</p>;
  }

  if (!lokasi) {
    return <p className="text-center mt-10 text-red-600">Data lokasi tidak ditemukan.</p>;
  }

  const strapiUrl = "http://localhost:1337";
  const { title, description, linkMap, image } = lokasi;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Navbar />
      <section className="w-full bg-sky-100 py-10">
        {/* Alamat */}
        <div className="w-full max-w-[1600px] mx-auto px-4 md:px-10 space-y-6 mb-12">
          <div className="bg-white shadow-md rounded-md p-6 border border-sky-300">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
              {title || "Alamat"}
            </h2>
            <p className="text-left text-base md:text-lg text-gray-800">
              {description ||
                "Jalan Simborongborong - Parapat, Sibagading, Girsang Sipangan Bolon, Simalungun, Sumatera Utara."}
            </p>
          </div>

          {/* Google Map */}
          <div className="border border-sky-300 p-4 rounded-md bg-white shadow-md">
            <h2 className="text-center text-2xl md:text-3xl font-bold mb-4">Lokasi</h2>
            <div className="w-full h-[400px] md:h-[600px]">
              <iframe
                title="Lokasi Parapat"
                src={linkMap}
                className="w-full h-full border-0 rounded-md"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Card Sosial & Kontak */}
        <div className="max-w-[1200px] w-full mx-auto bg-white shadow-md rounded-md p-8 mb-12 flex flex-col md:flex-row justify-between gap-10">
          {/* Sosial Media */}
          <div className="w-full md:w-1/2">
            <h2 className="text-lg font-semibold mb-4">Sosial Media</h2>
            <ul className="text-sm md:text-base space-y-2 text-black">
              <li>@lg_laksman</li>
              <li>@lg_jakit12Stg</li>
              <li>@lg_arma645</li>
              <li>@lg_rama_dt</li>
              <li>@lg_arYotinu</li>
            </ul>
          </div>

          {/* Kontak */}
          <div className="w-full md:w-1/2">
            <h2 className="text-lg font-semibold mb-4 text-right md:text-left">Kontak</h2>
            <ul className="text-sm md:text-base space-y-2 text-black text-right md:text-left">
              <li>Admin 1: 081970954253</li>
              <li>Admin 2: 085978645977</li>
              <li>
                Email:{" "}
                <a
                  href="mailto:Tobalake@gmail.com"
                  className="text-blue-600 hover:underline"
                >
                  Tobalake@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Gambar Besar */}
        <div className="max-w-5xl mx-auto px-4 mb-16">
          {image && image.length > 0 ? (
            <img
              src={strapiUrl + image[0].url}
              alt={image[0].name || "Lokasi"}
              className="w-full rounded-lg shadow-md object-cover"
            />
          ) : (
            <img
              src="/placeholder.jpg"
              alt="Default Lokasi"
              className="w-full rounded-lg shadow-md object-cover"
            />
          )}
        </div>

        <Footer />
      </section>
    </div>
  );
}
