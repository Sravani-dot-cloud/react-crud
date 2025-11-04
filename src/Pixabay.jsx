import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css"; // Import CSS file

const Pixabay = () => {
  const [products, setProducts] = useState([]);
  const [images, setImages] = useState([]);
  const [changeProducts, setChangeProducts] = useState("");
  const [changeImage, setChangeImage] = useState("");

  const searchProduct = (e) => {
    setChangeProducts(e.target.value);
  };

  const searchImages = (e) => {
    setChangeImage(e.target.value);
  };

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));

    axios
      .get(
        `https://pixabay.com/api/?key=52957930-9ad2e3511f63fc963915bdc2e&q=${changeImage}&image_type=photo&pretty=true`
      )
      .then((res) => setImages(res.data.hits))
      .catch((err) => console.log(err));
  }, [changeImage]);

  return (
    <div className="container">
      <h1>Welcome to Product & Image Fetching</h1>

      <div className="section">
        <h2>🛍️ Product Search</h2>
        <input
          type="text"
          placeholder="Search products..."
          onChange={searchProduct}
        />
        <div className="product-list">
          {products
            .filter((res) =>
              res.title.toLowerCase().includes(changeProducts.toLowerCase())
            )
            .map((res) => (
              <p key={res.id}>{res.title}</p>
            ))}
        </div>
      </div>

      <div className="section">
        <h2>🖼️ Image Search</h2>
        <input
          type="text"
          placeholder="Search images..."
          onChange={searchImages}
        />
        <div className="image-grid">
          {images.map((res) => (
            <img
              src={res.webformatURL}
              key={res.id}
              alt={res.tags}
              className="image-item"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pixabay;
