import React from 'react'
import errorImg from "../assets/error.png"
import { Link } from 'react-router-dom'

const Error = () => {
  return (
    <div className='flex justify-center items-center flex-col m-auto w-screen h-screen'>
      <img className='w-40 h-40 mt-20 ' src= {errorImg} alt="error Image" />
      <p className='mt-10 rounded-2xl border-2 border-red-700 hover:bg-green-600 cursor-pointer'> 
        Go Back <Link to="/">Home</Link>
      </p>
    </div>
  )
}

export default Error
