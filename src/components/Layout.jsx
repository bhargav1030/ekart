
import { Outlet } from "react-router-dom";
import Navbar from "./NavBar";

const Layout = () => {
  return (
    <>
      <Navbar/>

      <div className="container mt-4">
        <Outlet />
      </div>
    </>
  );
};

export default Layout;