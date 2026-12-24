import { Link, NavLink } from "react-router-dom";

function Navbar({ cart }) {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">Gjirafa Shop</Link>
        <div className="links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
        <span className="cart" role="status">
          Shporta <b key={cart}>{cart}</b>
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
