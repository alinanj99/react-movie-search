import { useState } from "react";
import "./App.css";
import Form from "./components/Form";
import MovieDisplay from "./components/MovieDisplay";


export default function App() {
  const [movie, setMovie] = useState({
    Title: "Zootopia 2",
    Genre: "Animation, Adventure, Comedy",
    Year: "2025",
    Poster:
      "https://static.wikia.nocookie.net/disney/images/9/99/Zootopia_2_Official_Poster.jpg/revision/latest/scale-to-width-down/1000?cb=20250730185541",
  });

  const getMovie = async (searchTerm) => {
  console.log("searching:", searchTerm);

  const response = await fetch(`https://www.omdbapi.com/?apikey=98e3fb1f&t=${searchTerm}`);

  const data = await response.json();
  console.log(data);

  setMovie(data);
};

  return (
    <div>
      <h1>React Movie Search</h1>
      <Form moviesearch={getMovie} />
      <MovieDisplay movie={movie} />
    </div>
  );
}