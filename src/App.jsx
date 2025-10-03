import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Archive from './pages/Archieve'
import SideBar from './components/SideBar'
import Important from './pages/Important'
import Bin from './pages/Bin'

const App = () => {
  return (
    <>
    <Navbar/>
    <div className='flex overflow-x-hidden'>
      <SideBar/>
      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/archive' element={<Archive/>}/>
      <Route path='/important' element={<Important/>}/>
      <Route path='/bin' element={<Bin/>}/>
    </Routes>
    </div>
    </>
  )
}

export default App
