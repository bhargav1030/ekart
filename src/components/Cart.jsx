import { useContext } from "react";
import { CartContext } from "../context/CreateContext";

const Cart = () => {

  const { cart, dispatch } = useContext(CartContext);

  const totalPrice = cart.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return <h4>Your cart is empty 🛒</h4>;
  }

  return (
    <div>

      <h3 className="mb-4">Your Cart</h3>

      {cart.map((item)=>(
        <div key={item.id} className="card mb-3 p-3 d-flex flex-row justify-content-between align-items-center">

          <div>
            <h5>{item.title}</h5>
            <p>₹ {item.price}</p>
          </div>

          {/* Quantity Controls */}
          <div className="d-flex align-items-center gap-2">

            <button 
              className="btn btn-secondary"
              onClick={() => dispatch({ type: "DECREMENT", payload: item.id })}
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button 
              className="btn btn-secondary"
              onClick={() => dispatch({ type: "INCREMENT", payload: item.id })}
            >
              +
            </button>

          </div>

          <div>
            <h6>₹ {item.price * item.quantity}</h6>
          </div>

          <button 
            className="btn btn-danger"
            onClick={()=>dispatch({ type: "REMOVE", payload: item.id })}
          >
            Remove
          </button>

        </div>
      ))}

      {/* Total */}
      <h4 className="mt-4">Total: ₹ {totalPrice}</h4>

    </div>
  );
};

export default Cart;