import React, { useEffect, useState } from "react";
import Navbar from "../componen/Navbar";
import Footer from "../componen/footer";
import Pagination from "../componen/Pagination";

export default function Galery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);

  const pageSize = 8;
  const API_TOKEN = "1ae7d77efbebcd0c120c43b2caf947e7123b03f49a427254000b171c32f07f0279bc1d23cce4b8389170b1f9fdbe384d5661a35a1e420096a9bdb1cd8e321c3fc63d20d48ddc678a09d237a11c6a65cba98823eb48ae409f7f170c977271ee4fe51ef1389ef3831be942d7e20e274deadefd7ea134069f66aece3f5d2d644d4d";
  const API_URL = `http://localhost:1337/api/galerys?populate=*&pagination[page]=${page}&pagination[pageSize]=${pageSize}`;

  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${API_TOKEN}`,
          },
        });

        const data = await response.json();
        const fetchedImages = data.data.flatMap((item) => item.image);
        setImages(fetchedImages);
        setPageCount(data.meta.pagination.pageCount);
      } catch (error) {
        console.error("Error fetching images:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [page]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />
      <div className="bg-sky-100 w-full min-h-screen p-4">
        {loading ? (
          <div className="text-center text-xl font-medium text-gray-700">
            Loading gallery...
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {images.map((img, index) => (
                <div
                  key={index}
                  className="w-full h-64 overflow-hidden rounded-lg shadow-md"
                >
                  <img
                    src={`http://localhost:1337${img.url}`}
                    alt={img.name || `Image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Use the Pagination component */}
            <Pagination
              page={page}
              pageCount={pageCount}
              onPageChange={(newPage) => setPage(newPage)}
            />
          </>
        )}

        <Footer />
      </div>
    </div>
  );
}
