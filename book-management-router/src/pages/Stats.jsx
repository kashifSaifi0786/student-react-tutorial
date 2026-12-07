
import "../Styles/Components.css";

const Stats = ({ books }) => {
  const totalBooks = books.length;

  const wantToRead = books.filter(
    (book) => book.status === "want-to-read"
  ).length;

  const reading = books.filter(
    (book) => book.status === "reading"
  ).length;

  const completed = books.filter(
    (book) => book.status === "completed"
  ).length;

  return (
    <div className="book-container">
      <h1>Book Statistics</h1>

      <div className="statistics">
        <div className="stat-card">
          <h3>Total Books</h3>
          <p>{totalBooks}</p>
        </div>

        <div className="stat-card">
          <h3>Want to Read</h3>
          <p>{wantToRead}</p>
        </div>

        <div className="stat-card">
          <h3>Reading</h3>
          <p>{reading}</p>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <p>{completed}</p>
        </div>
      </div>
    </div>
  );
};

export default Stats;
