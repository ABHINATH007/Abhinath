import React, {useState, useEffect} from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Products from './pages/Products'
import Auth from './pages/Auth'
import Account from './pages/Account'

export default function App(){
  const [route, setRoute] = useState('home')
  useEffect(()=> {
    const h = (e)=> {
      const r = window.location.hash.replace('#','') || 'home'
      setRoute(r)
    }
    window.addEventListener('hashchange', h)
    h()
    return ()=> window.removeEventListener('hashchange', h)
  },[])
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto p-4">
        {route==='home' && <Home />}
        {route==='products' && <Products />}
        {route==='auth' && <Auth />}
        {route==='account' && <Account />}
      </main>
    </div>
  )
}
