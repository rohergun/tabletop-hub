import {Link, NavLink, useNavigate} from "react-router-dom";
import {useAuth, hasRole} from "../context/AuthContext.jsx";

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
                            {hasRole(user, "curator") && <Link to="/dashboard">Dashboard</Link>}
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
