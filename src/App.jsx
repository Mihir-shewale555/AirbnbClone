import { Outlet } from "react-router-dom";
import "./App.css";
import { Home } from "./Component/Home/Home";
import { Login } from "./Component/Login/Login";
import { Nav } from "./Component/Nav/Nav";
import { SignUp } from "./Component/SignUp/Signup";

export const App = () => {
  return (
    <>
      <Nav />
      <Outlet/>
    </>
  );
};
