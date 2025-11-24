import React from 'react'
import axios from 'axios'
const AddBook = () => {

      const [formdata,setFormdata] = useState({
        title:"",
        author:"",
        description:""
      })
    
      const handleInput = (e) => {
        const {name,value} = e.target
        setFormdata((prev) => ({...prev,[name]:value}))
      }

      const handleSubmit = async (e) => {
        e.preventDefault()
        let res = await axios.post('http://localhost:8000/api/books')
        console.log(res.data)
      } 

  return (
    <div>
      <form onSubmit={handleSubmit} action="">
        <input onChange={handleInput} name='title' value={formdata.title} type="text" placeholder='Title' />
        <input onChange={handleInput} name='author' value={formdata.author} type="text" placeholder='Author' />
        <input onChange={handleInput} name='description' value={formdata.description} type="text" placeholder='Description' />
        <button>Add book</button>
      </form>
    </div>
  )
}

export default AddBook
