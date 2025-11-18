import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formdata, setFormdata] = useState({email: "", password: ""});
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormdata({...formdata, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", formdata);
      if (res.data.message === "login successful") {
        setMessage("Login successful!");
        localStorage.setItem('token', res.data.token);
        navigate('/dashboard');
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
      console.error("Login error:", err);
    }
  }

  return (
    <div className='p-20'>
      <form onSubmit={handleSubmit}>
        <input 
          name='email' 
          type='email' 
          value={formdata.email} 
          placeholder='Enter email' 
          onChange={handleChange}
          className='border p-2'
        /> 
        <br />       
        <input 
          name='password' 
          type='password' 
          value={formdata.password} 
          placeholder='Enter password' 
          onChange={handleChange}
          className='border p-2 mt-3'
        /> 
        <br />
        <button className='border p-2 mt-5 cursor-pointer hover:bg-gray-100'>
          Login
        </button>
      </form>
      <p className='mt-3 text-red-500'>{message}</p>

      <div className='mt-5'>
        <p>Don't have an account?</p>
        <p 
          onClick={() => navigate('/register')} 
          className='cursor-pointer text-blue-500 hover:underline'
        >
          Register here
        </p>
      </div>
    </div>
  )
}

export default Login;