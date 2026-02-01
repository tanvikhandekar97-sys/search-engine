import React from 'react'
import MovieCard from './components/MovieCard'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Favorite from './pages/Favorite'
import { MovieProvider } from './context/MovieContext'
const App = () => {
  return (
    <MovieProvider>
   <div>
       <NavBar />
   </div>
      <main className='main-content'>
      
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/favorites" element={<Favorite/>} />

        </Routes>
      </main>

 </MovieProvider>
  )
}

export default App;