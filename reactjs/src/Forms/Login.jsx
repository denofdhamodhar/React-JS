import React, { useState } from "react";
import { Link } from "react-router-dom";
import { emailValidation, passwordValidation } from "../utils/Validations";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [formStatus, setFormStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    let errorCount = 0;
    let emailvalidcheck = emailValidation(email);
    if (emailvalidcheck == "success") {
      setEmailError("");
    } else {
      setEmailError(emailvalidcheck);
      errorCount++;
    }

    let passwordvalidcheck = passwordValidation(password);
    if (passwordvalidcheck == "success") {
      setPasswordError("");
    } else {
      setPasswordError(passwordvalidcheck);
      errorCount++;
    }

    console.log(errorCount);

    if (errorCount == 0) {
      let loginData = {
        email: email,
        password: password,
      };
      try {
        let response = await axios.post(
          "https://api.softwareschool.co/auth/login",
          loginData
        );
        console.log(response.data.message);
        setFormStatus(response.data.message);
      } catch (error) {
        console.log(error.message);
        setFormStatus(error.message);
      }
    }
  }

    if (formStatus == "OK"){
      let userid = 1;
      localStorage.setItem("user", userid);
    }

  return (
    <div className="container">
      <div className="row pt-4">
        <div className="col-4">
          <form className="p-3">
            <div>
              <h5 className="text-center mb-5">Login Form</h5>
            </div>
            <div className="mb-3">
              <label for="exampleInputEmail1" className="form-label">
                Email address
              </label>
              <input
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
              />
              <div className="text-danger mt-3">{emailError}</div>
            </div>
            <div className="mb-3">
              <label for="exampleInputPassword1" className="form-label">
                Password
              </label>
              <input
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                id="exampleInputPassword1"
              />
              <div className="text-danger mt-3">{passwordError}</div>
            </div>
            <button
              onClick={(e) => handleSubmit(e)}
              type="submit"
              className="btn btn-warning"
            >
              Submit
            </button>
            <Link to="/signup">
              <button className="btn btn-primary mx-2">Signup</button>
            </Link>
          </form>
        </div>
        <div className="col-4">
          {email.length > 0 && (
            <div>
              <div className="p-3">Email : {email}</div>
              <div className="mb-3 px-3">Password : {password}</div>
            </div>
          )}
        </div>
      </div>
      <div className="row col-4 p-3">
          {
            formStatus === "OK" && (window.location.href = "/")
          }
          {
            (formStatus !== "OK" && formStatus !== "") && <div className="alert alert-danger">{formStatus}</div>
          }
      </div>
    </div>
  );
}

export default Login;
