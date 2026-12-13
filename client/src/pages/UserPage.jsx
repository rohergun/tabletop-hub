import "../styles/userPage.css";
import avatar from "../assets/images/avatar-img.jpg"
import {useAuth} from "../context/AuthContext.jsx";
import {Navigate} from "react-router-dom";

function UserPage() {
    const {user, loading} = useAuth();

    if (loading) {
        return null;
    }
    if (!user) {
        return <Navigate to="/login" replace/>;
    }

    return (
        <div className="profile">
            <header className="profileHeader">
                <img src={avatar} alt="user avatar" className="avatar"></img>
                <h1>{user.userName}</h1>
            </header>
            <hr/>

            <div className="profileMeta">
                <p>Name&Surname: {user.firstName} | {user.lastName} </p>
                <p>Member since: {new Date(user.createdAt).toLocaleDateString()} </p>
            </div>
            
        </div>
    );
}

export default UserPage;