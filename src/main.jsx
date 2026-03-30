import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { Login } from "./Component/Login/Login.jsx";
import { Home } from "./Component/Home/Home.jsx";
import { SignUp } from "./Component/SignUp/Signup.jsx";
import { Houses } from "./Component/Houses/Houses.jsx";
import { Rooms } from "./Component/Rooms/Rooms.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Home />} />
      <Route path="Login" element={<Login />} />
      <Route path="Signup" element={<SignUp />} />
      <Route path="Houses" element={<Houses />} />
      <Route path="Rooms" element={<Rooms />} />
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
