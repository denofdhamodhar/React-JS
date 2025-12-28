import axios from "axios";
import React, { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [liked, setLiked] = useState([])
  useEffect(() => {
    async function getProducts() {
      try {
        let response = await axios.get("https://dummyjson.com/products");
        let tempData = response.data.products.map((product) => {
          product.is_fav = false;
          return product;
        });
        setProducts(tempData);
      } catch (error) {
        console.log(error);
      }
    }
    getProducts();
  }, []);

  useEffect(() => {
    let tempData = products.filter((product) => {
      if(product.is_fav == true) return product
    })
    setLiked(tempData)
  }, [products])

  function handlefav(data) {
    let tempData = products.map((product) => {
      if (product.id == data.id) {
        if (data.is_fav == false) {
          product.is_fav = true;
        } else {
          product.is_fav = false;
        }
      }
      return product;
    });
    setProducts(tempData);
  }

  return (
    <div className="container">
      <h5 className="mt-4">Liked products count : {liked.length} </h5>
      <div className="row">
        {products.map((product) => (
          <div
            className="card my-4 col-3 mx-2"
            style={{ width: "18rem" }}
            key={product.id}
          >
            <img src={product.thumbnail} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">{product.title}</h5>
              <p className="card-text">{product.description}</p>
              <p>
                <b>Price : </b>
                <span>${product.price}</span>
              </p>
              <p>
                <b>Rating : </b>
                {product.rating}⭐
              </p>
              <button
                onClick={() => handlefav(product)}
                className="btn border border-black"
              >
                {product.is_fav === false && <i className="bi bi-heart"></i>}
                {product.is_fav === true && (
                  <i className="bi bi-heart-fill text-danger"></i>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
