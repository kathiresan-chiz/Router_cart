import React, { createContext, useState, useEffect } from 'react'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem('cart_v1')
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })

  useEffect(() => {
    try { localStorage.setItem('cart_v1', JSON.stringify(cart)) } catch (e) {}
  }, [cart])

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id)
      if (exists) return prev
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id))
  }

  const incrementQty = (id) => {
    setCart((prev) => prev.map((p) => p.id === id ? { ...p, quantity: p.quantity + 1 } : p))
  }

  const decrementQty = (id) => {
    setCart((prev) => prev.map((p) => {
      if (p.id !== id) return p
      const q = p.quantity - 1
      return { ...p, quantity: q < 1 ? 1 : q }
    }))
  }

  const isInCart = (id) => cart.some((p) => p.id === id)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, incrementQty, decrementQty, isInCart }}>
      {children}
    </CartContext.Provider>
  )
}