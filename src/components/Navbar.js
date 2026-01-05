import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#222", padding: "10px" }}>
      <Link to="/" style={{ color: "white", marginRight: "15px" }}>Home</Link>
      <Link to="/login" style={{ color: "white", marginRight: "15px" }}>Login</Link>
      <Link to="/products" style={{ color: "white", marginRight: "15px" }}>Products</Link>
      <Link to="/cart" style={{ color: "white" }}>Cart</Link>
    </nav>
  );
}

export default Navbar;
