import CartItem from "../CartItem/CartItem"

function CartList({ cart, removeFromCart }) {

  return (
    <div className="cart-list row g-3">

      {cart.map((product, index) => (
        <div className="col-md-6 col-lg-4" key={index}>
          <CartItem
            product={product}
            remove={() => removeFromCart(index)}
          />
        </div>
      ))}

    </div>
  )
}

export default CartList