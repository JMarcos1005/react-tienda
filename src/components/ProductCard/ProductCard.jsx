function ProductCard({ product, addToCart }) {

    // const { addToCart } = useCart()

    const handleAddToCart = () => {
        addToCart(product)
        alert(product.name + " agregado al carrito")
    }

    return (

        <div className="product-card card shadow-sm h-100">

            <img
                src={product.image}
                alt={product.name}
                className="product-card__image card-img-top"
                style={{ maxHeight: "200px" }}
            />

            <div className="card-body product-card__body">

                <h5 className="product-card__title card-title">
                    {product.name}
                </h5>

                <p className="product-card__price">
                    ${product.price}
                </p>

                <button
                    className="btn btn-primary product-card__button"
                     onClick={handleAddToCart}
                >
                    Agregar al carrito
                </button>

            </div>

        </div>

    )

}

export default ProductCard