import {useEffect, useState} from "react";
import {Link, useNavigate, useParams} from "react-router-dom";
import "../styles/gamePage.css";
import {useAuth} from "../context/AuthContext.jsx";


function GamePage() {
    const {id} = useParams();
    const [game, setGame] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const {user} = useAuth();

    useEffect(()=> {
        async function load() {
           try {
               const [gameRes, reviewRes] = await Promise.all([
                   fetch(`/v1/api/games/${id}`),
                   fetch(`/v1/api/games/${id}/reviews`)
               ]);

               if (!gameRes.ok) {
                   setError("Game not found.");
                   return;
               }
               setGame(await gameRes.json());

               if (reviewRes.ok) {
                   setReviews(await reviewRes.json());
               }
           }
           catch (err) {
               setError("Could not reach the server please try again later.");
           }
        }
        load();
    }, [id]);

    if (error) return <p>{error}</p>
    if (!game) return <p>Loading...</p>;

    const avgRating = reviews.length ?
        (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : null;

    const hasReviewed = reviews.some(r => r.user.id === user?.id);

    let reviewAction;
    if (!user) {
        reviewAction = <p><Link to="/login">Log in</Link> to write a review.</p>;
    }
    else if (hasReviewed){
        reviewAction =
            <>
                <p>You already reviewed this game.</p>
            </>;
    }
    else {
        reviewAction = <p><Link to={`/games/${id}/review`}>Write a review</Link></p>
    }

    return (
        <div className="gamePage">

            <section className="gameHeader">

                <div className="gameInfo">
                    <h1>{game.title}</h1>
                    <p className="gameMeta">
                        {game.minPlayers}--{game.maxPlayers} Players - Published year[{game.publishedYear}] -
                        By: [{game.publisher ? `${game.publisher}` : "---"}]
                    </p>
                    <p className="gameMeta">
                        Age: {game.minAge}+ - Complexity [{game.complexity}/5]
                    </p>
                    <div className="gameCardTags">
                        {game.categories?.map(c => <span key={c.id} className="tag">{c.title}</span>)}
                    </div>
                    <p className="rating">
                        {avgRating ? `${avgRating}/10 (${reviews.length} reviews)`: "No reviews yet. Be the first one!"}
                    </p>
                </div>
            </section>

            <section className="gameDescription">
                <h2>About</h2>
                <p>{game.description}</p>
            </section>

            <section className="reviews">
                <h2>Reviews</h2>

                <div className="reviewAction">
                    {reviewAction}
                    {hasReviewed && (
                        <button type="button" onClick={() => navigate(`/games/${id}/review`)}>
                            Edit your review</button>
                    )}
                </div>

                <ul>
                    {reviews.map(r => (
                        <li key={r.id} className="reviewCard">
                            <strong>{r.user.userName}</strong> - [{r.rating}/10] {" "}
                            {r.isRecommended ? "Recommended" : "Doesn't recommend"}
                            {r.content && <p>{r.content}</p>}
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default GamePage;