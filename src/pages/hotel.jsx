import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";

export default function Hotel() {
  const [hotel, setHotel] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:1337/api/hotels?populate=*", {
      headers: {
        Authorization: `Bearer 1ae7d77efbebcd0c120c43b2caf947e7123b03f49a427254000b171c32f07f0279bc1d23cce4b8389170b1f9fdbe384d5661a35a1e420096a9bdb1cd8e321c3fc63d20d48ddc678a09d237a11c6a65cba98823eb48ae409f7f170c977271ee4fe51ef1389ef3831be942d7e20e274deadefd7ea134069f66aece3f5d2d644d4d`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setHotel(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal fetch hotel:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />

      <div className="min-h-screen bg-sky-100 py-8 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          {/* === Bagian Manual Awal === */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Miniatur negeri Belanda di hotel legendaris di Danau Toba: Khas Parapat
          </h1>

          <p className="text-gray-700 mb-6">
            Hotel legendaris yang terletak di kota Parapat, tepat di pinggiran Danau Toba ini berbentuk semacam bungalow dan sering digunakan sebagai penginapan kontingen Indonesia yang akan bertanding di kejuaraan nasional maupun internasional seperti PON, Sea Games, maupun Asian Games.
          </p>

          {/* === Bagian Strapi: Gambar & Map === */}
          {loading ? (
            <p className="text-center text-gray-600">Loading data hotel...</p>
          ) : (
            hotel.map((item) => {
              const imageUrl =
                item.image?.[0]?.url &&
                `http://localhost:1337${item.image[0].url}`;

              return (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6"
                >
                  {/* Gambar dari Strapi */}
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt={item.titel || "Hotel"}
                      className="w-full md:w-[48%] h-64 object-cover rounded-lg shadow"
                    />
                  )}

                  {/* Peta dari Strapi */}
                  {item.linkMap && (
                    <iframe
                      title="Google Map"
                      src={item.linkMap}
                      className="w-full md:w-[48%] h-64 rounded-lg shadow"
                      allowFullScreen
                      loading="lazy"
                    ></iframe>
                  )}
                </div>
              );
            })
          )}

          {/* === Konten Manual Lanjutan === */}
          <div className="text-left md:text-center mb-4 text-gray-700">
            <p className="font-semibold">
              Rating: <span className="text-yellow-500">★★★★★</span>
            </p>
          </div>

          <p className="text-gray-700 mb-6">
            Khas Parapat memiliki 3 restoran yang menyajikan masakan lokal dan internasional. Meskipun hotel ini tidak ada fasilitas kolam renang, namun anda dapat bersantai di tepi danau yang berpasir putih serta melakukan kegiatan lainnya termasuk berenang dan berlayar menuju Pulau Samosir.
          </p>

          {/* Gambar manual bawah */}
          <img
            src="/slide.jpg"
            alt="Danau Toba"
            className="w-full h-72 object-cover rounded-xl shadow mb-6"
          />

          <p className="text-gray-700 my-6">
            Namun yang menjadi daya tarik dari hotel ini bukanlah itu saja, melainkan area yang menyerupai suasana di Eropa, tepatnya Belanda, lengkap dengan kincir angin!
          </p>

          {/* Galeri manual */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <img
              src="/kincir.jpg"
              alt="Miniatur Belanda 1"
              className="w-full md:w-[30%] h-64 object-cover rounded-lg shadow"
            />
            <img
              src="/l.jpg"
              alt="Miniatur Belanda 2"
              className="w-full md:w-[30%] h-64 object-cover rounded-lg shadow"
            />
            <img
              src="/h.png"
              alt="Miniatur Belanda 3"
              className="w-full md:w-[30%] h-64 object-cover rounded-lg shadow"
            />
          </div>

          {/* Sosial media & Kontak */}
          <div className="flex flex-col items-center justify-center text-center gap-6 mb-6">
            <div className="flex flex-col md:flex-row justify-center items-start gap-12">
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📱 Sosial Media</h3>
                <ul className="text-blue-700 space-y-1">
                  <li>@lg_ramses</li>
                  <li>@lg_Links65</li>
                  <li>@lg_Santo_555</li>
                  <li>@lg_ada_aja</li>
                  <li>@lg_HotelToba</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📞 Kontak</h3>
                <p>Admin 1: 0838 0917 5554</p>
                <p>Admin 2: 0838 0164 3536</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:Tobalake@gmail.com"
                    className="text-blue-600 underline"
                  >
                    Tobalake@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Alamat */}
          <div className="text-center text-sm text-gray-600 mt-4">
            <p>
              <strong>Lokasi:</strong> Jl. Marihat No. 1, Parapat, Sumatera Utara.
            </p>
            <p>
              Cara ke Sana: Sewa mobil dari kota Medan menuju Parapat dengan lama perjalanan ± 3 jam.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
