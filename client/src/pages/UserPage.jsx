import "../styles/userPage.css";
import avatar from "../assets/images/avatar-img.jpg"

function UserPage() {
    return (
        <div className="Profile">
            <header className="profileHeader">
                <img src={avatar} alt="user avatar" className="avatar"></img>
                <h1>Username</h1>
            </header>
            <hr/>
            <div className="profileMeta">
                <p>Name&Surname: name  surname </p>
                <p>Member since: createdAt</p>
                <p>Games reviewed: number of reviews</p>
            </div>
            <hr/>

            <section className="recentReviews">
                <h3>Recent Reviews</h3>
                <hr/>
                <p>sth</p>
            </section>
        </div>
    );
}

export default UserPage;