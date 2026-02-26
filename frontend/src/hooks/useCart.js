import { useState } from 'react'

const useCart = () => {
    const [cartItems, setCartItems] = useState([])

    const addToCart = (product) => {
        setCartItems(prev => {
            const exists = prev.find(item => item._id === product._id)
            if (exists) {
                return prev.map(item =>
                    item._id === product._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }
            return [...prev, { ...product, quantity: 1 }]
        })
    }

    const removeFromCart = (productId) => {
        setCartItems(prev => prev.filter(item => item._id !== productId))
    }

    const incrementQty = (productId) => {
        setCartItems(prev =>
            prev.map(item =>
                item._id === productId
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        )
    }

    const decrementQty = (productId) => {
        setCartItems(prev =>
            prev
                .map(item =>
                    item._id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        )
    }

    const clearCart = () => setCartItems([])

    const subtotal = parseFloat(cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2))
    const tax = parseFloat((subtotal * 0.10).toFixed(2))
    const total = parseFloat((subtotal + tax).toFixed(2))

    return { cartItems, addToCart, removeFromCart, incrementQty, decrementQty, clearCart, subtotal, tax, total }
}

export default useCart
