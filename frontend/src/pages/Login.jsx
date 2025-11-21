import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { connectSocket } from '../sockets/socket';
export default function Login(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const nav = useNavigate();
  const handleLogin = async () => {
    try{
      const res = await API.post('/auth/login',{ email, password });
      const token = res.data.token;
      localStorage.setItem('token', token);
      const socket = connectSocket();
      window.__socket = socket;
      nav('/dashboard');
    } catch(err){ alert(err?.response?.data?.error || err.message) }
  }
  return (
    <div style={{padding:20}}>
      <h2>Seller Login</h2>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}
