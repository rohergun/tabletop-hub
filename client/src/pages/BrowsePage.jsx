import {Link} from "react-router-dom";
import "../styles/browsePage.css"
import {useEffect, useState} from "react";

function BrowsePage() {
    const [games, setGames] = useState([]);

    useEffect(() => {
        async function loadGames() {
            try {
                const res = await fetch("/v1/api/games");
                if (!res.ok) return;
                setGames(await res.json());
            }
            catch (err) {
                console.log(err);
            }
        }
        loadGames();
    }, []);

    return (
        <div className="browsePage">
            <aside className="sideBar">
                <h2>Popular Categories</h2>
                <nav>
                    <ul className="categoryList">
                        <li><Link to="/">Strategy</Link></li>
                        <li><Link to="/">Party</Link></li>
                        <li><Link to="/">Cooperative</Link></li>
                        <li><Link to="/">Family</Link></li>
                    </ul>
                </nav>
                <Link to="/" className="seeAll">See all Categories</Link>
            </aside>

            <section className="gameArea">
                <h2>Browse Boardgames</h2>
                <div className="gameGrid">
                    {games.map(game => (
                        <Link key={game.id} to={`/games/${game.id}`} className="gameCard">
                            <div className="gameCardCover">{game.title}</div>
                            <div className="gameCardBody">
                                <p className="gameCardMeta">
                                    {game.minPlayers}--{game.maxPlayers} players - PublishedDate: {game.publishedYear}
                                    - Complexity: [{game.complexity}/5]
                                </p>
                            </div>
                            <div className="gameCardTags">
                                {game.categories?.map(c => (
                                    <span key={c.id} className="tag">{c.title}</span>
                                ))}
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

        </div>
    )
}

export default BrowsePage;