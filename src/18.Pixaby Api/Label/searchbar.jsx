import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("Lion");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        id="search"
        name="search"
        value={query}
        placeholder="Search images..."
        onChange={(e) =>
          setQuery(e.target.value)
        }
      />

      <button type="submit">
        Search
      </button>
    </form>
  );
};

export default SearchBar;