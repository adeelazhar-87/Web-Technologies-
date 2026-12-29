import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import { Card, Status } from "../components/Layout";

export function ProductList() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [state, setState] = useState("loading");
  useEffect(() => {
    let cancelled = false;
    api(`/products?limit=50&search=${encodeURIComponent(search)}`)
      .then(j => { if (!cancelled) { setItems(j.data); setState("ready"); } })
      .catch(e => { if (!cancelled) setState(e.message); });
    return () => { cancelled = true; };
  }, [search]);
  return <>
    <input placeholder="Search products" value={search} onChange={e => setSearch(e.target.value)} />
    {state !== "ready" ? <Status state={state} /> : <div className="grid">{items.map(p =>
      <Card key={p._id} title={p.name}><p>PKR {p.price}</p><p>{p.stock > 0 ? "In stock" : "Out of stock"}</p><Link to={`/products/${p._id}`}>Details</Link></Card>)}</div>}
  </>;
}

function ProductForm({ initial = { name: "", price: "", category: "phone", stock: 1 }, onSave, label }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault(); setError("");
    try { await onSave({ name: form.name, category: form.category, price: Number(form.price), stock: Number(form.stock) }); }
    catch (err) { setError(err.message); }
  }
  return <form onSubmit={submit}>
    {["name", "price", "category", "stock"].map(k => <input key={k} placeholder={k} required type={k === "price" || k === "stock" ? "number" : "text"} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />)}
    <button>{label}</button>{error && <Status state={error} />}
  </form>;
}

export function AddProduct() {
  const navigate = useNavigate();
  return <><h1>Add product</h1><ProductForm label="Add" onSave={async body => { await api("/products", { method: "POST", body }); navigate("/products"); }} /></>;
}

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [state, setState] = useState("loading");
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    api(`/products/${id}`).then(j => { setProduct(j.data); setState("ready"); }).catch(e => setState(e.message));
  }, [id]);
  if (state !== "ready") return <Status state={state} />;
  async function remove() {
    try { await api(`/products/${id}`, { method: "DELETE" }); navigate("/products"); }
    catch (e) { setError(e.message); }
  }
  return <>
    <h2>{product.name}</h2><p>PKR {product.price} | {product.category} | stock {product.stock}</p>
    <button onClick={() => setEditing(!editing)}>Edit</button><button onClick={remove}>Delete</button>
    {error && <Status state={error} />}
    {editing && <ProductForm initial={product} label="Save" onSave={async body => { const j = await api(`/products/${id}`, { method: "PUT", body }); setProduct(j.data); setEditing(false); }} />}
    <p><Link to="/products">Back to list</Link></p>
  </>;
}
