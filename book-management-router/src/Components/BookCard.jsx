
import { Link } from "react-router-dom";

const BookCard = ({ book, onDeleteBook, onStatusChange }) => {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>

      <p>Author: {book.author}</p>
      <p>Genre: {book.genre}</p>

      <label>Status:</label>

      <select
        value={book.status}
        onChange={(e) =>
          onStatusChange(book.id, e.target.value)
        }
      >
        <option value="want-to-read">Want to Read</option>
        <option value="reading">Reading</option>
        <option value="completed">Completed</option>
      </select>

      <div className="card-buttons">
        <Link to={`/edit-book/${book.id}`}>
          <button className="edit-btn" type="button">
            Edit
          </button>
        </Link>

        <button
          className="delete-btn"
          type="button"
          onClick={() => onDeleteBook(book.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;
