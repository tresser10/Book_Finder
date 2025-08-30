import React, { useState, useContext } from "react";
import { BookContext } from "../context/BookContext";
import "./SearchBar.css"; // <-- import plain CSS

function SearchBar() {
  const { dispatch } = useContext(BookContext);
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState("title");

  const handleSearch = async () => {
    if (!query.trim()) return;

    dispatch({ type: "FETCH_START" });

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?${searchType}=${query}`
      );

      if (!response.ok) throw new Error("Network error");

      const data = await response.json();
      if (data.docs.length === 0) {
        dispatch({ type: "FETCH_EMPTY" });
      } else {
        dispatch({ type: "FETCH_SUCCESS", payload: data.docs });
      }
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: error.message });
    }
  };

  return (
    <div className="search-container">
      {/* search type selector */}
      <select
        value={searchType}
        onChange={(e) => setSearchType(e.target.value)}
      >
        <option value="title">Title</option>
        <option value="author">Author</option>
        <option value="isbn">ISBN</option>
        <option value="subject">Subject</option>
      </select>

      {/* animated search button & input */}
      <input type="checkbox" id="search-btn" />
      <label htmlFor="search-btn" onClick={handleSearch}>Search</label>
      <input
        id="search-bar"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search books by ${searchType}...`}
      />
    </div>
  );
}

export default SearchBar;
