function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 pt-5 pb-4">
      <div className="container">

        <div className="row">

          <div className="col-md-4 mb-4">
            <h3 className="fw-bold text-warning">
              🛒 Shetty's Store
            </h3>

            <p>
              Your one-stop destination for Electronics,
              Fashion, Mobiles and Accessories.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h5>Quick Links</h5>

            <ul className="list-unstyled">
              <li>🏠 Home</li>
              <li>🛍️ Products</li>
              <li>📞 Contact</li>
              <li>ℹ️ About</li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h5>Contact</h5>

            <p>📍 Mangalore, Karnataka</p>
            <p>📧 shettystore@gmail.com</p>
            <p>📞 +91 9876543210</p>
          </div>

        </div>

        <hr />

        <div className="text-center">
          © 2026 <strong>Shetty's Store</strong>. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;