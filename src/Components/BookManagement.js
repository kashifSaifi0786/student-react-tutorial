import { useEffect, useState } from "react";
import "../Styles/BookManagement.css";

const initialForm = {
  title: "",
  authorname: "",
  genre: "",
  status: "",
};

const initialBooks = [
  {
    id: 1,
    title: "The Alchemist",
    authorname: "Paulo Coelho",
    genre: "Fiction",
    status: "Completed",
  },
  {
    id: 2,
    title: "Atomic Habits",
    authorname: "James Clear",
    genre: "Educational",
    status: "Reading",
  },
  {
    id: 3,
    title: "The Notebook",
    authorname: "Nicholas Sparks",
    genre: "Romance",
    status: "Want to Read",
  },
  {
    id: 4,
    title: "Gone Girl",
    authorname: "Gillian Flynn",
    genre: "Mystery",
    status: "Reading",
  },
  {
    id: 5,
    title: "Dracula",
    authorname: "Bram Stoker",
    genre: "Horror",
    status: "Completed",
  },
  {
    id: 6,
    title: "Harry Potter",
    authorname: "J.K. Rowling",
    genre: "Fiction",
    status: "Want to Read",
  },
  {
    id: 7,
    title: "Pride and Prejudice",
    authorname: "Jane Austen",
    genre: "Romance",
    status: "Completed",
  },
  {
    id: 8,
    title: "The Silent Patient",
    authorname: "Alex Michaelides",
    genre: "Mystery",
    status: "Want to Read",
  },
];

const BookManagement = () => {
  const [data, setData] = useState(initialForm);
  const [genreFilter, setGenreFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [error, setError] = useState({});
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("books");

    return savedBooks ? JSON.parse(savedBooks) : initialBooks;
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value,
    });

    setError({
      ...error,
      [name]: "",
    });
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};

    if (data.title.trim() === "") {
      newErrors.title = "Title is required";
    }

    if (data.authorname.trim() === "") {
      newErrors.authorname = "Author name is required";
    }

    if (data.genre === "") {
      newErrors.genre = "Please select a genre";
    }

    if (data.status === "") {
      newErrors.status = "Please select a status";
    }

    setError(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Add and Update Book
  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    if (editId === null) {
      const newBook = {
        id: Date.now(),
        ...data,
      };

      setBooks([...books, newBook]);
    } else {
      handleUpdate();
    }

    setData(initialForm);
    setError({});
  };

  // Save Books in LocalStorage
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  // Update Book
  const handleUpdate = () => {
    const updateBooks = books.map((book) =>
      book.id === editId ? { ...data, id: editId } : book,
    );

    setBooks(updateBooks);
    setEditId(null);
  };

  // Edit Book
  const handleEdit = (id) => {
    const selectedBook = books.find((book) => book.id === id);

    setData({ ...selectedBook });
    setEditId(id);
    setError({});
  };

  // Delete Book
  const handleDelete = (id) => {
    setBooks(books.filter((book) => book.id !== id));

    if (editId === id) {
      setData(initialForm);
      setEditId(null);
      setError({});
    }
  };

  // Change Reading Status
  const handleStatusChange = (id, newStatus) => {
    const updatedBooks = books.map((book) =>
      book.id === id ? { ...book, status: newStatus } : book,
    );

    setBooks(updatedBooks);
  };

  // Search and Filter
  const filteredBooks = books.filter((book) => {
    const searchBooks = book.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesGenre = genreFilter === "All" || book.genre === genreFilter;

    const matchesStatus =
      statusFilter === "All" || book.status === statusFilter;

    return searchBooks && matchesGenre && matchesStatus;
  });

  // Statistics
  const totalBooks = books.length;

  const readingBooks = books.filter((book) => book.status === "Reading").length;

  const completedBooks = books.filter(
    (book) => book.status === "Completed",
  ).length;

  const wantToReadBooks = books.filter(
    (book) => book.status === "Want to Read",
  ).length;

  // Cancel Edit
  const handleCancel = () => {
    setData(initialForm);
    setEditId(null);
    setError({});
  };

  return (
    <div className="book-container">
      <h1>Book Management System</h1>

      {/* Statistics */}

      <h2>Reading Statistics</h2>

      <div className="statistics">
        <div className="stat-card">
          <h3>Total Books</h3>
          <p>{totalBooks}</p>
        </div>

        <div className="stat-card">
          <h3>Currently Reading</h3>
          <p>{readingBooks}</p>
        </div>

        <div className="stat-card">
          <h3>Completed Books</h3>
          <p>{completedBooks}</p>
        </div>

        <div className="stat-card">
          <h3>Want to Read</h3>
          <p>{wantToReadBooks}</p>
        </div>
      </div>

      {/* Add Book Form */}

      <div className="book-form">
        <h2>{editId === null ? "Add New Book" : "Update Book"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Enter book title"
            value={data.title}
            onChange={handleChange}
          />

          {error.title && <p className="error">{error.title}</p>}

          <input
            type="text"
            name="authorname"
            placeholder="Enter author name"
            value={data.authorname}
            onChange={handleChange}
          />

          {error.authorname && <p className="error">{error.authorname}</p>}

          <select name="genre" value={data.genre} onChange={handleChange}>
            <option value="">Select Genre</option>
            <option value="Fiction">Fiction</option>
            <option value="Romance">Romance</option>
            <option value="Mystery">Mystery</option>
            <option value="Horror">Horror</option>
            <option value="Educational">Educational</option>
          </select>

          {error.genre && <p className="error">{error.genre}</p>}

          <select name="status" value={data.status} onChange={handleChange}>
            <option value="">Select Status</option>
            <option value="Want to Read">Want to Read</option>
            <option value="Reading">Reading</option>
            <option value="Completed">Completed</option>
          </select>

          {error.status && <p className="error">{error.status}</p>}

          <div className="form-buttons">
            <button type="submit">
              {editId === null ? "Add Book" : "Update Book"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Search and Filters */}

      <h2>Book Collection</h2>

      <div className="filter-section">
        <input
          type="text"
          value={search}
          placeholder="Search by title..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
        >
          <option value="All">All Genres</option>
          <option value="Fiction">Fiction</option>
          <option value="Romance">Romance</option>
          <option value="Mystery">Mystery</option>
          <option value="Horror">Horror</option>
          <option value="Educational">Educational</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Want to Read">Want to Read</option>
          <option value="Reading">Reading</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Display Book List */}

      {filteredBooks.length === 0 ? (
        <p className="empty-message">No Books Found!</p>
      ) : (
        <div className="book-list">
          {filteredBooks.map((book) => (
            <div className="book-card" key={book.id}>
              <h3>{book.title}</h3>

              <p>
                <strong>Author:</strong> {book.authorname}
              </p>

              <p>
                <strong>Genre:</strong> {book.genre}
              </p>

              <label>Reading Status</label>

              <select
                value={book.status}
                onChange={(e) => handleStatusChange(book.id, e.target.value)}
              >
                <option value="Want to Read">Want to Read</option>
                <option value="Reading">Reading</option>
                <option value="Completed">Completed</option>
              </select>

              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(book.id)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(book.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookManagement;
