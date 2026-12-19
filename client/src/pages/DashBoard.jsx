import UserManagement from "./UserManagement.jsx";
import "../styles/dashboard.css";
import {hasRole, useAuth} from "../context/AuthContext.jsx";
import {Link, Navigate, useNavigate, useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";

function DashBoard() {
    const {user, loading} = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;

    const [games, setGames] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [error, setError] = useState("");
    const [view, setView] = useState("games");
    const navigate = useNavigate();

    useEffect(()=> {
        async function loadGames() {
            try {
                const res = await fetch(`/v1/api/games?page=${page}&limit=10`);
                if (!res.ok) {
                    setError("Could not load games.")
                    return;
                }
                const body = await res.json();
                setGames(body.data);
                setTotalPages(body.totalPages);
                setError("");
            }
            catch {
                setError("Could not reach the server.");
            }
        }
        loadGames();
    }, [page]);

    if (loading) return null;
    if (!hasRole(user, "curator")) return <Navigate to="/" replace/>

    return (
        <div className="dashboardPage">
            <h2>{user.role === "admin" ? "Admin Dashboard" : "Curator Dashboard"}</h2>

            <div className="dashboardTabs">
                <button className={view === "games" ? "active": ""}
                        onClick={() => setView("games")}>
                    Games
                </button>
                {hasRole(user, "admin") && (
                    <button className={view === "users" ? "active" : ""}
                            onClick={() => setView("users")}>
                        Users
                    </button>
                )}
            </div>

            <hr/>
            {view === "games" && (
                <>
                    <div className="addBtn">
                        <button onClick={() => navigate(`/dashboard/addgame`)}>Add New Game</button>
                        <button onClick={() => navigate(`/dashboard/categories`)}>Manage Categories</button>
                    </div>

                    <table className="dataTable">
                        <thead>
                        <tr>
                            <th>#</th>
                            <th>Title</th>
                            <th>Categories</th>
                            <th>Min Players</th>
                            <th>Max Players</th>
                            <th>Min Age</th>
                            <th>Complexity</th>
                            <th>Publisher</th>
                            <th>Published Year</th>
                            <th>Created At</th>
                            <th>Updated At</th>
                            <th colSpan={2}>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {games.map((game=> (
                            <tr key={game.id}>
                                <td>{game.id}</td>
                                <td><Link to={`/games/${game.id}`}>{game.title}</Link></td>
                                <td>{game.categories.map((c)=> c.title).join(", ")}</td>
                                <td>{game.minPlayers}</td>
                                <td>{game.maxPlayers}</td>
                                <td>{game.minAge}</td>
                                <td>{game.complexity}</td>
                                <td>{game.publisher}</td>
                                <td>{game.publishedYear}</td>
                                <td>{new Date(game.updatedAt).toLocaleDateString()}</td>
                                <td>{new Date(game.createdAt).toLocaleDateString()}</td>
                                <td colSpan={2}>
                                    <div className="actions">
                                        <button type={"button"} className="btnEdit"
                                                onClick={() => navigate(`/dashboard/${game.id}/edit`)}>
                                            Edit Game</button>
                                    </div>
                                </td>
                            </tr>
                        )))}
                        </tbody>
                    </table>
                    {error && <p className="error">{error}</p>}
                    <div className="pagination">
                        <button disabled={page <= 1} onClick={()=> setSearchParams({page: page - 1})}>
                            prev
                        </button>
                        <button disabled={page >= totalPages} onClick={()=> setSearchParams({page: page + 1})}>
                            next
                        </button>
                    </div>
                </>
            )}

            {view === "users" && hasRole(user, "admin") && <UserManagement/>}
        </div>         
    );
}

export default DashBoard;