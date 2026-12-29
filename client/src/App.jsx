import { Routes, Route } from "react-router-dom";
import { Header, Footer } from "./components/Layout";
import Home, { NotFound } from "./pages/Home";
import { ProductList, ProductDetail, AddProduct } from "./pages/Products";
import Login from "./pages/Login";
import Students from "./pages/Students";
export default function App() {
  return <><Header /><main><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<ProductList />} />
    <Route path="/products/:id" element={<ProductDetail />} />
    <Route path="/add" element={<AddProduct />} />
    <Route path="/login" element={<Login />} />
    <Route path="/students" element={<Students />} />
    <Route path="*" element={<NotFound />} />
  </Routes></main><Footer /></>;
}
