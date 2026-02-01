import React from 'react'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='nav-bar'>
    <ul className='list'>
        <li>
           <NavLink to="/" >Home</NavLink>
        </li>
        <li> <NavLink to="/favorites" >Favorites</NavLink></li>
    </ul>
    </div>
  )
}

export default NavBar