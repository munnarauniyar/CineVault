import { useEffect, useState } from "react";
import tmdb from "../../api/tmdb";
import Hero from "../../components/Hero/Hero";
import MovieGrid from "../../components/MovieGrid/MovieGrid";
import './Home.css'

function Home() {


    const [movies, setMovies] = useState([

    ]);

    useEffect(() => {

        async function fetchMovies() {

            const response = await tmdb.get("/trending/movie/day");
            setMovies(response.data.results);
        }

        fetchMovies();

    }, []);

    console.log(movies);


    return (

        <>
            <main className="home">

                <Hero movies={movies} />

                <MovieGrid title="Trending Movies" movies={movies} />

            </main>
        </>

    );
}

export default Home;