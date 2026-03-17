import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./components/Home";
import Layout from "./components/layout";
import Cart from "./components/cart";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "cart",
        element: <Cart/>
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;