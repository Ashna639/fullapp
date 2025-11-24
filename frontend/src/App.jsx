import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import BookList from './pages/BookList'
import PrivateRoute from './components/PrivateRoute'
import AddBook from './pages/AddBook'
const App = () => {
  return (
    <div>
      <Navbar  />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/add' element={<AddBook />} />

        <Route path='/booklist' element={<PrivateRoute>
          <BookList />
        </PrivateRoute>} />

      </Routes>
    </div>
  )
}

export default App
