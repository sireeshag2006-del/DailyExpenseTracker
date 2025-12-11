import React from 'react';
import axios from 'axios';
import { API_BASE } from '../config';
export default function ExpenseList({expenses, onDelete}){
  const remove = async id=>{
    const token = localStorage.getItem('token');
    try{
      await axios.delete(API_BASE+'/api/expenses/'+id, {headers:{'x-auth-token': token}});
      onDelete && onDelete(id);
    }catch(e){ alert('Delete failed'); }
  }
  return (
    <div className="expense-list">
      {expenses.length===0 && <p className="small">No expenses yet</p>}
      {expenses.map(e=>(
        <div key={e._id} className="expense-item">
          <div>
            <strong>{e.title}</strong><div className="small">{new Date(e.date).toLocaleString()}</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div>₹ {e.amount}</div>
            <div className="small">{e.category}</div>
            <button className="btn" onClick={()=>remove(e._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
