import React, {useState} from 'react';
import axios from 'axios';
import { API_BASE } from '../config';
export default function ExpensesForm({onAdd}){
  const [title,setTitle]=useState(''); const [amount,setAmount]=useState(''); const [category,setCategory]=useState('Other');
  const submit=async e=>{
    e.preventDefault();
    const token = localStorage.getItem('token');
    try{
      const r = await axios.post(API_BASE+'/api/expenses', {title, amount: Number(amount), category}, {headers:{'x-auth-token': token}});
      setTitle(''); setAmount(''); setCategory('Other');
      onAdd && onAdd(r.data);
    }catch(e){ alert('Add failed'); }
  }
  return (
    <form onSubmit={submit} style={{display:'flex', gap:8, alignItems:'center'}}>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} />
      <select value={category} onChange={e=>setCategory(e.target.value)}>
        <option>Food</option><option>Travel</option><option>Shopping</option><option>Rent</option><option>Other</option>
      </select>
      <button className="btn btn-primary" type="submit">Add</button>
    </form>
  )
}
