import React from 'react'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { UserContext } from '../contexts/userContext.jsX'
const Navbar = () => {
  const {token , logout} = useContext(UserContext)
  return (
    <div>
      <div className="brand">Books</div>
      <Link to={'/'}>Home</Link>
      {
        token ? (<button onClick={logout}>logout</button>) : <>  <Link to={'/login'}>Login</Link>
      <Link to={'/register'}>Register</Link> </>
      }
     
      {
        token ? ( <Link to={'/add'}>Add a book</Link>) : null
      }
      


    </div>
  )
}

export default Navbar
