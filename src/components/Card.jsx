import { useState } from "react";
import { Link } from "react-router-dom";
import Photo from "./Photo";

function Card({ product, onAdd }) {
  const [added, setAdded] = useState(false);

  const add = () => {
    onAdd();
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <article className="card">
      <Link to={`/products/${product.id}`}>
        <Photo src={product.images[0]} alt="" />
        <h4>{product.title}</h4>
      </Link>
      <p className="price">{product.price}€</p>
      <button className={added ? "added" : ""} onClick={add}>
        {added ? "U shtua" : "+ Shporta"}
      </button>
    </article>
  );
}

export default Card;
