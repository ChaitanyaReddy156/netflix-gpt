

import { useSelector } from 'react-redux';
import useMovieTrailer from '../Hooks/useMovieTrailer';


const VideoBackground = ({movieId}) => {
  const trailerVideo = useSelector(store => store.movies.trailerVideo);

  useMovieTrailer(movieId);


   if (!trailerVideo) {
    // Return null or a loader while trailer is not loaded
    return <div>Loading trailer...</div>;
  }

  // const dispatch = useDispatch();
  // // const [trailerId, setTrailerId] = useState(null);
  
  // //fetch tariler video && updating the store with trailer video data


  // const getMovieVideos = async () => {
  //     const data = await fetch('https://api.themoviedb.org/3/movie/1311031/videos?language=en-US', API_OPTIONS);
  //     const json = await data.json();
  //     console.log(json);
  //     const filterData =  json.results.filter(video => video.type == "Trailer");
  //     const trailer = filterData.length? filterData[0]: json.results[0];
  //     console.log(trailer);
  //     // setTrailerId(trailer.key);
  //     dispatch(addTrailerVideo(trailer));
  // }
  // useEffect(() => {
  //     getMovieVideos();
  // },[]);




  return (
    <div className="w-screen">
    <iframe
      className="w-screen aspect-video"
      src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      title="YouTube video player"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    ></iframe>
  </div>


  )
}

export default VideoBackground



