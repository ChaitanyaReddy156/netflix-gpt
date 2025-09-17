import React from 'react'
import Header from './Header'
import { API_OPTIONS } from '../utils/constants'
import { useEffect } from 'react'
import {addNowPlayingMovies} from "../utils/moviesSlice"
import {useDispatch} from "react-redux";
import useNowPlayingMovies from "../Hooks/useNowPlayingMovies"
import MainContainer from "./MainContainer"
import SecondaryContainer from "./SecondaryContainer"

const Browse = () => {
 
  useNowPlayingMovies();
  

  return (
    <div>
      <Header/>
      <MainContainer/>
      <SecondaryContainer/>
      {
        // Main container
        //   - video background 
        //   - video title 
        // Secondry container
        //   - Movielist * n
        //     - cards * n
      
      }
    </div>
  )
}

export default Browse
