import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import "../styles/authPage.css";
import AuthBackground from "../components/AuthBackground.jsx";
import {validateLogin} from "../validation/authValidation.js";
import {useAuth} from "../context/AuthContext.jsx";

function Login() {
    const [form, setForm] = useState({email: "", password: ""});
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const navigate = useNavigate();
    const {setUser} = useAuth();

    function handleChange(e) {
        setForm({...form, [e.target.name]: e.target.value});
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        const errors = validateLogin(form);
        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        try {
            const res = await fetch("/v1/api/auth/login", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(form)
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Login Failed.");
                setForm({...form, password: ""});
                return;
            }
            const user = await res.json();
            setUser(user);
            navigate("/");
        }
        catch {
            setError("Could not reach the server. Try again.");
        }
    }

    return (
        <div className="authPage">
            <AuthBackground/>
        <form className="registerForm" onSubmit={handleSubmit} noValidate>
            <div className="formHeader">
                <h1>Welcome Back</h1>
            </div>

            <div className="formItem">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email"
                       value={form.email} onChange={handleChange} aria-describedby="emailError"/>
                <span id="emailError" className="error" aria-live="polite">{fieldErrors.email}</span>
            </div>

            <div className="formItem">
                <label htmlFor="password">Password</label>
                <input id="password" name="password" type="password" autoComplete="current-password"
                       value={form.password} onChange={handleChange} aria-describedby="passwordError"/>
                <span id="passwordError" className="error" aria-live="polite">{fieldErrors.password}</span>
            </div>

            {error && <p className="error">{error}</p>}

            <div className="formAction">
                <button type="submit" className="formSubmitBtn">Login</button>
            </div>

            <p className="formLinks">Don't have an account? <Link to="/register">Register</Link></p>
        </form>
        </div>
    );
}

export default Login;
