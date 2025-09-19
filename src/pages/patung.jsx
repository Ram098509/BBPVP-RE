import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";

export default function Patung() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:1337/api/patungs?populate=*", {
      headers: {
        Authorization:
          "bearer 1ae7d77efbebcd0c120c43b2caf947e7123b03f49a427254000b171c32f07f0279bc1d23cce4b8389170b1f9fdbe384d5661a35a1e420096a9bdb1cd8e321c3fc63d20d48ddc678a09d237a11c6a65cba98823eb48ae409f7f170c977271ee4fe51ef1389ef3831be942d7e20e274deadefd7ea134069f66aece3f5d2d644d4d",
      },
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.data && json.data.length > 0) {
          setData(json.data[0]);
        }
      })
      .catch((err) => console.error("Error fetching patung:", err));
  }, []);

  if (!data) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  const { title, linkMap, image } = data;
  const strapiUrl = "http://localhost:1337"; // base URL Strapi

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Navbar />
      <div className="min-h-screen bg-sky-100 text-center py-8 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          {/* Judul dari Strapi */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            {title}
          </h1>

          {/* Deskripsi utama (manual) */}
          <p className="text-gray-700 mb-6">
            Patung Sigale-gale berada di Pulau Samosir, Desa Tomok. Pasti
            detikers bertanya-tanya, bagaimana patung ini bisa menari? Patung
            ini tentu bisa menari karena memang digerakkan oleh orang lewat
            tali-tali di belakangnya. Uniknya, orang yang menggerakkan patung
            ini biasanya tidak kelihatan, sehingga seperti bergerak sendiri.
          </p>

          {/* Gambar[0] dari Strapi + Map dari Strapi */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            {image && image[0] && (
              <img
                src={strapiUrl + image[0].url}
                alt={image[0].name}
                className="w-full md:w-[48%] h-64 object-cover rounded-lg shadow"
              />
            )}

            <iframe
              title="Google Map Patung Sigale-gale"
              src={linkMap}
              className="w-full md:w-[48%] h-64 rounded-lg shadow"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          {/* Rating */}
          <div className="text-left md:text-center mb-4 text-gray-700">
            <p className="font-semibold">
              Rating: <span className="text-yellow-500">★★★★★</span>
            </p>
          </div>

          {/* Deskripsi tambahan (manual) */}
          <p className="text-gray-700 mb-6">
            Sigale-gale berasal dari kata <i>gale</i> yang dalam bahasa Batak
            Toba memiliki arti lemah gemulai. Diketahui pula, Sigale-gale bisa
            berdiri tegak karena diletakkan pada sebuah podium kayu persegi
            panjang. Podium kayu tersebut berfungsi sebagai lorong tempat
            lintasan jalinan tali agar tidak terlihat, sehingga seolah-olah
            menari. Tali-tali tadi akan menghubungkan tiap bagian badan
            Sigale-gale mulai kepala, leher, lengan, dan telapak tangannya.
          </p>

          {/* Gambar[1] besar */}
          {image && image[1] && (
            <img
              src={strapiUrl + image[1].url}
              alt={image[1].name}
              className="w-full h-95 object-cover rounded-xl shadow mb-6"
            />
          )}

          {/* Deskripsi tambahan (manual) */}
          <p className="text-gray-700 my-6">
            Mistisnya, konon patung ini dipercaya oleh masyarakat Toba bisa
            bergerak dengan sendirinya. Bahkan patung Sigale-gale ini sempat
            viral karena video yang tersebar di TikTok, menarasikan bahwa tangan
            patung Sigale-gale ini bergerak sendiri saat orang sekitar menari.
          </p>

          {/* Galeri bawah: image[2], [3], [4] */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {image &&
              image.slice(2, 5).map((img) => (
                <img
                  key={img.id}
                  src={strapiUrl + img.url}
                  alt={img.name}
                  className="w-full md:w-[30%] h-64 object-cover rounded-lg shadow"
                />
              ))}
          </div>

          {/* Sosial media & Kontak */}
          <div className="flex flex-col items-center justify-center text-center gap-6 mb-6">
            <div className="flex flex-col md:flex-row justify-center items-start gap-12">
              {/* Sosial Media */}
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📱 Sosial Media</h3>
                <ul className="text-blue-700 space-y-1">
                  <li>@lg_razestepu48</li>
                  <li>@lg_Gisela53</li>
                  <li>@lg_rizki</li>
                  <li>@lg_Tomok</li>
                  <li>@lg_Sigalegale</li>
                </ul>
              </div>

              {/* Kontak */}
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📞 Kontak</h3>
                <p>Admin 1: 0838 6865 3554</p>
                <p>Admin 2: 0812 1459 3355</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:hutaSialagan@gmail.com"
                    className="text-blue-600 underline"
                  >
                    hutaSialagan@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Alamat */}
          <div className="text-center text-sm text-gray-600 mt-4">
            <p>
              <strong>Lokasi:</strong> Pelabuhan Simanindo Sendiri yang
              lokasinya ada di Desa Ambarita, Kecamatan Simanindo Kabupaten
              Samosir, Sumatera Utara.
            </p>
            <p>
              Cara ke Sana: Huta Siallagan lokasinya sekitar 1 jam dari
              Pangururan, atau dari Pelabuhan Ambarita/Simanindo hanya 20 menit
              perjalanan.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
