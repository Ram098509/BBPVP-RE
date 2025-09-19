import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import HeroSlider from "../componen/Heroslider";
import Footer from "../componen/footer";
import { Link } from "react-router-dom";

export default function Home() {
  const [lokasiList, setLokasiList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = "http://localhost:1337/api/lokasis?populate=*";
  const TOKEN = "1ae7d77efbebcd0c120c43b2caf947e7123b03f49a427254000b171c32f07f0279bc1d23cce4b8389170b1f9fdbe384d5661a35a1e420096a9bdb1cd8e321c3fc63d20d48ddc678a09d237a11c6a65cba98823eb48ae409f7f170c977271ee4fe51ef1389ef3831be942d7e20e274deadefd7ea134069f66aece3f5d2d644d4d";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        });

        if (!res.ok) {
          throw new Error("Gagal mengambil data dari API");
        }

        const result = await res.json();
        const data = result?.data || [];

        const formattedData = data.map((item) => ({
          id: item.id,
          documentId: item.documentId,
          image: item.image?.[0],
        }));

        setLokasiList(formattedData);
      } catch (err) {
        setError(err.message || "Terjadi kesalahan");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Routing manual berdasarkan documentId
  const getLinkByDocumentId = (documentId) => {
    if (documentId.includes("bmpdltv3")) return "/parapat";
    if (documentId.includes("xfylb2p7")) return "/hotel";
    if (documentId.includes("n27dv1cl")) return "/paropo";
    if (documentId.includes("yr4uumio")) return "/sipinsur";
    if (documentId.includes("tf23h08d")) return "/patung";
    return "/";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSlider />

      <section className="bg-[#eef7fd] py-10 px-4 md:px-20">
        {loading && <div className="text-center text-gray-600">Memuat data lokasi...</div>}
        {error && <div className="text-center text-red-500 font-semibold">{error}</div>}

        {!loading && !error && (
          <div className="overflow-x-auto">
            <div className="flex flex-nowrap gap-6 mb-10 w-[135%]">
              {lokasiList.map((lokasi) => {
                const image = lokasi.image;
                const imageUrl = image?.formats?.small?.url
                  ? `http://localhost:1337${image.formats.small.url}`
                  : `http://localhost:1337${image?.url}`;

                const to = getLinkByDocumentId(lokasi.documentId);

                return (
                  <Link key={lokasi.id} to={to}>
                    <img
                      src={imageUrl}
                      alt={image?.name || `Lokasi ${lokasi.id}`}
                      className="rounded-lg shadow-lg w-[450%] md:w-[450%] object-cover cursor-pointer transition-transform duration-300 hover:scale-105"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* WHY COME HERE */}
        <div className="bg-white p-6 md:p-10 rounded-lg shadow-md text-justify max-w-5xl mx-auto mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-green-700 mb-4">WHY COME HERE</h2>
          <p className="mb-4">
            Danau Toba adalah danau vulkanik terbesar di dunia dengan panorama yang menakjubkan, air jernih, dan udara sejuk pegunungan.
            Pulau Samosir di tengah danau dapat dikunjungi dan memberikan pengalaman unik yang ada, lengkap dengan desa tradisional dan budaya khas Batak.
          </p>
          <p className="mb-4">
            Saksikan tarian Tor-Tor, musik gondang, dan ukiran Batak yang mengandung makna filosofis dan sejarah.
          </p>
          <p>
            Dari trekking di perbukitan, berenang di danau, hingga sekadar bersantai menikmati sunset, semua ada di sini.
            Cicipi cita rasa khas seperti naniura, arsik ikan mas, atau kopi lintong yang terkenal di dunia.
            Kini semakin mudah dijangkau serta banyak penginapan dari homestay hingga resort mewah.
          </p>
        </div>

        {/* Bottom Section */}
        <div className="text-center">
          <img
            src="/patung.jpg"
            alt="Patung Sigale-gale"
            className="rounded-md shadow-md mx-auto mb-4 max-w-3xl w-full object-cover"
          />
          <h3 className="text-2xl font-bold">Lake Toba</h3>
          <p className="text-gray-600">Keindahan Alam & Budaya di Sumatera Utara</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
