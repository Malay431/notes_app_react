import React from 'react'
import logo from '../assets/notes.png'
const Navbar = () => {
  return (
    <header className='flex gap-3 py-5 px-8 border-b-2 border-gray-300'>
      <div className='2-12 h-12'>
        <img className='w-full h-full' src={logo} alt='Logo'/>
      </div>
      <h1 className='text-indigo-500 text-4xl font-bold'>Notes</h1>
    </header>
  )
}

export default Navbar
