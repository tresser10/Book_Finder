import React, { useContext } from "react";
import { BookContext } from "../context/BookContext";
import BookItem from "./BookItem";

function BookList() {
  const { state } = useContext(BookContext);
  const { loading, error, books, empty } = state;

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>⚠ {error}</p>;
  if (empty) return <p>No results found. Try another search.</p>;

  return (
    <div className="book-list">
      {books.map((book, idx) => (
        <BookItem key={idx} book={book} />
      ))}
    </div>
  );
}

export default BookList;
