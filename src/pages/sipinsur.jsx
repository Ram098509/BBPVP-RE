import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";

export default function Sipinsur() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:1337/api/sipinsurs?populate=*", {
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
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  if (!data) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  const { title, linkMap, image } = data;
  const strapiUrl = "http://localhost:1337"; // base url backend strapi

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Navbar />
      <div className="min-h-screen bg-sky-100 text-center py-8 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          {/* Judul dari Strapi */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            {title}
          </h1>

          {/* Deskripsi utama manual */}
          <p className="text-gray-700 mb-6">
            Meski tiket masuk Sipinsur sangat murah, view yang disajikan mewah
            banget. Dimana kamu dapat melihat indahnya Danau Toba dari
            ketinggian. View yang tersaji bikin mata dan hati adem, birunya
            danau toba dilegkapi dengan hijaunya perbukitan. Kalau ditambah
            sunset, beuuh makin cantik deh tuh! Lokasi Geosite Sipinsur berada
            di Kecamatan Humbang Hadundutan, yang berarti tanah tinggi tempat
            tenggelamnya matahari. So, waktu terbaik mengunjungi wisata Sipinsur
            ini tentunya sore hari ya guys.
          </p>

          {/* Gambar[0] dan Map dari Strapi */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            {image && image[0] && (
              <img
                src={strapiUrl + image[0].url}
                alt={image[0].name}
                className="w-full md:w-[48%] h-64 object-cover rounded-lg shadow"
              />
            )}

            <iframe
              title="Google Map Khas Parapat"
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

          {/* Deskripsi tambahan manual */}
          <p className="text-gray-700 mb-6">
            Zaman sekarang tak lengkap rasanya jika kita pergi ke suatu tempat
            tanpa foto-foto. Kita akan langsung mencari spot terbaik, kemudian
            mengabadikannya. Di Geosite Sipinsur banyak sekali spot foto yang
            dapat kamu ambil, misalnya saja latar keindahan dari Danau Toba itu
            sendiri. Tak jauh dari spot tersebut terdapat gardu pandang yang
            selalu menjadi incaran pengunjung yang datang. Kamu juga bisa
            berfoto bersama keindahan pohon pinus, atau jika kamu beruntung
            jangan lewatkan untuk berfoto dengan latar posisi awan yang berada
            di bawahmu.
          </p>

          {/* Gambar[1] tambahan besar */}
          {image && image[1] && (
            <img
              src={strapiUrl + image[1].url}
              alt={image[1].name}
              className="w-full h-150 object-cover rounded-xl shadow mb-6"
            />
          )}

          {/* Tulisan manual tambahan */}
          <p className="text-gray-700 my-6">
            Selain menikmati keindahan alam yang tersaji, kamu bisa ngadain
            piknik di sini. Lokasinya tepat berada di bawah rindangnya pohon
            pinus. Geosite Sipinsur juga menyediakan arena bermain untuk
            anak-anak. Selain dijadikan lokasi piknik, rindangnya pohon pinus
            juga sering dijadikan tempat untuk mendirikan tenda. Areanya cukup
            luas, sehingga bisa menampung banyak tenda dalam satu waktu. Untuk
            kamu yang akan melakukan kegiatan camping di Geosite Sipinsur, harus
            siap dengan udara dingin yang akan menusukmu hingga ke tulang.
            Karena udaranya bisa mencapai 17 derajat celsius.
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
                  <li>@lg_Jineo</li>
                  <li>@lg_rOne01</li>
                  <li>@lg_tumbolo</li>
                  <li>@lg_sipinsur02</li>
                  <li>@lg_Geosite</li>
                </ul>
              </div>

              {/* Kontak */}
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📞 Kontak</h3>
                <p>Admin 1: 0812 0002 6987</p>
                <p>Admin 2: 0812 6482 3248</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:Tobalake@gmail.com"
                    className="text-blue-600 underline"
                  >
                    Geosite_sipinsur4i@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Alamat */}
          <div className="text-center text-sm text-gray-600 mt-4">
            <p>
              <strong>Lokasi:</strong> Parulohan, Kec. Paranginan, Kabupaten
              Humbang Hasundutan, Sumatera Utara
            </p>
            <p>
              Cara ke Sana: dari kota Medan, biasanya akan menghabiskan waktu
              sekitar 8 jam perjalanan
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
