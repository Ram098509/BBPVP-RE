import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";

export default function Paropo() {
  const [paropo, setParopo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:1337/api/paropos?populate=*", {
      headers: {
        Authorization: `Bearer 1ae7d77efbebcd0c120c43b2caf947e7123b03f49a427254000b171c32f07f0279bc1d23cce4b8389170b1f9fdbe384d5661a35a1e420096a9bdb1cd8e321c3fc63d20d48ddc678a09d237a11c6a65cba98823eb48ae409f7f170c977271ee4fe51ef1389ef3831be942d7e20e274deadefd7ea134069f66aece3f5d2d644d4d`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setParopo(data.data[0]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal fetch paropo:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />
      <div className="min-h-screen bg-sky-100 text-center py-8 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          {/* === Judul dari Strapi === */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            {loading ? "Loading..." : paropo?.title || "Wisata Paropo"}
          </h1>

          {/* === Deskripsi awal manual === */}
          <p className="text-gray-700 mb-6">
            Paropo merupakan suatu desa kecil yang memiliki keindahan. Letaknya
            yang berdekatan dengan Danau Toba, tempat ini paling tepat untuk
            menikmati Danau Toba Objek Wisata Alam Pantai Paropo Kecamatan
            Silahisabungan Kabupaten Dairi. Selain dari keindahan yang
            ditawarkan, di Pantai Paropo juga menyimpan nilai budaya masyarakat.
            Mayoritas penduduk di Silalahisabungan adalah suku Batak Toba.
          </p>

          {/* === Gambar utama & Map dari Strapi === */}
          {loading ? (
            <p className="text-center text-gray-600">Loading data...</p>
          ) : (
            paropo && (
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                {/* Gambar utama */}
                {paropo.image?.[0]?.url && (
                  <img
                    src={`http://localhost:1337${paropo.image[0].url}`}
                    alt={paropo.title || "Paropo"}
                    className="w-full md:w-[48%] h-64 object-cover rounded-lg shadow"
                  />
                )}

                {/* Map */}
                {paropo.linkMap && (
                  <iframe
                    title="Google Map Paropo"
                    src={paropo.linkMap}
                    className="w-full md:w-[48%] h-64 rounded-lg shadow"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                )}
              </div>
            )
          )}

          {/* === Rating manual === */}
          <div className="text-left md:text-center mb-6 text-gray-700">
            <p className="font-semibold">
              Rating: <span className="text-yellow-500">★★★★★</span>
            </p>
          </div>

          {/* === 1 Gambar tambahan besar === */}
          {paropo?.image?.[1]?.url && (
            <div className="mb-6">
              <img
                src={`http://localhost:1337${paropo.image[1].url}`}
                alt="Paropo tambahan"
                className="w-full h-80 object-cover rounded-lg shadow"
              />
            </div>
          )}

          {/* === Tulisan lanjutan manual === */}
          <p className="text-gray-700 mb-6">
            Setiap tahunnya pesta Tugu Silahisabungan menjadi daya tarik
            wisatawan lokal maupun mancanegara. Hal ini pun menjadi daya tarik
            di kawasan objek wisata Pantai Paropo yang membuat dampak positif
            bagi pariwisata Kecamatan Silahisabungan.
          </p>

          {/* === 3 Gambar kecil galeri === */}
          {paropo?.image?.length > 2 && (
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {paropo.image.slice(2, 5).map((img, index) => (
                <img
                  key={index}
                  src={`http://localhost:1337${img.url}`}
                  alt={`Paropo galeri ${index}`}
                  className="w-full md:w-[30%] h-56 object-cover rounded-lg shadow"
                />
              ))}
            </div>
          )}

          {/* === Tulisan penutup manual === */}
          <div className="text-gray-700 space-y-4 mb-6">
            <p>
              Objek wisata Pantai Paropo bukan hanya menawarkan panorama alam,
              tetapi juga memperlihatkan kearifan lokal masyarakat sekitar yang
              masih menjaga budaya dan tradisi leluhur.
            </p>
          </div>

          {/* === Sosial media & kontak manual === */}
          <div className="flex flex-col items-center justify-center text-center gap-6 mb-6">
            <div className="flex flex-col md:flex-row justify-center items-start gap-12">
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📱 Sosial Media</h3>
                <ul className="text-blue-700 space-y-1">
                  <li>@lg_4L1a</li>
                  <li>@lg_Ejn01</li>
                  <li>@lg_comot</li>
                  <li>@lg_Nncdn.43</li>
                  <li>@lg_paropo_silalahi</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📞 Kontak</h3>
                <p>Admin 1: 0838 5456 4535</p>
                <p>Admin 2: 0812 6586 5446</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:Paropotren@gmail.com"
                    className="text-blue-600 underline"
                  >
                    Paropotren@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* === Alamat manual === */}
          <div className="text-center text-sm text-gray-600 mt-4">
            <p>
              <strong>Lokasi:</strong> Pantai Paropo terletak di
              Silalahisabungan, Paropo I, Kabupaten Dairi, Sumatera Utara.
            </p>
            <p>
              Cara ke sana: dari Medan menuju Paropo ± 4–5 jam perjalanan
              menggunakan mobil.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
