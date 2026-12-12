import {Link, NavLink, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext.jsx";

function Header() {
    const {user, loading, logoutClient} = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        await logoutClient();
        navigate("/");
    }

    return (
        <header className={"site-header"}>
            <NavLink to="/" className="logo">TableTopHub</NavLink>
            <nav className="header-nav">
                <Link to="/">Home</Link>
                <Link to="/browse">Browse</Link>
                {!loading && (
                    user ?
                        <>
                            <Link to="/profile">{user.userName}</Link>
                            <button type="button" className="logoutBtn" onClick={handleLogout}>Logout</button>
                        </>
                        :
                        <>
                            <Link to="/login">Login</Link>
                        </>
                )}
            </nav>
        </header>
    );
}

export default Header;
