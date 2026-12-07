import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./Styles/App.css";

import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import AddBook from "./pages/AddBook";
import Stats from "./pages/Stats";

import useBooks from "./Hooks/useBooks";

const App = () => {
  const {
    books,
    handleAddBook,
    handleDeleteBook,
    handleEditBook,
    handleStatusChange,
  } = useBooks();

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              books={books}
              onDeleteBook={handleDeleteBook}
              onStatusChange={handleStatusChange}
            />
          }
        />

        <Route
          path="/add-book"
          element={
            <AddBook
              books={books}
              onAddBook={handleAddBook}
              onEditBook={handleEditBook}
            />
          }
        />

        <Route
          path="/edit-book/:id"
          element={
            <AddBook
              books={books}
              onAddBook={handleAddBook}
              onEditBook={handleEditBook}
            />
          }
        />

        <Route path="/stats" element={<Stats books={books} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
