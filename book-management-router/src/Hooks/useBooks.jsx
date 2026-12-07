
import { useState, useEffect } from "react";

const useBooks = () => {

  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("books");

    return savedBooks
      ? JSON.parse(savedBooks)
      : [
          {
            id: 1,
            title: "React Basics",
            author: "Harshita",
            genre: "Technology",
            status: "completed",
          },
          {
            id: 2,
            title: "JavaScript",
            author: "Manshi",
            genre: "Programming",
            status: "reading",
          },
        ];
  });

  // Save books in localStorage
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  // Add Book
  const handleAddBook = (newBook) => {
    setBooks([...books, newBook]);
  };

  // Delete Book
  const handleDeleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Edit Book
  const handleEditBook = (updatedBook) => {
    setBooks(
      books.map((book) =>
        book.id === updatedBook.id ? updatedBook : book
      )
    );
  };

  // Change Book Status
  const handleStatusChange = (id, newStatus) => {
    setBooks(
      books.map((book) =>
        book.id === id
          ? { ...book, status: newStatus }
          : book
      )
    );
  };

  return {
    books,
    handleAddBook,
    handleDeleteBook,
    handleEditBook,
    handleStatusChange,
  };
};

export default useBooks;
