import React from 'react'
export default function Header(){
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#home" className="text-xl font-semibold">MyShop</a>
        <nav className="space-x-4">
          <a href="#home" className="text-gray-600 hover:text-gray-900">Home</a>
          <a href="#products" className="text-gray-600 hover:text-gray-900">Products</a>
          <a href="#auth" className="text-gray-600 hover:text-gray-900">Login/Register</a>
          <a href="#account" className="text-gray-600 hover:text-gray-900">Account</a>
        </nav>
      </div>
    </header>
  )
}
