import React, { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";

function App() {
  const [books, setBooks] = useState([]);

  // Function to fetch books
  const fetchBooks = async (title) => {
    const response = await fetch(
      `https://openlibrary.org/search.json?title=${title}`
    );
    const data = await response.json();
    setBooks(data.docs);
  };

  return (
    <div className="app">
      <h1>📚 Book Finder</h1>
      <SearchBar onSearch={fetchBooks} />
      <BookList books={books} />
    </div>
  );
}

export default App;
