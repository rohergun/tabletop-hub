import {Link, NavLink} from "react-router-dom";

function Header() {
    return (
        <header className={"site-header"}>
            <NavLink to="/" className="logo">TableTopHub</NavLink>
            <nav className={"header-nav"}>
                <Link to="/">Home</Link>
                <Link to=" ">Browse</Link>
                <Link to="/login">Login</Link>
                {/*<Link to="/register">Register</Link>*/}
            </nav>
        </header>
    );
}

export default Header;
