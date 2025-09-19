import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";

export default function Eden() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:1337/api/edens?populate=*", {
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
      .catch((err) => console.error("Error fetch eden:", err));
  }, []);

  if (!data) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  const { title, linkMap, image } = data;
  const strapiUrl = "http://localhost:1337"; // ganti dengan URL deploy kalau nanti hosting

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
            Tempat ini merupakan hutan buatan yang awalnya memiliki konsep
            menanam aneka jenis tanaman hingga 100 jenis. Dan kini di atas lahan
            sekitar 40 hektar ini, telah ditumbuhi lebih dari 100 jenis tanaman,
            baik pohon, bunga dan buah-buahan. Hutan buatan ini dikelola oleh
            Marandus Sirait sejak tahun 1990, Taman Eden 100 berada di
            ketinggian sekitar 1200 hingga 1750 Mdpl, bertempat di Desa Sionggang
            Utara Kecamatan Lumbanjulu-Kabupaten Toba. Di tempat ini kita tidak
            hanya menemukan aneka jenis tanaman saja, namun banyak hal-hal
            pendukung menjadi fasilitas yang bisa dinikmati Ada coffee shop,
            souvenir shop, homestay, air terjun alami , rumah pohon, gua
            kalelawar, dan berbagai pendukung lainnya termasuk jasa pemandu
            wisata.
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
              title="Google Map Eden"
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

          {/* Deskripsi tambahan (manual) */}
          <p className="text-gray-700 mb-6">
            Taman Eden 100 juga terbuka untuk berbagai event ataupun kegiatan
            dari luar Taman Eden 100. Contohnya kegiatan camping ground, foto
            prewedding dan lokasi ini sering dijadikan sebagai lokasi syuting
            dan lain sebagainya. Sesaat kita memasuki gapura menuju Taman Eden
            100, keindahan akan langsung terpampang di hadapan kita. Deretan
            pepohonan dan bunga-bungaan tertata rapi ditepian jalanan setapak
            menuju pos penerimaan tamu.
          </p>

          {/* Gambar[1] besar */}
          {image && image[1] && (
            <img
              src={strapiUrl + image[1].url}
              alt={image[1].name}
              className="w-full h-125 object-cover rounded-xl shadow"
            />
          )}

          {/* Deskripsi tambahan (manual) */}
          <p className="text-gray-700 my-6">
            Di sepanjang jalan setapak menuju hutan, kita akan menyaksikan
            berbagai pepohonan endemik Khas Toba dengan berbagai label
            bertuliskan nama pohon dan nama si penanam baik pribadi maupun
            instansi. Nama-nama yang tertera menunjukan identitas, “siapa saja”
            yang telah berkontribusi untuk melestarikan hutan buatan Taman Eden
            100. Namun saat ini, program kontribusi berupa tanaman atau
            pepohonan lainnya kecuali andaliman sudah dihentikan. Untuk setiap
            kontribusi penanaman pohon andaliman, pengunjung dikenakan retribusi
            berupa senilai Rp.150.000,- hingga Rp.200.000,-. Biaya tersebut
            merupakan biaya pembelian bibit sekaligus perawatan tanaman
            kedepannya oleh pihak pengelola Taman Eden 100.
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
                  <li>@lg_4ku</li>
                  <li>@lg_tiara76</li>
                  <li>@lg_lias5_3</li>
                  <li>@lg_taman100</li>
                  <li>@lg_tamaneden</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📞 Kontak</h3>
                <p>Admin 1: 0838 9963 8521</p>
                <p>Admin 2: 0812 0159 3218</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:Tobalake@gmail.com"
                    className="text-blue-600 underline"
                  >
                    TamanEden100@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Alamat */}
          <div className="text-center text-sm text-gray-600 mt-4">
            <p>
              <strong>Lokasi:</strong> Desa Lumban Rang / Lumban Rang, Desa
              Sionggang Utara, Kecamatan Lumban Julu, Kabupaten Toba, Sumatera
              Utara 22386
            </p>
            <p>
              Cara ke Sana: Dari Medan, perjalanan memakan waktu sekitar 3,5
              hingga 4-5 jam tergantung kondisi jalan & kendaraan.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}


