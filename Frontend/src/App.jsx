import React from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'

const App = () => {
  return (
    <Router>
      <header className='navbar'>
        <span className='navbar-brand'>socialz</span>
        <nav className='navbar-links'>
          <NavLink to='/feed' className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <span>&#9776;</span> Feed
          </NavLink>
          <NavLink to='/create-post' className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <span>&#43;</span> Create
          </NavLink>
        </nav>
      </header>
      <main className='main-content'>
        <Routes>
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/" element={<Feed />} />
        </Routes>
      </main>
    </Router>
  )
}

export default App
