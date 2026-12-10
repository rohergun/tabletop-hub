import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import "../styles/gamePage.css";


function GamePage() {
    const {id} = useParams();
    const [game, setGame] = useState(null);
    const [reviews, setReviews] = useState([]);

    useEffect(()=> {
        async function load() {
           try {
               const [gameRes, reviewRes] = await Promise.all([
                   fetch(`/v1/api/games/${id}`),
                   fetch(`/v1/api/games/${id}/reviews`)
               ]);

               if (!gameRes.ok) {
                   return;
               }
               setGame(await gameRes.json());

               if (reviewRes.ok) {
                   setReviews(await reviewRes.json());
               }
           }
           catch (err) {
               console.log(err);
           }
        }
        load();
    }, [id]);

    if (!game) return <p>Loading...</p>;

    const avgRating = reviews.length ?
        (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : null;

    return (
        <div className="gamePage">
            <section className="gameHeader">
                {/*<div className="gameCover">{game.title}</div>*/}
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