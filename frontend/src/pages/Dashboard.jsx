import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
export default function Dashboard(){
  const nav = useNavigate();
  useEffect(()=>{ const token = localStorage.getItem('token'); if (!token) nav('/'); },[]);
  return (
    <div style={{padding:20}}>
      <h2>Dashboard</h2>
      <Link to='/leads'>Open Leads</Link>
    </div>
  )
}
