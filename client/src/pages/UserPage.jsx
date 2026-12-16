import "../styles/userPage.css";
import avatar from "../assets/images/avatar-img.jpg"
import {useAuth} from "../context/AuthContext.jsx";
import {Link, Navigate, useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {validateUserUpdate} from "../validation/userValidation.js";

function UserPage() {
    const {user, setUser, loading} = useAuth();
    const [form, setForm] = useState({email:"", firstName:"", lastName:"", password:""});
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
       if (user) {
           setForm({email: user.email, firstName: user.firstName, lastName: user.lastName, password:""});
       }
    }, [user]);

    if (loading) {
        return <p>Loading...</p>;
    }
    if (!user) {
        return <Navigate to="/login" replace/>;
    }

    function handleChange(e) {
         setForm({...form, [e.target.name]: e.target.value});
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const {errors, changes} = validateUserUpdate(form, user);
        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        if (Object.keys(changes).length === 0) {
            setIsEditing(false);
            return;
        }

        try {
            const res = await fetch(`/v1/api/users/me`, {
               method: "PATCH",
               headers: {"Content-Type": "application/json"},
               body: JSON.stringify(changes)
            });

            if (res.ok) {
                setUser(await res.json());
                setIsEditing(false);
            }
            else {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Could not update profile.");
            }
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
    }

    async function handleDelete(e) {
        if (!window.confirm("Delete your account? This cannot be undone.")) {
            return;
        }

        try {
            const res = await fetch(`/v1/api/users/me`, {method:"DELETE"});

            if (res.ok) {
                navigate("/", {replace: true});
                setUser(null);
            }
            else {
                setError("Could not delete your account.");
            }
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
    }

    return (
        <div className="profile">
            {error && <strong><p className="error">{error}</p></strong>}
            <header className="profileHeader">
                <img src={avatar} alt="user avatar" className="avatar"></img>
                <h1>{user.userName}</h1>
            </header>
            <hr/>
            {isEditing ?
                (
                    <form className="profileForm" onSubmit={handleSubmit} noValidate>
                        <div className="profileFormItem">
                            <label htmlFor="email">Enter new email address</label>
                            <input id="email" name="email" type="email" value={form.email}
                                   onChange={handleChange} aria-describedby="editEmailError"/>
                            <small>Email address should be unique, please check for typos.</small>
                            <span id="editEmailError" className="error" aria-live="polite">{fieldErrors.email}</span>
                        </div>

                        <div className="profileFormItem">
                            <label htmlFor="firstName">Enter new first name</label>
                            <input id="firstName" name="firstName" type="text" value={form.firstName}
                                   onChange={handleChange} aria-describedby="editFirstNameError"/>
                            <span id="editFirstNameError" className="error" aria-live="polite">{fieldErrors.firstName}</span>
                        </div>

                        <div className="profileFormItem">
                            <label htmlFor="lastName">Enter new last name</label>
                            <input id="lastName" name="lastName" type="text" value={form.lastName}
                                   onChange={handleChange} aria-describedby="editLastNameError"/>
                            <span id="editLastNameError" className="error" aria-live="polite">{fieldErrors.lastName}</span>
                        </div>

                        <div className="profileFormItem">
                            <label htmlFor="password">New password</label>
                            <input id="password" name="password" type="password" autoComplete="new-password"
                                   value={form.password} onChange={handleChange} aria-describedby="editPasswordError"/>
                            <small>Leave empty to keep your current password. 8–40 characters.</small>
                            <span id="editPasswordError" className="error" aria-live="polite">{fieldErrors.password}</span>
                        </div>

                        <button className="btnUpdate" type="submit">Save</button>
                        <Link to="/" className="cancelLink">Cancel</Link>
                        <p className="dangerZone">Danger zone!</p>
                        <button className="btnDelete" type={"button"} onClick={handleDelete} >Delete your account</button>
                    </form>
                )
                :
                (
                    <div className="profileMeta">
                        <p>First Name: {user.firstName}</p>
                        <p>Last Name: {user.lastName}</p>
                        <p>Email Address: {user.email}</p>
                        <p>Member since: {new Date(user.createdAt).toLocaleDateString()} </p>
                        <button onClick={() => setIsEditing(true)}>Edit Profile</button>
                    </div>
                )
            }
            
        </div>
    );
}

export default UserPage;