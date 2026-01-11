import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddEdit from './pages/AddEdit'
import PNF from './pages/PNF'
function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/add' element={<AddEdit/>}/>
        <Route path='/:id/edit' element={<AddEdit/>}/>
        <Route path='*' element={<PNF/>}/>

    </Routes> 

    </>
  )
}

export default App
