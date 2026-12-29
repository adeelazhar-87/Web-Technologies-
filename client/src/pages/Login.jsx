import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    try {
      const j = await api("/auth/login", { method: "POST", body: { username, password } });
      sessionStorage.setItem("token", j.data.token);
      navigate("/products");
    } catch (err) { setError(err.message); }
  }
  return <form onSubmit={submit}><h1>Login</h1>
    <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
    <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
    <button>Login</button><p className="error">{error}</p></form>;
}
