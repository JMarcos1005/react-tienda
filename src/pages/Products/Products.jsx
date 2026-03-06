import { useState, useEffect } from "react"
import Layout from "../../components/Layout/Layout"
import ProductList from "../../components/ProductList/ProductList"
import SearchBar from "../../components/SearchBar/SearchBar"
import { products } from "../../data/products"
import useCart from "../../hooks/useCart"

function Products() {

    const [productList, setProductList] = useState([])
    const [search, setSearch] = useState("")

    const { addToCart } = useCart() // <-- usamos el hook

    useEffect(() => {
        setProductList(products)
    }, [])

    const filteredProducts = productList.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
    )

    return (

        <Layout>

            <div className="container mt-4">

                <h2 className="text-center mb-4">
                    Productos disponibles
                </h2>

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                />

                <ProductList
                    products={filteredProducts}
                    addToCart={addToCart} // <-- se pasa desde el hook
                />

            </div>

        </Layout>

    )
}

export default Products