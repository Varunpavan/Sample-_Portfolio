import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { createContext } from 'react';
import { lazy, Suspense } from 'react';
import { Auth } from './Context';
import './App.css'
import Navbar from './Components.jsx/Navbar';
let Home = lazy(() => import("./Pages.jsx/Home"))
let Blog = lazy(() => import("./Pages.jsx/Blog"))
let Dashboard = lazy(() => import("./Pages.jsx/Dashboard"))
let About = lazy(() => import("./Pages.jsx/About"))
let Login = lazy(() => import("./Pages.jsx/Login"))
let Card = lazy(() => import("./Components.jsx/Card"))





function App() {
  const [isAuthuntication, setAuthentication] = useState(!!localStorage.getItem("auth"))

  return <div>
   
    <Suspense fallback={<div className='text-center mt-5'> Loading the data......</div>}> 
      <Auth.Provider value={setAuthentication}>
       <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/" element={<Home />}/>
      <Route path="/portfolio" element={<Blog/>}/>
      <Route path="/about" element={<About/>} />
      <Route path="/dashboard" element={isAuthuntication ? <Dashboard/> : <Navigate to="/login"/>}/>
      
    </Routes>
    </BrowserRouter>
    </Auth.Provider>
    
  </Suspense>

    
  </div>
   
}

export default App
