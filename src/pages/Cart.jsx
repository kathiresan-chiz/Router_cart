import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import CartItem from '../components/CartItem'

export default function Cart() {
  const { cart, incrementQty, decrementQty, removeFromCart } = useContext(CartContext)

  const subtotal = cart.reduce((s, it) => s + it.price * it.quantity, 0)
  const discount = subtotal * 0.1
  const finalPrice = subtotal - discount

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="p-6 bg-white border rounded">No items in cart.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white p-4 rounded shadow">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} onInc={incrementQty} onDec={decrementQty} onRemove={removeFromCart} />
            ))}
          </div>

          <aside className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold">Order Summary</h2>
            <div className="mt-4">
              <div className="flex justify-between"><span>Subtotal</span><span>₹ {subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between mt-2"><span>Discount (10%)</span><span>- ₹ {discount.toFixed(2)}</span></div>
              <div className="flex justify-between mt-4 text-lg font-bold"><span>Total</span><span>₹ {finalPrice.toFixed(2)}</span></div>
            </div>
            <button className="w-full mt-6 py-2 bg-green-600 text-white rounded">Proceed to Checkout</button>
          </aside>
        </div>
      )}
    </main>
  )
}