import { useState, useEffect } from "react";
import "./index.css";

const App = () => {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debounce, setDebounce] = useState("");
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const recordsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetch("https://makeup-api.herokuapp.com/api/v1/products.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounce(searchTerm);
    }, 1000);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredData = data.filter((item) => {
    const matchesSearch = item.name
      ?.toLowerCase()
      .includes(debounce.toLowerCase());

    const matchesBrand =
      filter === "" ||
      item.brand?.toLowerCase() === filter.toLowerCase();

    return matchesSearch && matchesBrand;
  });

  const totalPages =
    Math.ceil(filteredData.length / recordsPerPage) || 1;

  const startIndex =
    (currentPage - 1) * recordsPerPage;

  const currentRecords = filteredData.slice(
    startIndex,
    startIndex + recordsPerPage
  );

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  if (loading) {
    return <h1>Loading Products...</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  return (
    <div className="Main-App">
      <nav className="Navbar">
        <h1>💄 Makeup Store</h1>
      </nav>

      <div className="controls">
        <input
          type="text"
          placeholder="Search Products..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Brands</option>
          <option value="maybelline">Maybelline</option>
          <option value="covergirl">Covergirl</option>
          <option value="nyx">NYX</option>
          <option value="clinique">Clinique</option>
          <option value="colourpop">ColourPop</option>
        </select>
      </div>

      <div className="App">
        {currentRecords.length > 0 ? (
          currentRecords.map((item) => (
            <div className="card" key={item.id}>
              <img
                src={
                  item.image_link ||
                  "https://via.placeholder.com/250"
                }
                alt={item.name}
              />

              <h3>{item.name}</h3>

              <p>
                {item.description
                  ? item.description.slice(0, 100) + "..."
                  : "No description available"}
              </p>

              <h2>${item.price || "N/A"}</h2>

              <span>{item.product_type}</span>

              <button
                onClick={() =>
                  window.open(
                    item.product_link,
                    "_blank"
                  )
                }
              >
                View Product
              </button>
            </div>
          ))
        ) : (
          <h2>No Products Found</h2>
        )}
      </div>

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={handlePrev}
        >
          Prev
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;