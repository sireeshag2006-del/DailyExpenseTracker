import React, {useMemo} from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
export default function ChartView({expenses}){
  // prepare category totals
  const categoryData = useMemo(()=>{
    const map = {};
    expenses.forEach(e=>{
      map[e.category] = (map[e.category]||0) + Number(e.amount || 0);
    });
    return Object.keys(map).map(k=>({name:k, value: map[k]}));
  }, [expenses]);
  const monthly = useMemo(()=>{
    const map = {};
    expenses.forEach(e=>{
      const d = new Date(e.date);
      const key = `${d.getFullYear()}-${d.getMonth()+1}`;
      map[key] = (map[key]||0) + Number(e.amount||0);
    });
    return Object.keys(map).slice(-6).map(k=> ({month:k, value: map[k]}));
  }, [expenses]);
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#92278F', '#D62728'];
  return (
    <div style={{display:'flex', gap:16, alignItems:'center'}}>
      <div style={{width:300, height:240}}>
        <h4>By Category</h4>
        <ResponsiveContainer width="100%" height="90%">
          <PieChart>
            <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={70} fill="#8884d8">
              {categoryData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{flex:1, height:240}}>
        <h4>Last months</h4>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart data={monthly}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
