import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import './App.css'
import Dashboard from './component/allComp/dashboard';
import Orders from './component/allComp/orders';
import Users from './component/allComp/Users';
import Menu from './component/menu';
import Login from './component/main/Login';
import CartListing from './component/main/cartlisting';
import Courier from './component/allComp/courier';

Dashboard
function App() {
  return (
    <BrowserRouter>
      <section id="next-steps">
        <div id="docs">
          <Menu/>
          <Routes> 
              <Route path="/" element={<Navigate to="/login" replace/>}></Route>
              <Route path="/login" element={<Login/>}></Route>
              <Route path="/admin/dashboard" element={<Dashboard/>}></Route>
              <Route path="/admin/orders" element={<Orders/>}></Route>
              <Route path="/admin/users" element={<Users/>}></Route>
              <Route path="/cart" element={<CartListing/>}></Route>
              <Route path="/Courier" element={<Courier/>}></Route>
          </Routes>
        </div>
      </section>     
    </BrowserRouter>
  )
}

export default App
