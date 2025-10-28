import React, { useState } from "react";
import BookCard from "./BookCard";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Please enter a book title.");
      return;
    }

    setLoading(true);
    setError("");
    setBooks([]);
    setSelectedBook(null);

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      if (data.docs.length === 0) {
        setError("No results found.");
      } else {
        setBooks(data.docs.slice(0, 10)); // limit to 10 results for cleaner UI
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="main-title">📚 Book Finder</h1>

      <div className="search-bar">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Search for a book title..."
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="books-list">
        {books.map((book) => (
          <BookCard
            key={book.key}
            title={book.title}
            authors={book.author_name ? book.author_name.join(", ") : "Unknown"}
            cover={
              book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "https://via.placeholder.com/100x150?text=No+Image"
            }
            onClick={() => setSelectedBook(book)}
          />
        ))}
      </div>

      {selectedBook && (
        <div className="book-details">
          <div className="details-content">
            <img
              src={
                selectedBook.cover_i
                  ? `https://covers.openlibrary.org/b/id/${selectedBook.cover_i}-L.jpg`
                  : "https://via.placeholder.com/150x220?text=No+Image"
              }
              alt={selectedBook.title}
            />
            <div className="details-text">
              <h2>{selectedBook.title}</h2>
              <p>
                <strong>Authors:</strong>{" "}
                {selectedBook.author_name
                  ? selectedBook.author_name.join(", ")
                  : "Unknown"}
              </p>
              <p>
                <strong>Publishers:</strong>{" "}
                {selectedBook.publisher
                  ? selectedBook.publisher.join(", ")
                  : "Unknown"}
              </p>
              <p>
                <strong>First Published:</strong>{" "}
                {selectedBook.first_publish_year || "Unknown"}
              </p>
              <button onClick={() => setSelectedBook(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
