import { useState } from "react";
import "./MovieCard.css";

function MovieCard({ movie }) {

    const [showDetails, setShowDetails] = useState(false);

    function toggleDetails(){
        setShowDetails(!showDetails);
    }

    return(

        <div className="movie-card">

            <img src={movie.primaryImage} alt={movie.originalTitle} />

            {!showDetails && (
                <div className="view-details">
                    <h3>{movie.originalTitle}</h3>
                    <button onClick={toggleDetails}>
                        View movie details
                    </button>
                </div>
            )}

            {showDetails && (
                <div className="movie-info">

                    <h3>{movie.originalTitle}</h3>

                    <p>⭐ {movie.averageRating}/10 ({movie.numVotes} votes)</p>

                    <p><b>Release:</b> {movie.releaseDate}</p>

                    <p><b>Description:</b> {movie.description}</p>

                    <p><b>Duration:</b> {movie.runtimeMinutes} Mins</p>

                    <p><b>Lifetime Gross:</b> {movie.lifetimeGrossAmount} USD</p>

                    <button onClick={toggleDetails}>
                        Hide details
                    </button>

                </div>
            )}

        </div>

    )
}

export default MovieCard;