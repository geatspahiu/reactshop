import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Photo from "../components/Photo";

const categories = {
  beauty: "Kozmetikë",
  fragrances: "Parfume",
  furniture: "Mobilie",
};

function ProductDetails({ onAdd }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setProduct(null);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setProduct)
      .catch(() => setError("Produkti nuk u gjet."));
  }, [id]);

  if (error) return <p className="container status error">{error}</p>;
  if (!product) return <p className="container status loader">Duke marrë produktin…</p>;

  return (
    <article className="details">
      <div className="details-photo">
        <Photo src={product.images[0]} alt={product.title} />
      </div>
      <div className="details-text">
        <h1>{product.title}</h1>
        <p className="price">{product.price}€</p>
        <p>{product.description}</p>
        <p>Kategoria: {categories[product.category] || product.category}</p>
        <button onClick={onAdd}>+ Shporta</button>{" "}
        <button className="quiet" onClick={() => navigate("/")}>← Kthehu</button>
      </div>
    </article>
  );
}

export default ProductDetails;
