import { Link } from "react-router-dom";

function ErrorPage() {
  return (
    <section className="container error-page">
      <h1>404</h1>
      <div>
        <p>Kjo faqe nuk ekziston.</p>
        <Link to="/" className="button">Kthehu në Home</Link>
      </div>
    </section>
  );
}

export default ErrorPage;
