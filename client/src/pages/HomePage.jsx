

function Home() {
    return(
        <div className="home-page">
            <div className="hero">
                <h1>Rate your favourite boardgames.</h1>
                <p>Browse classic and new boardgames rate them and share what do you think.</p>
            </div>

            <section className="steps">
                <div className="step"><h3>Browse</h3><p>Find games by category.</p></div>
                <div className="step"><h3>Review</h3><p>Rate and recommend games.</p></div>
                <div className="step"><h3>Share</h3><p>See what others think.</p></div>
            </section>
        </div>
    );
}

export default Home;

