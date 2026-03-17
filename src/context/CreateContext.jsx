import { createContext, useReducer } from "react";

export const CartContext = createContext();

const initialState = {
  cart: []
};

const cartReducer = (state, action) => {

  switch (action.type) {

    case "ADD":
      const exist = state.cart.find(item => item.id === action.payload.id);

      if (exist) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }

      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };

    case "REMOVE":
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };

    case "INCREMENT":
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };

    case "DECREMENT":
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {

  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ cart: state.cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};