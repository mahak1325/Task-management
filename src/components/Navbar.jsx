import React from 'react'
import { NavLink } from 'react-router-dom'
import '../Styles/Navbar.css'
const Navbar = () => {
  return (
    <nav className="navbar">
      <div id = "logo"><h1>TaskFlow</h1></div>
      <div id ="tsk">
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/tasks">My Tasks</NavLink>
      <NavLink to="/add-task">Add Task</NavLink>
      </div>
    </nav>
  )
}

export default Navbar