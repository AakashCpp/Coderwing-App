import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">My Shop</h1>
      <nav className="space-x-4">
        <Link to="/" className="hover:text-gray-300">
          Products
        </Link>
        <Link to="/create-product" className="hover:text-gray-300">
          Create
        </Link>
        <Link to="/cart" className="hover:text-gray-300">
          Cart
        </Link>
        <Link to="/login" className="hover:text-gray-300">
          Login
        </Link>
        <Link to="/register" className="hover:text-gray-300">
          Register
        </Link>
      </nav>
    </header>
  );
}

export default Header;
