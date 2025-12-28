import React, { useState } from "react";
import { nameValidation } from "../utils/Validations";

function Checkbox() {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [nationality, setNationality] = useState("");
  const [favourites, setFavourites] = useState({
    books: "unliked",
    movies: "unliked",
    nature: "unliked",
  });

  const [userData, setUserData] = useState({
    name: "",
    gender: "",
    nationality: "",
    favourites: {},
  });

  const [nameError, setNameError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setNameError("")
    let namecheck = nameValidation(name)

    if (namecheck == "success") {
      let tempdata = {
        name: name,
        gender: gender,
        nationality: nationality,
        favourites: favourites,
      };
      console.log(tempdata);
      setUserData(tempdata);
    }else{
      setNameError(namecheck)
    }

  }

  return (
    <div className="container mt-3">
      <div className="row">
        <div className="col-4">
          <form>
            <h6 className="my-3">Radio buttons and checkboxes into object</h6>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Your Name"
                onChange={(e) => setName(e.target.value)}
              />
              <div className="mt-3 text-danger">
                {
                  nameError
                }
              </div>
            </div>
            <div className="mb-3">
              <p>Gender</p>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  value="male"
                  onChange={(e) => setGender(e.target.value)}
                />
                <label className="form-check-label">Male</label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  value="Female"
                  onChange={(e) => setGender(e.target.value)}
                />
                <label className="form-check-label">Female</label>
              </div>
            </div>
            <div className="mb-3">
              <p>Select your nationality</p>
              <select
                onChange={(e) => setNationality(e.target.value)}
                className="form-select"
              >
                <option value="">Select the value</option>
                <option value="indian">Indian</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="mb-3">
              <p>Select your favourites from below</p>
              <div className="form-check">
                <input
                  onChange={(e) =>
                    setFavourites({
                      ...favourites,
                      books: e.target.checked ? "liked" : "unliked",
                    })
                  }
                  className="form-check-input"
                  type="checkbox"
                />
                <label className="form-check-label">Books</label>
              </div>
              <div className="form-check">
                <input
                  onChange={(e) =>
                    setFavourites({
                      ...favourites,
                      movies: e.target.checked ? "liked" : "unliked",
                    })
                  }
                  className="form-check-input"
                  type="checkbox"
                />
                <label className="form-check-label">Movies</label>
              </div>
              <div className="form-check">
                <input
                  onChange={(e) =>
                    setFavourites({
                      ...favourites,
                      nature: e.target.checked ? "liked" : "unliked",
                    })
                  }
                  className="form-check-input"
                  type="checkbox"
                />
                <label className="form-check-label">Nature</label>
              </div>
            </div>
            <div className="mt-4">
              <button
                onClick={(e) => handleSubmit(e)}
                className="btn btn-warning"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
        {userData.name.length > 3 && (
          <div className="col-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">
                  {userData.name}{" "}
                  {userData.gender.length > 0 && (
                    <span>({userData.gender})</span>
                  )}
                </h5>
                <h6 className="card-subtitle mb-2 text-body-secondary">
                  {userData.nationality}
                </h6>
                <p className="card-text">Favourites :</p>
                <ul className="card-text">
                  <li>Books : {userData.favourites.books}</li>
                  <li>Movies : {userData.favourites.movies}</li>
                  <li>Nature : {userData.favourites.nature}</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Checkbox;
