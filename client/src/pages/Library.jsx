import React, { useEffect, useState } from "react";
import "./Library.css";
import axios from "axios";

const Library = () => {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://backend-1-ph00.onrender.com/getbooks");
      setBooks(response.data.books || []);
    } catch (err) {
      console.error("Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredBooks = books.filter(book =>
    book.BookName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="library-container">
      <h1 className="library-title">LIBRARY RESOURCES</h1>
      <input
        type="text"
        className="search-bar"
        placeholder="Search for books..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="table-wrapper">
          <table className="book-table">
            <thead>
              <tr>
                <th>Book Name</th>
                <th>Count</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((book, index) => (
                <tr key={index}>
                  <td>{book.BookName}</td>
                  <td>{book.BookCount}</td>
                </tr>
              ))}
              {filteredBooks.length === 0 && (
                <tr>
                  <td colSpan="2">No books found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Library;
