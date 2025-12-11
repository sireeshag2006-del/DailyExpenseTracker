import React, {useState, useEffect} from 'react';
import axios from 'axios';
import { API_BASE } from '../config';
import ExpensesForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import ChartView from '../components/ChartView';
export default function Dashboard({user}){
  const [expenses, setExpenses] = useState([]);
  useEffect(()=>{ fetchExpenses(); },[]);
  const fetchExpenses = async ()=>{
    const token = localStorage.getItem('token');
    if(!token) return;
    try{
      const r = await axios.get(API_BASE+'/api/expenses', { headers: { 'x-auth-token': token } });
      setExpenses(r.data.expenses || []);
    }catch(e){ console.error(e); }
  }
  const onAdd = (exp)=> setExpenses(prev=> [exp, ...prev]);
  const onDelete = (id)=> setExpenses(prev => prev.filter(p=> p._id !== id));
  return (
    <>
      <div className="card">
        <h3>Dashboard</h3>
        <div className="row">
          <div className="col">
            <p className="small">Total transactions: {expenses.length}</p>
          </div>
          <div>
            <button className="btn btn-primary">Add Quick</button>
          </div>
        </div>
      </div>
      <div className="card">
        <ChartView expenses={expenses} />
      </div>
      <div className="card">
        <ExpensesForm onAdd={onAdd} />
        <ExpenseList expenses={expenses} onDelete={onDelete} />
      </div>
    </>
  )
}
