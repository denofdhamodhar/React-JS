import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../components/Home";
import Login from "../Forms/Login";
import Singup from "../Forms/Signup";
import Checkbox from "../components/Checkbox";
import Layout from "./Layout";
import Counter from "../components/Counter";
import { Provider } from "react-redux";
import store from "../store/store";
import Products from "../components/Products";

function Router() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" Component={Layout}>
            <Route index Component={Home} />
            <Route path="/login" Component={Login} />
            <Route path="/Signup" Component={Singup} />
            <Route path="/checkbox" Component={Checkbox} />
            <Route path="/counter" Component={Counter} />
            <Route path="/products" Component={Products} />
          </Route>
          <Route
            path="*"
            element={<h5 className="text-center mt-10">Page not found</h5>}
          />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default Router;
