import React from 'react'
import { Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CreateBooks from './pages/CreateBooks'
import ShowBooks from './pages/ShowBooks'
import EditBooks from './pages/EditBooks'
import DeleteBooks from './pages/DeleteBooks'
import EditPage from './pages/EditPage'
import Navbar from './components/Navbar'


function App() {

  return (
    <>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateBooks />} />
        <Route path="/show" element={<ShowBooks />} />
        <Route path="/edit/:id" element={<EditBooks />} />
        <Route path="/edit" element={<EditPage />} />
        <Route path="/delete/:id" element={<DeleteBooks />} />
      </Routes>
    </>
  )
}

export default App
