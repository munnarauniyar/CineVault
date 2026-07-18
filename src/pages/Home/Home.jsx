import Hero from "../../components/Hero/Hero";
import MovieGrid from "../../components/MovieGrid/MovieGrid";
import './Home.css'

function Home() {
    return (

        <>
            <main className="home">

                <Hero />

                <MovieGrid />

                <MovieGrid />

                <MovieGrid />

            </main>
        </>

    );
}

export default Home;