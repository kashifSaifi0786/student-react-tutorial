import { useState } from "react";
import BookCard from "../Components/BookCard";
import "../Styles/Components.css";

const Home = ({ books, onDeleteBook, onStatusChange }) => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredBooks = books.filter((book) => {
    const searchMatch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.genre.toLowerCase().includes(search.toLowerCase());

    const statusMatch = filterStatus === "all" || book.status === filterStatus;

    return searchMatch && statusMatch;
  });

  return (
    <div className="book-container">
      <h1>My Book Collection</h1>

      <div className="filter-section">
        <input
          type="text"
          placeholder="Search by title, author or genre"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Books</option>
          <option value="want-to-read">Want to Read</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {filteredBooks.length > 0 ? (
        <div className="book-list">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onDeleteBook={onDeleteBook}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      ) : (
        <p className="empty-message">No books found.</p>
      )}
    </div>
  );
};

export default Home;
