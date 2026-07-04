import { useEffect, useState } from "react";
import API from "../services/api";
import Hero from "../components/Hero";
import iphone15 from "../assets/products/iphone15.jpg";

function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await API.get("/products");
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Hero />

      <div className="container mt-5">
        <h2 className="text-center fw-bold mb-5">
          🔥 Trending Products
        </h2>

        <div className="row">
          {products.map((product) => (
            <div className="col-md-4 mb-4" key={product._id}>
              <div
                className="card border-0 shadow-lg h-100"
                style={{
                  borderRadius: "20px",
                  transition: "0.3s",
                }}
              >
                <span
                  className="badge bg-danger position-absolute m-3"
                  style={{ fontSize: "15px" }}
                >
                  30% OFF
                </span>

                <img
                  src={iphone15}
                  className="card-img-top"
                  alt="iPhone 15"
                  style={{
                    height: "250px",
                    objectFit: "contain",
                    padding: "20px",
                    borderTopLeftRadius: "20px",
                    borderTopRightRadius: "20px",
                    background: "#fff",
                  }}
                />

                <div className="card-body">
                  <h4 className="fw-bold">{product.name}</h4>

                  <p className="text-muted">
                    {product.description}
                  </p>

                  <h3 className="text-success">
                    ₹ {product.price}
                  </h3>

                  <small className="text-decoration-line-through text-secondary">
                    ₹ {product.price + 1000}
                  </small>

                  <div className="mt-2 mb-3">
                    ⭐⭐⭐⭐⭐
                  </div>

                  <div className="d-grid gap-2">
                    <button className="btn btn-primary">
                      🛒 Add to Cart
                    </button>

                    <button className="btn btn-outline-danger">
                      ❤️ Wishlist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default HomePage;