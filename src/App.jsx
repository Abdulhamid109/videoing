import React from 'react'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/page1'
import HomePage from './pages/HomePage'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LoginPage/>} />
        <Route path='/home/:username/:roomid' element={<HomePage/>}/>
      </Routes>
    </div>
  )
}

export default App