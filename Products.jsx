import React, {useState} from 'react'
import PRODUCTS from '../data/products'
export default function Products(){
  const [q, setQ] = useState('')
  const list = PRODUCTS.filter(p => p.title.toLowerCase().includes(q.toLowerCase()) || p.desc.toLowerCase().includes(q.toLowerCase()))
  function addToWishlist(id){
    const email = sessionStorage.getItem('currentUser')
    if(!email) return alert('Login to add to wishlist')
    const users = JSON.parse(localStorage.getItem('users')||'{}')
    users[email] = users[email] || {orders:[], wishlist:[], reviews:[]}
    const prod = PRODUCTS.find(x=>x.id===id)
    users[email].wishlist.push(prod.title)
    localStorage.setItem('users', JSON.stringify(users))
    alert('Added to wishlist')
  }
  function buyNow(id){
    const email = sessionStorage.getItem('currentUser')
    if(!email) return alert('Login to buy')
    const users = JSON.parse(localStorage.getItem('users')||'{}')
    users[email] = users[email] || {orders:[], wishlist:[], reviews:[]}
    const prod = PRODUCTS.find(x=>x.id===id)
    users[email].orders.push({id:Date.now(), items:[prod.title], total:prod.price})
    localStorage.setItem('users', JSON.stringify(users))
    alert('Order placed (demo)')
  }
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search..." className="mb-4 p-2 border rounded w-full"/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {list.map(p=>(
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-medium">{p.title}</h3>
            <p className="text-sm text-gray-600">{p.desc}</p>
            <div className="mt-2 font-semibold">₹{p.price}</div>
            <div className="mt-3 space-x-2">
              <button onClick={()=>addToWishlist(p.id)} className="px-3 py-1 border rounded">Wishlist</button>
              <button onClick={()=>buyNow(p.id)} className="px-3 py-1 bg-blue-600 text-white rounded">Buy</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
