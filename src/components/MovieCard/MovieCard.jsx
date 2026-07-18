import './MovieCard.css';

function MovieCard() {
    return (

        <div className="movie-card">


            <img src="https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg"
                alt="Movie Poster"
            />

            <div className="movie-info">

                <h3>Oppenheimer</h3>

                <p>⭐ 8.8</p>
            </div>

        </div>
    );
}

export default MovieCard;