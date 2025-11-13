import React, {useEffect, useState} from 'react'
export default function Account(){
  const [me, setMe] = useState(null)
  useEffect(()=> {
    const email = sessionStorage.getItem('currentUser')
    if(!email) return
    const users = JSON.parse(localStorage.getItem('users')||'{}')
    setMe(users[email])
  },[])
  if(!me) return <div className="bg-yellow-100 p-4 rounded">Please <a href="#auth" className="text-blue-600">login</a> to view account.</div>
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Your Account</h2>
      <h3 className="font-medium">Orders</h3>
      <ul className="mb-4">
        {(me.orders || []).map(o=> <li key={o.id} className="p-2 bg-white my-2 rounded shadow">{o.id} — {o.items.join(', ')} — ₹{o.total}</li>)}
        {(!me.orders || me.orders.length===0) && <li className="p-2 bg-white my-2 rounded shadow">No orders yet.</li>}
      </ul>

      <h3 className="font-medium">Wishlist</h3>
      <ul className="mb-4">{(me.wishlist || []).map((w,i)=><li key={i} className="p-2 bg-white my-2 rounded shadow">{w}</li>)}
      {(!me.wishlist || me.wishlist.length===0) && <li className="p-2 bg-white my-2 rounded shadow">Wishlist empty.</li>}
      </ul>

      <h3 className="font-medium">Reviews</h3>
      <ul>{(me.reviews || []).map((r,i)=><li key={i} className="p-2 bg-white my-2 rounded shadow">{r.product}: {r.text}</li>)}
      {(!me.reviews || me.reviews.length===0) && <li className="p-2 bg-white my-2 rounded shadow">No reviews yet.</li>}
      </ul>

      <div className="mt-4">
        <button onClick={()=>{
          const csv = generateCSV(me.orders || [])
          const a = document.createElement('a')
          a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)
          a.download = 'purchase_report.csv'
          a.click()
        }} className="px-3 py-1 border rounded">Download Purchase Report (CSV)</button>
      </div>
    </div>
  )
}

function generateCSV(orders){
  if(!orders.length) return 'order_id,total,items\n'
  const lines = ['order_id,total,items']
  orders.forEach(o=> lines.push(`${o.id},${o.total},"${(o.items||[]).join('|')}"`))
  return lines.join('\n')
}
