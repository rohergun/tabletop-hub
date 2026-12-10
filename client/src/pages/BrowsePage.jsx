import {Link, useSearchParams} from "react-router-dom";
import "../styles/browsePage.css"
import {useEffect, useState} from "react";

function BrowsePage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const [games, setGames] = useState([]);
    // const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        async function loadGames() {
            try {
                const res = await fetch(`/v1/api/games?page=${page}&limit=6`);

                if (!res.ok) {
                    return;
                }

                const body = await res.json();
                setGames(body.data);
                setTotalPages(body.totalPages);
            }
            catch (err) {
                console.log(err);
            }
        }
        loadGames();
    }, [page]);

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

                <div className="pagination">
                    <button onClick={() => setSearchParams({page: page - 1})} disabled={page === 1}>
                        Previous
                    </button>
                    <span>Page {page} of {totalPages}</span>
                    <button onClick={()=> setSearchParams({page: page + 1})} disabled={page >= totalPages}>
                        Next
                    </button>
                </div>
            </section>

        </div>
    )
}

export default BrowsePage;