import "../styles/dashboard.css";
import {hasRole, useAuth} from "../context/AuthContext.jsx";
import {Navigate, useNavigate, useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";

function DashBoard() {
    const {user, loading} = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;

    const [games, setGames] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [error, setError] = useState("");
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
            <h2>Curator Dashboard</h2>
            <hr/>
            <div className="addBtn">
                <button onClick={() => navigate(`/dashboard/addgame`)}>Add New Game</button>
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
                        <td>{game.title}</td>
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
                                {/*<button className="btnDelete">delete</button>*/}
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
        </div>
    );
}

export default DashBoard;