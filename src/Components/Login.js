import React, { useState,useRef } from 'react'
import Header from './Header'
import { checkValidData } from '../utils/validate';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword,updateProfile } from "firebase/auth";
import {auth} from "../utils/firebase";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { USER_AVATAR } from '../utils/constants';


//rafce-react arrow function export component



const Login = () => {
  const[isSigninForm, setisSigninForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null)
  const navigate = useNavigate();
   const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);
  const dispatch = useDispatch ();

  const toggleSignin = () =>{
      setisSigninForm(!isSigninForm);
  };
  const handleButtomClick = () => {
    //validate the form data
   
    // console.log(email.current.value);
    // console.log(password.current.value);
    const message = checkValidData(email.current.value, password.current.value);
    // console.log(message);
    setErrorMessage(message);
    if(message) return;


    if(!isSigninForm) {
      //sign up logic
      createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        updateProfile(user, {
          displayName: name.current.value, photoURL: USER_AVATAR
        }).then(() => {
          // Profile updated!
          const {uid, email, displayName, photoURL} = auth.currentUser;
                    dispatch(
                      addUser({uid: uid, email: email, displayName: displayName, photoURL: photoURL,}));
                    
          
          
          
                
          // navigate("/browse")
          // ...
        }).catch((error) => {
          // An error occurred
          // ...
          setErrorMessage(error.message);
        });
        console.log(user)
        
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setErrorMessage(errorCode +"-" +  errorMessage)
      });

    } else {
      //sign in logic 

      signInWithEmailAndPassword(auth, email.current.value, password.current.value)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        // console.log(user);
        // navigate("/browse")
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setErrorMessage(errorCode + "-" + errorMessage);
      });

    }

    

  };


  return (
     <div className="relative h-screen w-full">
        <Header/>
        <div className='absoulte'>
          <img  className="w-full  h-screen  object-cover rounded-lg" src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/f562aaf4-5dbb-4603-a32b-6ef6c2230136/dh0w8qv-9d8ee6b2-b41a-4681-ab9b-8a227560dc75.jpg/v1/fill/w_1192,h_670,q_70,strp/the_netflix_login_background__canada__2024___by_logofeveryt_dh0w8qv-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6Ii9mL2Y1NjJhYWY0LTVkYmItNDYwMy1hMzJiLTZlZjZjMjIzMDEzNi9kaDB3OHF2LTlkOGVlNmIyLWI0MWEtNDY4MS1hYjliLThhMjI3NTYwZGM3NS5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.FScrpAAFnKqBVKwe2syeiOww6mfH6avq-DRHZ_uFVNw"alt="logo"/>

        </div>
        <form  
        onSubmit={(e) => e.preventDefault()}
        className="absolute top-20 left-1/2 text-white transform -translate-x-1/2 z-10 p-12 bg-black/70 max-w-md w-full rounded-lg">
          <h1 className='font-bold text-3xl py-4'>{isSigninForm? "Sign in": "Sign up"}</h1>
          {!isSigninForm &&<input
            // ref={name}
            type="text"
            placeholder="Full Name"
            className="p-4 m-4 w-full rounded  bg-blue-100 text-black"
          />}

          <input
            ref={email}
            type="text"
            placeholder="Email Address"
            className="p-4 m-4 w-full rounded bg-blue-100 text-black"
          />
          
          <input
            ref={password}
            type="password"
            placeholder="Password"
            className="p-4 m-4 w-full rounded  bg-blue-100 text-black"
          />

          {errorMessage && <p className='text-red-400 p-4 m-4'> {errorMessage}</p>}
          <button className="p-2 m-4 w-full bg-red-600 text-white font-bold rounded" onClick={handleButtomClick}>
            {isSigninForm? "Sign in": "Sign up"}
          </button>
          <p className='p-2 m-4'onClick={toggleSignin}>{isSigninForm? "New to Netflix? Sign up Now": "Already Registered Sign in Now "}</p>
        </form>

    </div>
  )
}

export default Login;

