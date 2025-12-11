import React, {useState} from 'react';
import axios from 'axios';
import { API_BASE } from '../config';
import { useNavigate } from 'react-router-dom';
export default function Register({onRegister}){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const navigate = useNavigate();
  const submit = async e => {
    e.preventDefault();
    try{
      const r = await axios.post(API_BASE+'/api/auth/register',{name,email,password});
      localStorage.setItem('token', r.data.token);
      localStorage.setItem('user', JSON.stringify(r.data.user));
      onRegister && onRegister(r.data.user);
      navigate('/');
    }catch(e){ alert(e.response?.data?.msg||'Register failed');}
  }
  return (
    <div className="card" style={{maxWidth:420, margin:'0 auto'}}>
      <h3>Register</h3>
      <form onSubmit={submit}>
        <div><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /></div>
        <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div style={{marginTop:8}}><button className="btn btn-primary" type="submit">Register</button></div>
      </form>
    </div>
  )
}
