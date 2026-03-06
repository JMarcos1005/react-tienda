import ProductCard from "../ProductCard/ProductCard"

function ProductList({ products, addToCart }) {

  return (
    <div className="container">

      <div className="row g-4">

        {products.map(product => (

          <div className="col-md-4 col-lg-3" key={product.id}>

            <ProductCard
              product={product}
              addToCart={addToCart}
            />

          </div>

        ))}

      </div>

    </div>
  )


}

export default ProductList