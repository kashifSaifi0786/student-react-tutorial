import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../Styles/Components.css";

const AddBook = ({ books = [], onAddBook, onEditBook }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("want-to-read");

  useEffect(() => {
    if (id) {
      const editBook = books.find((book) => book.id === Number(id));

      if (editBook) {
        setTitle(editBook.title);
        setAuthor(editBook.author);
        setGenre(editBook.genre);
        setStatus(editBook.status);
      }
    }
  }, [id, books]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !genre.trim()) {
      alert("Please fill all fields");
      return;
    }

    const bookData = {
      id: id ? Number(id) : Date.now(),
      title,
      author,
      genre,
      status,
    };

    if (id) {
      onEditBook(bookData);
    } else {
      onAddBook(bookData);
    }

    navigate("/");
  };

  return (
    <div className="book-container">
      <h1>{id ? "Edit Book" : "Add New Book"}</h1>

      <form className="book-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="want-to-read">Want to Read</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
        </select>

        <div className="form-buttons">
          <button type="submit">{id ? "Update Book" : "Add Book"}</button>

          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBook;
