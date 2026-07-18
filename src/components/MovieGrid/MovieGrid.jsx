import MovieCard from "../MovieCard/MovieCard";
import './MovieGrid.css';

function MovieGrid() {
    return (
        <section className="movie-section">

            <h2>Trending Movies</h2>

            <div className="movie-grid">

                <MovieCard />
                <MovieCard />
                <MovieCard />
                <MovieCard />
                <MovieCard />
                <MovieCard />
            </div>
        </section>
    );
}

export default MovieGrid;