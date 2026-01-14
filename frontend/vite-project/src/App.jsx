import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Product from "./pages/Product";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateProduct from "./pages/Create";
import Cart from "./pages/Cart";

function App() {
  return (
    <Router>
      <Header />

      <div className="p-4">
        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create-product" element={<CreateProduct />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
