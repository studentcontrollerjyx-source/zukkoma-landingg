import React from 'react'
import Header from './Components/Header'
import Mainsection from './Components/Mainsection.jsx'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <div className=''>
      <Mainsection />
    </div>
  )
}

export default App