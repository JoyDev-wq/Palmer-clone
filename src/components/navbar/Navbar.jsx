import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='navbar-container'>
        <p className='site-name'>Palmer® </p>

        <div className='links'>
          <p>Quick Links</p>
          <ul>
            <li>Home,</li>
            <li>Gallery,</li>
            <li>Work,</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className='location'>
          <p className='city'>Based in Tokyo 東京</p>
          <p className='s'>Art Director + Framer Developer</p>
        </div>
      </div>
    </div>
  )
}

export default Navbar
