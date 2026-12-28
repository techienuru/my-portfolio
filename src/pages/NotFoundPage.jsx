import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main className="section-wrap message-page">
      <p className="eyebrow">404</p>
      <h1>This page isn’t here.</h1>
      <p>Check the address or head back to the portfolio.</p>
      <Link className="text-link" to="/">Return home →</Link>
    </main>
  );
}
