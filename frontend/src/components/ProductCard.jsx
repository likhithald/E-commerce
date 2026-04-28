import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div>
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>
        <img src={product.image} width="200" />
        <hr />
      </div>
    </Link>
  );
}

export default ProductCard;

