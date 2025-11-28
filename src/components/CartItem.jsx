import React from 'react'

export default function CartItem({ item, onInc, onDec, onRemove }) {
  return (
    <div className="flex gap-4 items-center border-b py-4">
      <img src={item.image} alt={item.title} className="w-20 h-20 object-contain" />

      <div className="flex-1">
        <h4 className="font-semibold text-sm">{item.title}</h4>
        <p className="text-xs text-gray-600">₹ {item.price} each</p>

        <div className="mt-2 flex items-center gap-2">
          <button onClick={() => onDec(item.id)} className="px-2 py-1 border rounded">-</button>
          <div className="px-3">{item.quantity}</div>
          <button onClick={() => onInc(item.id)} className="px-2 py-1 border rounded">+</button>
        </div>
      </div>

      <div className="text-right">
        <div className="font-semibold">₹ {(item.price * item.quantity).toFixed(2)}</div>
        <button onClick={() => onRemove(item.id)} className="text-red-600 text-sm mt-2">Remove</button>
      </div>
    </div>
  )
}