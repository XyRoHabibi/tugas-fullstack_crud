import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Admin from '../pages/Admin'
import TambahData from '../pages/TambahData'
import EditData from '../pages/EditData'
function Rute() {
  return (
    <>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/admin' element={<Admin/>}/>
        <Route path='/admin/tambah' element={<TambahData/>}/>
        <Route path='/admin/edit/:id' element={<EditData/>}/>
    </Routes>
    </>
  )
}

export default Rute