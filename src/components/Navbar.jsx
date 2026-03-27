import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-evenly w-full'>
        <NavLink to={'/'}>Home</NavLink>
        <NavLink to={'/pastes'}>Paste</NavLink>
    </div>
  )
}

export default Navbar