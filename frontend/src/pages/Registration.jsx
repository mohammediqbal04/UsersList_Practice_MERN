import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const Registration = () => {
  const [data, setData] = useState({username: "", email: "", password: ""});
  const [msg, setMsg] = useState("");
  const navigate = useState();

  const handleChange = (e) => {
    setData({...data, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/register", data);
      setMsg("Registration successful !");
      navigate('/')
      console.log(res.data);
    } catch (error) {
      setMsg(error.response?.data?.message || "Registration failed.");
      console.error("Error during registration:", error);
    }
  }

  return (
    <div className='flex flex-col items-center mt-10'>
      <h2 className='font-semibold text-2xl'>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" type="text" value={data.username} placeholder='enter username' onChange={handleChange} required 
        className='border border-gray-400 p-3 w-80 mt-10 placeholder-gray-300'/> <br />
        <input name="email" type="email" value={data.email} placeholder='enter email' onChange={handleChange} required 
        className='border border-gray-400 p-3 w-80 mt-3 placeholder-gray-300'/> <br />
        <input name="password" type="password" value={data.password} placeholder='enter password' onChange={handleChange} required 
        className='border border-gray-400 p-3 w-80 mt-3 placeholder-gray-300'/> <br />
        <div className="flex justify-center w-full">
          <button
            className="border px-10 py-3 mt-5 cursor-pointer hover:bg-black hover:text-white transition-all duration-300"
          >
           Register
          </button>
      </div>
      </form>

      <p className='mt-3'>{msg}</p>
    </div>
  )
}

export default Registration;