import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  emailValidation,
  nameValidation,
  passwordValidation,
  phoneNumberValidation,
} from "../utils/Validations";
import axios from "axios";

function Signup() {
  const [name, setName] = useState("");
  const [phonenumber, setPhonenumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // errors handling
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneNumberError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // alert 

  const [formStatus, setFormStatus] = useState("");

  async function handlesubmit(e) {
    e.preventDefault();
    let errorsCount = 0;

    let namevaild = nameValidation(name);
    if (namevaild == "success") {
      setNameError("");
    } else {
      setNameError(namevaild);
      errorsCount++;
    }

    let phonenumbervalid = phoneNumberValidation(phonenumber);
    if (phonenumbervalid == "success") {
      setPhoneNumberError("");
    } else {
      setPhoneNumberError(phonenumbervalid);
      errorsCount++;
    }

    let emailValid = emailValidation(email);
    if (emailValid == "success") {
      setEmailError("");
    } else {
      setEmailError(emailValid);
      errorsCount++;
    }

    let passwordValid = passwordValidation(password);
    if (passwordValid == "success") {
      setPasswordError("");
    } else {
      setPasswordError(passwordValid);
      errorsCount++;
    }

    if (errorsCount == 0) {
      let signupdetails = {
        name: name,
        mobile: phonenumber,
        email: email,
        password: password,
      };
      try {
        let datapost = await axios.post(
          "https://api.softwareschool.co/auth/signup",
          signupdetails
        );
        console.log(datapost);
        setFormStatus(datapost.data.message)
      } catch (error) {
        console.log(error);
        setFormStatus(error.message)
      }
    }
  }

  return (
    <div className="container">
      <div className="row pt-4">
        <div className="col-4">
          <form className="p-3">
            <div>
              <h5 className="text-center mb-5">Signup Form</h5>
            </div>
            <div className="mb-3">
              <label for="name" className="form-label">
                Name
              </label>
              <input
                onChange={(e) => setName(e.target.value)}
                type="text"
                className="form-control"
                id="name"
              />
              <div className="my-3 text-danger">{nameError}</div>
            </div>
            <div className="mb-3">
              <label for="phonenumber" className="form-label">
                Phone Number
              </label>
              <input
                onChange={(e) => setPhonenumber(e.target.value)}
                type="text"
                className="form-control"
                id="phonenumber"
              />
              <div className="my-3 text-danger">{phoneError}</div>
            </div>
            <div className="mb-3">
              <label for="exampleInputEmail1" className="form-label">
                Email address
              </label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
              />
              <div className="my-3 text-danger">{emailError}</div>
            </div>
            <div className="mb-3">
              <label for="exampleInputPassword1" className="form-label">
                Password
              </label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="form-control"
                id="exampleInputPassword1"
              />
              <div className="my-3 text-danger">{passwordError}</div>
            </div>
            <div className="mb-3">
              <button
                onClick={(e) => handlesubmit(e)}
                type="submit"
                className="btn btn-warning"
              >
                Submit
              </button>
              <Link to="/login">
                <button className="btn btn-primary mx-2">Login</button>
              </Link>
            </div>
            {
              formStatus === "OK" && <div className="alert alert-success">Your Account Created Successfully</div>
            }
            {
              (formStatus !== "OK" && formStatus !== "") && <div className="alert alert-danger">{formStatus}</div>
            }
          </form>
        </div>
        {name.length > 0 && (
          <div className="col-4 p-3 card">
            <div className="mb-3 ">Name : {name}</div>
            <div className="mb-3 ">Phone Number : {phonenumber}</div>
            <div className="mb-3">Email : {email}</div>
            <div>Password : {password}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Signup;
