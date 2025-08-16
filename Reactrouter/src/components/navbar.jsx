import React from 'react'
import logo from '../assets/logo.jpg' 
import {Link} from 'react-router-dom'

const navbar = () => {
  return (
    <div className='flex flex-row w-full bg-amber-400 justify-evenly h-10'>
        <img src={logo} alt="" />
        <ul className='flex flex-row justify-evenly w-4xl h-10'>
        <Link to='/'><li>Home</li></Link>
        <Link to='/products'><li>Product</li></Link>
        <Link to='/about'><li>About</li></Link>
        <Link to='/contact'><li>Contact</li></Link>
        </ul>
        <button className='btn'>Get Started</button>
    </div>
  )
}

export default navbar