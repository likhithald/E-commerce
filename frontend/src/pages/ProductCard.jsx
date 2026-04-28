import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div>
      <h3>
        <Link to={`/product/${product.id}`}>
          {product.name}
        </Link>
      </h3>

      <p>₹{product.price}</p>
      <img src={product.image} width="200" />
      <hr />
    </div>
  );
}

export default ProductCard;
