import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar bg-primary px-4">

      <h4 className="text-white">Ekart</h4>

      <div>
        <Link className="btn btn-light me-2" to="/">Home</Link>
        <Link className="btn btn-warning" to="/cart">Cart</Link>
      </div>

    </nav>
  );
};

export default Navbar;