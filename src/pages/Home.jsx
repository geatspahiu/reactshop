import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import Photo from "../components/Photo";

const API = "https://dummyjson.com/products?limit=12";
const SOFA_ID = 12;
const categories = {
  beauty: "Kozmetikë",
  fragrances: "Parfume",
  furniture: "Mobilie",
};

function Home({ onAdd }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const searchRef = useRef(null);

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("Gabim " + res.status);
        return res.json();
      })
      .then((data) => setProducts(data.products))
      .catch(() => setError("Nuk u morën produktet. Kontrollo internetin."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="container status loader">Duke marrë produktet…</p>;
  if (error) return <p className="container status error">{error}</p>;

  const shown = products.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));
  const prices = products.map((p) => p.price);
  const sofa = products.find((p) => p.id === SOFA_ID);

  return (
    <>
      <header className="hero">
        <div className="container">
          <h1>Kozmetikë, parfume dhe mobilie</h1>
          <div className="hero-text">
            <p>
              {products.length} produkte, nga {Math.min(...prices)}€ deri në {Math.max(...prices)}€.
            </p>
            <Link to={`/products/${SOFA_ID}`} className="button">Shiko divanin</Link>
          </div>
          <Photo src={sofa.images[0]} alt={sofa.title} />
        </div>
      </header>

      <div className="container search-row">
        <h2>Produktet</h2>
        <div className="search">
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kërko produktin…"
            aria-label="Kërko produktin"
          />
          <button onClick={() => searchRef.current.focus()}>Kërko</button>
        </div>
      </div>

      {shown.length === 0 && (
        <p className="container status">Asgjë për “{query}”. Provo një fjalë tjetër.</p>
      )}

      {Object.entries(categories).map(([id, name]) => {
        const items = shown.filter((p) => p.category === id);
        if (items.length === 0) return null;

        return (
          <section className={`category ${id}`} key={id}>
            <div className="container">
              <h3>{name}</h3>
              <div className="grid">
                {items.map((p) => <Card key={p.id} product={p} onAdd={onAdd} />)}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}

export default Home;
