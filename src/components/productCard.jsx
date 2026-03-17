import { useContext } from "react";
import { CartContext } from "../context/CreateContext";



const ProductCard = ({ product }) => {

  // const { addToCart } = useContext(CartContext);s
  const { dispatch} = useContext(CartContext);

  return (
    <div className="card shadow">
      <img src={product.image} className="card-img-top" height="200" />

      <div className="card-body text-center">
        <h5>{product.title}</h5>
        <p>₹ {product.price}</p>

        <button
          className="btn btn-success"
          onClick={() => dispatch({ type: "ADD", payload: product })}
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;