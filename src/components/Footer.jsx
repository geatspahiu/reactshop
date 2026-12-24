import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Link to="/" className="footer-name">Gjirafa Shop</Link>
        <p>
          Produktet dhe fotot janë nga <a href="https://dummyjson.com">dummyjson.com</a>.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
