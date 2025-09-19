import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";

export default function Gunung() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:1337/api/gunungs?populate=*", {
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
      .catch((err) => console.error("Error fetch gunung:", err));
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
          {/* Judul dari API */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            {title}
          </h1>

          {/* Deskripsi utama (manual) */}
          <p className="text-gray-700 mb-6">
            gunung suci di Tanah Batak yang sarat sejarah dan budaya. Dari
            panorama Danau Toba yang memukau hingga kisah asal-usul Si Raja Batak,
            jelajahi pengalaman spiritual dan wisata alam yang penuh makna.
          </p>

          {/* Gambar[0] + peta */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            {image && image[0] && (
              <img
                src={strapiUrl + image[0].url}
                alt={image[0].name}
                className="w-full md:w-[48%] h-64 object-cover rounded-lg shadow"
              />
            )}

            <iframe
              title="Google Map Pusuk Buhit"
              src={linkMap}
              className="w-full md:w-[48%] h-64 rounded-lg shadow"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          {/* Rating */}
          <div className="text-left md:text-center mb-4 text-gray-700">
            <p className="font-semibold">
              Rating: <span className="text-yellow-500">★★★★★★</span>
            </p>
          </div>

          {/* Deskripsi tambahan */}
          <p className="text-gray-700 mb-6">
            Setiap destinasi wisata punya kisahnya sendiri, dan di Tanah Batak,
            salah satu yang paling istimewa adalah Pusuk Buhit. Gunung ini bukan
            sekadar bentang alam yang indah, tetapi juga menjadi saksi bisu
            perjalanan sejarah dan budaya orang Batak sejak ratusan tahun lalu.
            Berdiri megah di sisi barat Danau Toba, Pusuk Buhit kerap disebut
            sebagai “gunung suci” karena dipercaya sebagai tempat lahirnya Si
            Raja Batak, nenek moyang dari berbagai marga Batak yang ada hingga
            sekarang. Tak heran, kawasan ini sering dijadikan tempat ziarah
            budaya, upacara adat, sekaligus destinasi wisata rohani. Namun, daya
            tarik Gunung ini tidak hanya berhenti pada nilai spiritualnya.
            Panorama alam dari ketinggian 1.800 mdpl ini sungguh memanjakan mata.
            Hamparan hijau bukit, langit biru, dan kilauan Danau Toba yang luas
            terlihat begitu menakjubkan. Tak sedikit wisatawan yang datang bukan
            hanya untuk menikmati alam, tetapi juga untuk merasakan ketenangan
            batin serta kedekatan dengan budaya lokal yang masih sangat terjaga.
          </p>

          {/* Gambar[1] besar */}
          {image && image[1] && (
            <img
              src={strapiUrl + image[1].url}
              alt={image[1].name}
              className="w-full h-100 object-cover rounded-xl shadow"
            />
          )}

          {/* Deskripsi tambahan */}
          <p className="text-gray-700 my-6">
            Selain nilai spiritual, Pusuk Buhit juga menawarkan panorama alam yang
            luar biasa. Terletak di sebelah barat Danau Toba, gunung ini memiliki
            ketinggian sekitar 1.800 meter di atas permukaan laut. Dari puncaknya,
            wisatawan bisa menyaksikan bentangan Danau Toba yang biru berkilau,
            desa-desa adat di sekitarnya, hingga hamparan bukit hijau yang
            menenangkan.
          </p>

          {/* Galeri bawah (ambil dari index 2–4) */}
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
                  <li>@lg_ajelica</li>
                  <li>@lg_adiguna</li>
                  <li>@lg_babo4</li>
                  <li>@lg_wisatalam</li>
                  <li>@lg_pusubuhit</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📞 Kontak</h3>
                <p>Admin 1: 0838 3221 4004</p>
                <p>Admin 2: 0812 6655 3565</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:Tobalake@gmail.com"
                    className="text-blue-600 underline"
                  >
                    mendakiliga@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Alamat */}
          <div className="text-center text-sm text-gray-600 mt-4">
            <p>
              <strong>Lokasi:</strong> Gunung Pusuk Buhit adalah sebuah gunung /
              puncak yang berada di Pulau Samosir, Sumatera Utara.
            </p>
            <p>
              Cara ke Sana: Medan ke Parapat, lalu menyeberang menggunakan feri ke
              Pulau Samosir. Dari pusat kota Pangururan, Anda dapat melanjutkan
              perjalanan darat sekitar 30-45 menit menuju kaki gunung.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
