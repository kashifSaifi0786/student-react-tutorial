import { Link } from "react-router-dom";
import "../Styles/Navbar.css";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Home</Link>{" | "}
      <Link to="/add-book">Add New Book</Link>{" | "}
      <Link to="/stats">Stats</Link>
    </nav>
  );
};

export default Navbar;
