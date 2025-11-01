import React from 'react'
import { NavLink } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav>
        <ul className=''>
            <li className='odd:bg-amber-700 '><NavLink
             className={(link)=> link.isActive ? "tracking-[10px]": ""} to="/">Home</NavLink></li>
            <li className='odd:bg-amber-700 '><NavLink 
            className={(link)=> link.isActive ? "tracking-[10px]": ""} to="/create">Create Flashcards</NavLink></li>
            <li className='odd:bg-amber-700'><NavLink
            className={(link)=> link.isActive ? "tracking-[10px]": ""} to="/practice">Practice</NavLink></li>
            <img src="https://mega.nz/folder/wiME0IaD#sRyb-qmuLtiTgJxg_6wCsQ" />
        </ul>
    </nav>
  )
}
