import React, { useState } from 'react'
import axios from 'axios'
import { useContext } from 'react'
import { UserContext } from '../contexts/userContext.jsX'
import { useNavigate } from 'react-router-dom'
const Login = () => {
  const navigate = useNavigate()
  const {setToken} = useContext(UserContext)
  const [formdata,setFormdata] = useState({
      username:"",
      password:""
    })
  
    const handleInput = (e) => {
      const {name,value} = e.target
      setFormdata((prev) => ({...prev,[name]:value}))
    }

    const handleSubmit = async (e) => {
      e.preventDefault()
      let res = await axios.post('http://localhost:8000/api/login/',formdata)
      console.log(res.data)
      setToken(res.data.access)
      navigate('/booklist')
    }
  

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} action="">
        <input onChange={handleInput} name='username' value={formdata.username} type="text" placeholder='Username' />
        <input onChange={handleInput} name='password' value={formdata.password} type="password" placeholder='Password' />
        <button>Log in</button>
      </form>
    </div>
  )
}

export default Login
