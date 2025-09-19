import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";

export default function Gibeon() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:1337/api/gibeons?populate=*", {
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
      .catch((err) => console.error("Error fetch gibeon:", err));
  }, []);

  if (!data) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  const { title, linkMap, image } = data;
  const strapiUrl = "http://localhost:1337"; // ganti dengan URL Strapi saat deploy

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Navbar />
      <div className="min-h-screen bg-sky-100 text-center py-8 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          {/* Judul dari Strapi */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            {title}
          </h1>

          {/* Deskripsi utama */}
          <p className="text-gray-700 mb-6">
            Bukit Gibeon tidak hanya sekadar destinasi liburan biasa, tetapi juga
            tempat untuk merenung dan menghubungkan diri dengan alam. Ketenangan
            dan kedamaian di tempat ini membuatnya menjadi tujuan populer bagi
            mereka yang mencari ketenangan batin. Di tengah hamparan alam yang
            indah, Anda dapat merenung, bermeditasi, atau sekadar menikmati momen
            kedamaian.
          </p>

          {/* Gambar[0] + Map */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            {image && image[0] && (
              <img
                src={strapiUrl + image[0].url}
                alt={image[0].name}
                className="w-full md:w-[48%] h-64 object-cover rounded-lg shadow"
              />
            )}

            <iframe
              title="Google Map Gibeon"
              src={linkMap}
              className="w-full md:w-[48%] h-64 rounded-lg shadow"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          {/* Rating */}
          <div className="text-left md:text-center mb-4 text-gray-700">
            <p className="font-semibold">
              Rating: <span className="text-yellow-500">★★★★</span>
            </p>
          </div>

          {/* Deskripsi tambahan */}
          <p className="text-gray-700 mb-6">
            Salah satu daya tarik utama Bukit Gibeon adalah air terjunnya yang
            menakjubkan. Air terjun di sini memiliki pesona alami yang memukau
            mata. Suara gemericik air yang jatuh dari ketinggian, bersatu dengan
            kehijauan alam sekitar, menciptakan suasana yang begitu menenangkan.
            Rasakan sensasi menyegarkan saat tetes-tetes air menyentuh kulit Anda.
          </p>

          {/* Gambar[1] besar */}
          {image && image[1] && (
            <img
              src={strapiUrl + image[1].url}
              alt={image[1].name}
              className="w-full h-72 object-cover rounded-xl shadow"
            />
          )}

          {/* Deskripsi tambahan */}
          <p className="text-gray-700 my-6">
            Bukit Gibeon memiliki lokasi strategis yang tidak jauh dari Parapat,
            tujuan wisata terkenal di Sumatera Utara. Ini membuatnya menjadi
            pilihan ideal bagi wisatawan yang ingin menjelajahi lebih dari satu
            tempat. Setelah puas menikmati keindahan Bukit Gibeon, Anda dapat
            melanjutkan petualangan Anda ke Parapat untuk mengeksplorasi Danau
            Toba yang memukau.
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
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📱 Sosial Media</h3>
                <ul className="text-blue-700 space-y-1">
                  <li>@lg_barus78</li>
                  <li>@lg_asen76</li>
                  <li>@lg_BuGeo</li>
                  <li>@lg_bukitROH</li>
                  <li>@lg_gibeon@4</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📞 Kontak</h3>
                <p>Admin 1: 0812 8476 3574</p>
                <p>Admin 2: 0812 5566 9845</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:WisataGibe0n@gmail.com"
                    className="text-blue-600 underline"
                  >
                    WisataGibe0n@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Alamat */}
          <div className="text-center text-sm text-gray-600 mt-4">
            <p>
              <strong>Lokasi:</strong> Kabupaten Toba Samosir, 21174, Sionggang
              Utara, Kec. Lumban Julu, Toba, Sumatera Utara.
            </p>
            <p>
              Cara ke Sana: Sewa mobil dari kota Medan menuju Parapat. Jarak dari
              Medan ke Bukit Gibeon sekitar 183 km, waktu tempuh sekitar 5 jam 20
              menit.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
