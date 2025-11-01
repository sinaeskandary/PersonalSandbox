import { useState } from 'react'
import NavBar from "./components/NavBar"
import {Routes, Route, useRoutes} from 'react-router-dom'
import Home from './pages/Home'
import Create from './pages/Create'
import Practice from './pages/Practice'
import routes from './routes'

function App() {
  let router = useRoutes(routes)
  return (
    <>
    <NavBar/>
    {router}
    </>
  )
}

export default App

