import React, { useContext } from 'react'
import { Routes, Route } from 'react-router';

import Home from './pages/Home'
import Buycredit from './pages/Buycredit'
import Result from './pages/Result'
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import Login from './component/Login';
import { Appcontext } from './context/Appcontext';
import { ToastContainer} from 'react-toastify';



function App() {

  const {showlogin}=useContext(Appcontext)

  return (
    <div className='px-4 sm:px-10 md:px-14 lg:px-28 min-h-screen 
    bg-gradient-to-t from-[#a4cbe6] to-[#117279]'>
      <ToastContainer position='bottom-left'/>
      <Navbar />
      {showlogin && <Login/>}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/result' element={<Result />} />
        <Route path='/buy' element={<Buycredit />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
