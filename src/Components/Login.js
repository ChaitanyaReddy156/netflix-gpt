import React, { useState } from 'react'
import Header from './Header'
//rafce-react arrow function export component



const Login = () => {
  const[isSigninForm, setisSigninForm] = useState(true);

  const toggleSignin = () =>{
      setisSigninForm(!isSigninForm);
  }


  return (
     <div className="relative h-screen w-full">
        <Header/>
        <div className='absoulte'>
          <img  className="w-full  h-screen  object-cover rounded-lg" src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/f562aaf4-5dbb-4603-a32b-6ef6c2230136/dh0w8qv-9d8ee6b2-b41a-4681-ab9b-8a227560dc75.jpg/v1/fill/w_1192,h_670,q_70,strp/the_netflix_login_background__canada__2024___by_logofeveryt_dh0w8qv-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6Ii9mL2Y1NjJhYWY0LTVkYmItNDYwMy1hMzJiLTZlZjZjMjIzMDEzNi9kaDB3OHF2LTlkOGVlNmIyLWI0MWEtNDY4MS1hYjliLThhMjI3NTYwZGM3NS5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.FScrpAAFnKqBVKwe2syeiOww6mfH6avq-DRHZ_uFVNw"alt="logo"/>

        </div>
        <form className="absolute top-20 left-1/2 text-white transform -translate-x-1/2 z-10 p-12 bg-black/70 max-w-md w-full rounded-lg">
          <h1 className='font-bold text-3xl py-4'>{isSigninForm? "Sign in": "Sign up"}</h1>
          {!isSigninForm &&<input
            type="text"
            placeholder="Full Name"
            className="p-4 m-4 w-full rounded"
          />}

          <input
            type="text"
            placeholder="Email Address"
            className="p-4 m-4 w-full rounded"
          />
          
          <input
            type="password"
            placeholder="Password"
            className="p-4 m-4 w-full rounded"
          />
          <button className="p-4 m-4 w-full bg-red-600 text-white font-bold rounded">
            {isSigninForm? "Sign in": "Sign up"}
          </button>
          <p className='p-4 m-4'onClick={toggleSignin}>{isSigninForm? "New to Netflix? Sign up Now": "Already Registered Sign in Now "}</p>
        </form>

    </div>
  )
}

export default Login;

