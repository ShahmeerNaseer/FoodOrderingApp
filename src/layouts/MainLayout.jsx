import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function MainLayout({ cart }) {
  return (
    <>
      <Navbar cart={cart} />
      <Outlet />
    </>
  );
}

export default MainLayout;