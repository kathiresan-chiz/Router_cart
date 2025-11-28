import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router'
import { CartContext } from '../context/CartContext'

export default function Navbar() {
  const { cart } = useContext(CartContext)
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">DuneShop..</Link>

        <nav className="flex items-center gap-4">
          <NavLink to="/" end className={({isActive}) => isActive ? 'text-blue-600' : ''}>Products</NavLink>
          <NavLink to="/cart" className={({isActive}) => isActive ? 'text-blue-600' : ''}>
            Cart ({cart.length})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}