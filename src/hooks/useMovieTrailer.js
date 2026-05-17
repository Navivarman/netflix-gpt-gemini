import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();
  const trailerVideo = useSelector((store) => store.movies.trailerVideo);

  const getMovieVideos = async () => {
    try {
      if (!movieId) return; // 🔐 safety check

      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
        API_OPTIONS
      );

      const json = await data.json();

      // 🔐 safety check
      if (!json?.results || json.results.length === 0) {
        console.log("No videos found");
        return;
      }

      const trailers = json.results.filter(
        (video) => video.type === "Trailer"
      );

      const trailer = trailers.length ? trailers[0] : json.results[0];

      dispatch(addTrailerVideo(trailer));
    } catch (error) {
      console.error("Error fetching movie videos:", error);
    }
  };

useEffect(() => {
  if (!trailerVideo && movieId) {
    getMovieVideos();
  }
}, [movieId]); // 👈 IMPORTANT
 // 🔑 dependency fixed
};

export default useMovieTrailer;
