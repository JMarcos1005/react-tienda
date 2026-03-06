function CartItem({ product, remove }) {

  return (
    <div className="cart-item card h-100 shadow-sm">

      <img
        src={product.image}
        alt={product.name}
        className="cart-item__image card-img-top"
      />

      <div className="card-body cart-item__body text-center">

        <h5 className="cart-item__title card-title">
          {product.name}
        </h5>

        <p className="cart-item__price card-text">
          ${product.price}
        </p>

        <button
          className="btn btn-danger cart-item__button"
          onClick={remove}
        >
          Eliminar
        </button>

      </div>

    </div>
  )
}

export default CartItem