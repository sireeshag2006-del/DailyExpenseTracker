import React, {useState, useEffect} from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
function App(){
  const [user, setUser] = useState(()=> JSON.parse(localStorage.getItem('user')||'null'));
  return (
    <BrowserRouter>
      <div className="container">
        <nav style={{display:'flex', justifyContent:'space-between', marginBottom:12}}>
          <h2>Expense Tracker</h2>
          <div>
            {user ? <button className="btn" onClick={()=>{ localStorage.removeItem('token'); localStorage.removeItem('user'); window.location='/';}}>Logout</button> : <>
              <Link to="/login" style={{marginRight:8}}>Login</Link>
              <Link to="/register">Register</Link>
            </>}
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Dashboard setUser={setUser} user={user} />} />
          <Route path="/login" element={<Login onLogin={u=>{ setUser(u); }} />} />
          <Route path="/register" element={<Register onRegister={u=>{ setUser(u); }} />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
export default App;
