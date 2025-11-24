import React, { useState } from 'react'
import axios from 'axios'
const Register = () => {
  const [formdata,setFormdata] = useState({
    username:"",
    email:"",
    password:""
  })

  const handleInput = (e) => {
    const {name,value} = e.target
    setFormdata((prev) => ({...prev,[name]:value}))
  }

  const handleSubmit = async  (e) => {
    e.preventDefault()
    let res = await axios.post('http://localhost:8000/api/register/',formdata)
    console.log(res.data)
  }


  return (
    <div>
      <h1>REGISTER HERE</h1>
      <form onSubmit={handleSubmit} action="">
        <input onChange={handleInput} name='username' value={formdata.username} type="text" placeholder='Username' />
        <input onChange={handleInput} name='email' value={formdata.email} type="email" placeholder='Email' />
        <input onChange={handleInput} name='password' value={formdata.password} type="password" placeholder='Password' />
        <button>Register</button>
      </form>
    </div>
  )
}

export default Register

