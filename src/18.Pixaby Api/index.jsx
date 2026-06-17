import React, { useEffect, useState } from "react";
import SearchBar from "./label/searchbar.jsx";
import ImageCard from "./cards/image.jsx";
import Footer from "./label/footer.jsx";
import Pagination from "./Pagination/index.jsx";
import "./index.css";

const Index = () => {
  const [images, setImages] = useState([]);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("Lion");

  const API_KEY = "56263355-5bf3546611b1ca08af9666ff3";

  const fetchImages = async (query, page = 1) => {
    if (!query) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://pixabay.com/api/?key=${API_KEY}&q=${query}&image_type=photo&page=${page}&per_page=8`
      );

      const result = await response.json();

      setData(result);
      setImages(result.hits);
      setSearchTerm(query);
      setCurrentPage(page);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchImages("Lion", 1);
  }, []);

  const handlePrev = () => {
    if (currentPage > 1) {
      fetchImages(searchTerm, currentPage - 1);
    }
  };

  const handleNext = () => {
    if (
      data &&
      currentPage < Math.ceil(data.totalHits / 8)
    ) {
      fetchImages(searchTerm, currentPage + 1);
    }
  };

  return (
    <div className="container">
      <h1>Pixabay Image Search</h1>

      <SearchBar
        onSearch={(query) => fetchImages(query, 1)}
      />

      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <>
          {data && data.totalHits === 0 ? (
            <h2>No images found!</h2>
          ) : (
            <>
              <div className="gallery">
                {images.map((image) => (
                  <ImageCard
                    key={image.id}
                    image={image}
                  />
                ))}
              </div>

              {data && data.totalHits > 0 && (
                <Pagination
                  handlePrev={handlePrev}
                  handleNext={handleNext}
                  currentPage={currentPage}
                  data={data}
                />
              )}
            </>
          )}
        </>
      )}

      <Footer />
    </div>
  );
};

export default Index;