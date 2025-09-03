import React from "react";
import BookCard from "./BookCard";

function BookList({ books }) {
  return (
    <div className="book-list">
      {books.length > 0 ? (
        books.map((book, index) => (
          <BookCard key={index} book={book} />
        ))
      ) : (
        <p>No books found. Try searching for something!</p>
      )}
    </div>
  );
}

export default BookList;
