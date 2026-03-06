import { useState, useEffect } from "react"

function useCart() {

    const [cart, setCart] = useState([])

    useEffect(() => {
        const data = localStorage.getItem("cart")
        if (data) {
            setCart(JSON.parse(data))
        }
    }, [])

    const addToCart = (product) => {

        const newCart = [...cart, product]

        setCart(newCart)
        localStorage.setItem("cart", JSON.stringify(newCart))
    }

    const removeFromCart = (index) => {

        const newCart = cart.filter((_, i) => i !== index)

        setCart(newCart)
        localStorage.setItem("cart", JSON.stringify(newCart))
    }

    const clearCart = () => {
        setCart([])
        localStorage.removeItem("cart")
    }

    return { cart, addToCart, removeFromCart, clearCart }
}

export default useCart