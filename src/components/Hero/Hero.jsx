import './hero.css';
import { useEffect, useState } from "react";
import tmdb from "../../api/tmdb";

import { useNavigate } from "react-router-dom";

function Hero({ movies }) {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [fade, setFade] = useState(true);


    const navigate = useNavigate();

    useEffect(() => {
        if (!movies.length) return;

        const interval = setInterval(() => {
            setFade(false);

            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % movies.length);
                setFade(true);
            }, 300);

        }, 5000);

        return () => clearInterval(interval);

    }, [movies]);


    if (!movies.length) {
        return <div className="hero-loading">Loading...</div>
    }

    const movie = movies[currentIndex];

    function nextSlide() {
        setFade(false);

        setTimeout(() => {

            setCurrentIndex((prev) => (prev + 1) % movies.length);
            setFade(true);
        }, 300);



    }

    function prevSlide() {

        setFade(false);

        setTimeout(() => {

            setCurrentIndex((prev) => prev === 0 ? movies.length - 1 : prev - 1);

            setFade(true);
        }, 300)


    }


    async function watchTrailer() {

        try {

            const response = await tmdb.get(`/movie/${movie.id}/videos`);

            const trailer = response.data.results.find((video) =>

                video.type === "Trailer" &&
                video.site === "YouTube");

            if (trailer) {
                window.open(`https://www.youtube.com/watch?v=${trailer.key}`, "_blank")

            }
            else {
                alert("Trailer not found");
            }



        }
        catch (error) {
            console.error(error);
            alert("Failed to load Movie Trailer");

        }

    }







    return (
        <section
            className={`hero ${fade ? "" : "fade-out"}`}
            style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,.2), rgba(0,0,0,.9)),url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
            }}>
            <div className="hero-overlay">

                <span className="badge">
                    Featured
                </span>

                <h1>{movie.title}</h1>

                <p>
                    {movie.overview}
                </p>

                <div className="hero-buttons">

                    <button onClick={watchTrailer}>
                        ▶ Watch Trailer
                    </button>

                    <button onClick={() => navigate(`/movies/${movie.id}`)}>
                        ℹ️ Details
                    </button>

                    <button onClick={prevSlide}>❮</button>
                    <button onClick={nextSlide}>❯</button>

                </div>
            </div>

        </section>

    );
}

export default Hero;