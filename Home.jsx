import React from 'react'
import PRODUCTS from '../data/products'
export default function Home(){
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Welcome to MyShop</h1>
      <p className="mb-4">Demo React SPA for your assignment — features: navigation, auth (localStorage), orders, wishlist, reviews, reporting.</p>
      <h2 className="text-xl font-semibold mb-2">Featured</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PRODUCTS.slice(0,3).map(p => (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-medium">{p.title}</h3>
            <p className="text-sm text-gray-600">{p.desc}</p>
            <div className="mt-2 font-semibold">₹{p.price}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
