import {Link, useSearchParams} from "react-router-dom";
import "../styles/browsePage.css"
import {useEffect, useState} from "react";

function BrowsePage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryId = searchParams.get("category");
    const page = Number(searchParams.get("page")) || 1;
    const [games, setGames] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");
    const [categoryError, setCategoryError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadGames() {
            const categoryQuery = categoryId ? `&category=${categoryId}` : "";
            setLoading(true);
            setError("");
            try {
                const res = await fetch(`/v1/api/games?page=${page}&limit=6${categoryQuery}`);

                if (!res.ok) {
                    const data = await res.json().catch(() => ({}));
                    setError(data.message || "Could not load games.");
                    return;
                }

                const body = await res.json();
                setGames(body.data);
                setTotalPages(body.totalPages);
            }
            catch {
               setError("Could not reach the server please try again later.");
            }
            finally {
                setLoading(false);
            }
        }
        loadGames();
    }, [page, categoryId]);

    useEffect(() => {
       async function loadCategories() {
           try {
               const res = await fetch(`/v1/api/categories`);

               if (!res.ok) {
                   const data = await res.json().catch(() => ({}));
                   setCategoryError(data.message || "Could not load the categories.");
                   return;
               }
               setCategories(await res.json());
           }
           catch {
               setCategoryError("Could not reach the server please try again later.");
           }
       }
       loadCategories();
    }, []);

    function goToPage(newPage) {
        const params = {page: newPage};
        if (categoryId) params.category = categoryId;
        setSearchParams(params);
    }

    return (
        <div className="browsePage">
            <aside className="sideBar">
                <h2>Popular Categories</h2>
                {categoryError && <p className="error">{categoryError}</p>}
                <nav>
                   <ul className="categoryList">
                       <li>
                           <Link to="/browse" className={!categoryId ? "active": ""}>All games</Link>
                       </li>
                       {categories.map((category) => (
                          <li key={category.id}>
                              <Link to={`?category=${category.id}`}
                                    className={categoryId === String(category.id) ? "active" : ""}>
                                  {category.title}
                              </Link>
                          </li>
                       ))}
                   </ul>
                </nav>
            </aside>

            <section className="gameArea">
                <h2>Browse Boardgames</h2>
                {loading && <p>Loading...</p>}
                {error && <p className="error">{error}</p>}
                {!loading && !error && games.length === 0 && <p>No games found.</p>}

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
                    <button onClick={() => goToPage(page - 1)} disabled={page === 1}>
                        Previous
                    </button>
                    <span>Page {page} of {totalPages}</span>
                    <button onClick={()=> goToPage(page + 1)} disabled={page >= totalPages}>
                        Next
                    </button>
                </div>
            </section>

        </div>
    )
}

export default BrowsePage;