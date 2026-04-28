import { Link } from "react-router-dom";

function Navbar({ cartCount, user, setUser }) {
  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: "15px" }}>
        Home
      </Link>

      <Link to="/cart" style={{ marginRight: "15px" }}>
        Cart ({cartCount})
      </Link>

      {user ? (
        <>
          <Link to="/orders" style={{ marginRight: "15px" }}>
            My Orders
          </Link>

          <span style={{ marginRight: "10px" }}>
            Logged in
          </span>

          <button onClick={() => setUser(null)}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ marginRight: "10px" }}>
            Login
          </Link>
          <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
