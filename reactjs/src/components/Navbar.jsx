import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function Navbar() {
  let counter = useSelector((state) => state.counter);
  const [dataok, setDataok] = useState(null);
  useEffect(() => {
    let data = localStorage.getItem("user");
    setDataok(data);
  }, [dataok]);

  function reset() {
    localStorage.clear();
    window.location.reload();
  }

  return (
    <nav className="navbar navbar-expand-lg bg-dark px-4" data-bs-theme="dark">
      <div className="container p-2">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo01"
          aria-controls="navbarTogglerDemo01"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
          <a className="navbar-brand" href="#">
            React Router Dom
          </a>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item mx-2">
              <a className="nav-link" href="/">
                Home
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link" href="/login">
                Login
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link" href="/signup">
                Signup
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link" href="/checkbox">
                Checkbox
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link" href="/products">
                Products
              </a>
            </li>
            <li className="nav-item mx-2">
              <a className="nav-link" href="/counter">
                Redux Counter {counter}
              </a>
            </li>
            {dataok == 1 && (
              <li className="nav-item mx-2">
                <button onClick={reset} className="btn btn-warning">
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
