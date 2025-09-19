import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white py-10 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* About */}
        <div>
          <h3 className="text-lg font-semibold mb-4">About</h3>
          <p className="text-sm leading-relaxed">
            Hari ini, Danau Toba tidak hanya menjadi tempat wisata, tetapi juga ikon kebanggaan Indonesia yang diakui{" "}
            <span className="font-bold">UNESCO sebagai Global Geopark</span>
          </p>
        </div>

        {/* Navigation Links + 2 Gambar */}
        <div className="flex flex-col items-center">
          <ul className="hidden md:flex items-center gap-[30px] font-medium mb-6">
            {[
              { name: "Home", path: "/" },
              { name: "Location", path: "/lokasi" },
              { name: "Destination", path: "/destinasi" },
              { name: "Gallery", path: "/galery" },
            ].map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="relative group transition py-2"
                >
                  {item.name}
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-white transition-all group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Tambahan 2 gambar */}
          <div className="flex gap-4">
            <img
              src="/wbi.png"
              alt="Logo 1"
              className="w-50 h-40 object-contain rounded shadow-md"
            />
            <img
              src="/kemnaker.png"
              alt="Logo 2"
              className="w-50 h-40 object-contain rounded shadow-md"
            />
          </div>
        </div>

        {/* Contact / Service */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Service</h3>
          <div className="flex flex-col space-y-3">
            <div className="bg-gray-300 text-black px-4 py-2 rounded text-center text-sm">
              +62–838–0917–5557
            </div>
            <div className="bg-gray-300 text-black px-4 py-2 rounded text-center text-sm">
              ramessurbakti@gmail.com
            </div>
            <div className="bg-gray-300 text-black px-4 py-2 rounded text-center text-sm">
              ramses_surbakti
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
