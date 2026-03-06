import Layout from "../../components/Layout/Layout"
import CartList from "../../components/CartList/CartList"
import useCart from "../../hooks/useCart"

function Cart() {

  const { cart, removeFromCart } = useCart()

  return (
    <Layout>

      <div className="container mt-4">

        <h2 className="mb-4">
          Carrito de compras 🛒
        </h2>

        {cart.length === 0 ? (

          <div className="alert alert-info">
            Tu carrito está vacío
          </div>

        ) : (

          <CartList
            cart={cart}
            removeFromCart={removeFromCart}
          />

        )}

      </div>

    </Layout>
  )

}

export default Cart