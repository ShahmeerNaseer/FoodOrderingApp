import { Link } from "react-router-dom";

function Navbar({ cart }) {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/menu">Menu</Link>
      <Link to="/cart">
        Cart ({cart.reduce((a, item) => a + item.quantity, 0)})
      </Link>
    </nav>
  );
}

export default Navbar;