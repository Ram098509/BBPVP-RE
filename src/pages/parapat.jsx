import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";

export default function Parapat() {
  const [parapat, setParapat] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:1337/api/parapats?populate=*", {
      headers: {
        Authorization: `Bearer 1ae7d77efbebcd0c120c43b2caf947e7123b03f49a427254000b171c32f07f0279bc1d23cce4b8389170b1f9fdbe384d5661a35a1e420096a9bdb1cd8e321c3fc63d20d48ddc678a09d237a11c6a65cba98823eb48ae409f7f170c977271ee4fe51ef1389ef3831be942d7e20e274deadefd7ea134069f66aece3f5d2d644d4d`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setParapat(data.data[0]); // ambil data pertama
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal fetch parapat:", err);
        setLoading(false);
      });
  }, []);

  // ambil URL gambar dari Strapi
  const getImageUrl = (index) => {
    if (!parapat?.image || !parapat.image[index]) return null;
    return `http://localhost:1337${parapat.image[index].url}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />
      <div className="min-h-screen bg-sky-100 text-center py-8 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          {/* === Judul dari Strapi === */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            {parapat?.title || "Pantai Besar Parapat, Parapat Waterpark"}
          </h1>

          {/* === Tulisan awal manual === */}
          <p className="text-gray-700 mb-6">
            Parapat Waterpark adalah destinasi hiburan yang cocok untuk kamu
            yang berlibur bersama keluarga atau teman-teman. Keunikannya adalah
            berbagai wahana air yang bisa kamu nikmati, mulai dari perosotan
            hingga kolam renang dengan pemandangan Danau Toba di kejauhan.
          </p>

          {/* === Gambar utama + Map === */}
          {loading ? (
            <p className="text-center text-gray-600">Loading data...</p>
          ) : (
            parapat && (
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                {getImageUrl(0) && (
                  <img
                    src={getImageUrl(0)}
                    alt={parapat.title}
                    className="w-full md:w-[48%] h-64 object-cover rounded-lg shadow"
                  />
                )}

                {parapat.linkMap && (
                  <iframe
                    title="Google Map Parapat"
                    src={parapat.linkMap}
                    className="w-full md:w-[48%] h-64 rounded-lg shadow"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                )}
              </div>
            )
          )}

          {/* === Rating manual === */}
          <div className="text-left md:text-center mb-4 text-gray-700">
            <p className="font-semibold">
              Rating: <span className="text-yellow-500">★★★★</span>
            </p>
          </div>

          {/* === Deskripsi tambahan manual === */}
          <p className="text-gray-700 mb-6">
            Kamu bisa menghabiskan waktu dengan bermain air dan bersenang-senang
            di sini. Lokasinya berada tidak jauh dari pusat kota Parapat,
            biasanya terintegrasi dengan beberapa hotel atau resort. HTM untuk
            masuk ke Parapat Waterpark bervariasi, berkisar antara Rp30.000 -
            Rp50.000 per orang tergantung hari dan fasilitas yang ditawarkan.
          </p>

          {/* === Gambar besar tambahan dari Strapi === */}
          {getImageUrl(1) && (
            <img
              src={getImageUrl(1)}
              alt="Parapat tambahan"
              className="w-full h-72 object-cover rounded-xl shadow mb-6"
            />
          )}

          {/* === Tulisan lanjut manual === */}
          <p className="text-gray-700 my-6">
            Menjelajahi keindahan Parapat dan Danau Toba dengan lebih mudah dan
            terencana, sangat direkomendasikan untuk mengikuti tur Parapat.
          </p>

          {/* === Galeri kecil (3 gambar berikutnya dari Strapi) === */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {parapat?.image?.slice(2, 5).map((img, idx) => (
              <img
                key={idx}
                src={`http://localhost:1337${img.url}`}
                alt={`Galeri Parapat ${idx + 1}`}
                className="w-full md:w-[30%] h-64 object-cover rounded-lg shadow"
              />
            ))}
          </div>

          {/* === Sosial Media & Kontak manual === */}
          <div className="flex flex-col items-center justify-center text-center gap-6 mb-6">
            <div className="flex flex-col md:flex-row justify-center items-start gap-12">
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📱 Sosial Media</h3>
                <ul className="text-blue-700 space-y-1">
                  <li>@lg_Jek67</li>
                  <li>@lg_tiar76</li>
                  <li>@lg_andika</li>
                  <li>@lg_siapada</li>
                  <li>@lg_WaterPark09</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📞 Kontak</h3>
                <p>Admin 1: 0838 3221 4004</p>
                <p>Admin 2: 0812 6655 3565</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:ParapatPark21@gmail.com"
                    className="text-blue-600 underline"
                  >
                    ParapatPark21@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* === Alamat manual === */}
          <div className="text-center text-sm text-gray-600 mt-4">
            <p>
              <strong>Lokasi:</strong> Jl. Marihat No. 1, Parapat, Sumatera
              Utara.
            </p>
            <p>
              Cara ke Sana: Sewa mobil dari kota Medan menuju Parapat dengan lama
              perjalanan ± 3,5 jam.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
