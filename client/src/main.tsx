import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Login } from './pages/Login';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';

function App(){ const [user,setUser]=useState<any>(()=>{ const u=localStorage.getItem('rr_user'); return u?JSON.parse(u):null; });
  function login(u:any){ localStorage.setItem('rr_user',JSON.stringify(u)); setUser(u); }
  function logout(){ localStorage.removeItem('rr_user'); localStorage.removeItem('rr_token'); setUser(null); }
  if(!user) return <Login onLogin={login}/>;
  return <Layout user={user} onLogout={logout}><Dashboard/></Layout>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
