import React from 'react'
import { FaPlay } from 'react-icons/fa';

// Option 1: Destructure props directly
const VideoTitle = ({ title, overview }) => {
  return (
    <div className=' w-screen aspect-video pt-[20%] px-24  absolute text-white  bg-gradient-to-r from-black'>
      <h1 className='text-3xl font-bold'>{title}</h1>
      <p className='py-6 text-lg  w-1/4'>{overview}</p>
      <div className='flex'>
        <button className="bg-white  text-black p-4 px-12 flex items-center gap-2 text-lg rounded hover:bg-opacity-80">
      Play <FaPlay />
    </button>
        <button className="bg-gray-500 bg-opacity-50 text-white p-4 px-12 mx-2 flex items-center gap-2 text-lg rounded" >More Info</button>
      </div>
    </div>
  )
}

export default VideoTitle
