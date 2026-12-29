import { Link } from "react-router-dom";
export function Header() {
  return <header><b>Mobile Hub</b><nav><Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/add">Add product</Link><Link to="/login">Login</Link><Link to="/students">Student list</Link></nav></header>;
}
export function Footer() { return <footer>&copy; 2026 Mobile Hub</footer>; }
export function Card({ title = "Untitled", children }) { return <div className="card"><h3>{title}</h3>{children}</div>; }
export function Status({ state }) {
  if (state === "loading") return <p>Loading...</p>;
  return <p className="error">{state === "error" ? "Something went wrong." : state}</p>;
}
