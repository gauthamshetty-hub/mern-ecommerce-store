function CartPage() {
  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        🛒 Shopping Cart
      </h1>

      <div className="card shadow p-5 text-center">

        <h3>Your cart is empty</h3>

        <p>Add products to your cart.</p>

        <button className="btn btn-primary">
          Continue Shopping
        </button>

      </div>

    </div>
  );
}

export default CartPage;