import React, {useState} from 'react'
export default function Auth(){
  const [regName,setRegName]=useState('')
  const [regEmail,setRegEmail]=useState('')
  const [regPass,setRegPass]=useState('')
  const [regConfirm,setRegConfirm]=useState('')
  const [msg,setMsg]=useState('')
  function strong(p){ return /[A-Za-z]/.test(p) && /[0-9]/.test(p) && p.length>=6 }
  function register(e){
    e.preventDefault()
    if(!regName) return setMsg('Name required')
    if(!/\S+@\S+\.\S+/.test(regEmail)) return setMsg('Valid email required')
    if(!strong(regPass)) return setMsg('Password must be 6+ and include letters and numbers')
    if(regPass!==regConfirm) return setMsg('Passwords do not match')
    const users = JSON.parse(localStorage.getItem('users')||'{}')
    if(users[regEmail]) return setMsg('User exists')
    users[regEmail] = {name:regName, password: regPass, orders:[], wishlist:[], reviews:[]}
    localStorage.setItem('users', JSON.stringify(users))
    setMsg('Registered. Please login.')
    setRegName(''); setRegEmail(''); setRegPass(''); setRegConfirm('')
  }
  function login(e){
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('users')||'{}')
    if(!users[regEmail] || users[regEmail].password !== regPass) {
      setMsg('Invalid credentials')
      return
    }
  }
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPass, setLoginPass] = useState('')
  function doLogin(e){
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('users')||'{}')
    if(!users[loginEmail] || users[loginEmail].password !== loginPass) { setMsg('Invalid credentials'); return }
    sessionStorage.setItem('currentUser', loginEmail)
    setMsg('Login successful. Go to Account page.')
    setLoginEmail(''); setLoginPass('')
  }
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-2">Register</h3>
        <form onSubmit={register} className="space-y-2">
          <input value={regName} onChange={e=>setRegName(e.target.value)} placeholder="Full name" className="w-full p-2 border rounded"/>
          <input value={regEmail} onChange={e=>setRegEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded"/>
          <input value={regPass} onChange={e=>setRegPass(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded"/>
          <input value={regConfirm} onChange={e=>setRegConfirm(e.target.value)} type="password" placeholder="Confirm password" className="w-full p-2 border rounded"/>
          <button className="px-4 py-2 bg-green-600 text-white rounded">Register</button>
        </form>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-2">Login</h3>
        <form onSubmit={doLogin} className="space-y-2">
          <input value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded"/>
          <input value={loginPass} onChange={e=>setLoginPass(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded"/>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
        </form>
      </div>

      {msg && <div className="md:col-span-2 text-center text-sm text-gray-700">{msg}</div>}
    </div>
  )
}
