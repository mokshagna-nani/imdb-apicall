import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MovieCard from "./components/MovieCard";

function App() {

  const [movies, setMovies] = useState([]);

  function getMovies() {

    const url = "https://imdb236.p.rapidapi.com/api/imdb/top-box-office";

    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "03d988e1b3mshb1a55d5f3a96ee4p1f5875jsn0576ef17e1fa",
        "x-rapidapi-host": "imdb236.p.rapidapi.com"
      }
    };

    fetch(url, options)
      .then(response => response.json())
      .then(result => {
        setMovies(result);
      });
  }

  useEffect(() => {
    getMovies();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        {movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
      
      <Footer/>
    </>
  );
}

export default App;