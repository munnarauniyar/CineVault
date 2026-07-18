import './hero.css';

function Hero() {

    return (
        <section className="hero">
            <div className="hero-overlay">

                <span className="badge">
                    Featured
                </span>

                <h1>Oppenheimer</h1>

                <p>
                    The story of J. Robert Oppenheimer and the
                    invention of the atomic bomb.
                </p>

                <div className="hero-buttons">

                    <button>
                        ▶ Watch Trailer
                    </button>

                    <button>
                        ℹ️ Details
                    </button>

                </div>
            </div>

        </section>

    );
}

export default Hero;