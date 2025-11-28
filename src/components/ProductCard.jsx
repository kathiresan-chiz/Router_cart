import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function ProductCard({ item }) {
  const { addToCart, removeFromCart, isInCart } = useContext(CartContext)

  return (
    <div className="border rounded p-4 bg-white shadow-sm flex flex-col">
      <img src={item.image} alt={item.title} className="h-40 object-contain mb-4" />
      <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
      <p className="text-xs text-gray-600 mb-2 line-clamp-3">{item.description}</p>
      <div className="mt-auto flex items-center justify-between">
        <div>
          <div className="text-lg font-bold">₹ {item.price}</div>
          <div className="text-xs text-gray-500">{item.category}</div>
        </div>

        {!isInCart(item.id) ? (
          <button onClick={() => addToCart(item)} className="px-3 py-1 bg-blue-600 text-white rounded">Add</button>
        ) : (
          <button onClick={() => removeFromCart(item.id)} className="px-3 py-1 bg-red-600 text-white rounded">Remove</button>
        )}
      </div>
    </div>
  )
}