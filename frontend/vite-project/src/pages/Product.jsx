import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "../component/card.jsx";

function Product() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]); // local cart state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  if (loading) return <p className="text-center mt-10">Loading products...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Products</h1>

      <div className="flex flex-wrap justify-center">
        {products.map((product) => (
          <Card
            key={product._id}
            title={product.name}
            description={product.description}
            catagory={product.catagory}
            onAdd={() => addToCart(product)} // pass handler to Card
          />
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4 text-center">Cart</h2>

      {cart.length === 0 ? (
        <p className="text-center">Cart is empty</p>
      ) : (
        <div className="flex flex-col gap-4 items-center">
          {cart.map((item) => (
            <div
              key={item._id}
              className="bg-white p-4 rounded shadow w-80 flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p>{item.description}</p>
                <p className="font-bold">{item.catagory}</p>
              </div>
              <button
                onClick={() => removeFromCart(item._id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
}

export default Product;
