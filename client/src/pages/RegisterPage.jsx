import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import "../styles/authPage.css";
import AuthBackground from "../components/AuthBackground.jsx";
import {validateRegister} from "../validation/authValidation.js";

const initialForm = {
    userName: "",
    email: "",
    password: "",
    firstName: "",
    lastName: "",
};

function Register() {
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const navigate = useNavigate();

    function handleChange(e) {
        setForm({...form, [e.target.name]: e.target.value})
    }

    function handleReset() {
        setForm(initialForm);
        setError("");
        setFieldErrors({});
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const errors = validateRegister(form);
        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
       }

        try {
            const res = await fetch("/v1/api/auth/register", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(form),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => {});
                setError(data.message || "Registration Failed");
                return;
            }
            navigate("/login");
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
                   <h1>Create Account</h1>
               </div>
               <div className="formItem">
                   <label htmlFor="userName">Username</label>
                   <input id="userName" name="userName" value={form.userName} onChange={handleChange}
                          aria-describedby="userNameError"/>
                   <span id="userNameError" className="error" aria-live="polite">{fieldErrors.userName}</span>
               </div>

               <div className="formItem">
                   <label htmlFor="email">Email</label>
                   <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
                          aria-describedby="emailError"/>
                   <span id="emailError" className="error" aria-live="polite">{fieldErrors.email}</span>
               </div>

               <div className="formItem">
                   <label htmlFor="password">Password</label>
                   <input id="password" name="password" type="password" value={form.password} onChange={handleChange}
                          autoComplete="new-password" minLength="8" maxLength="40" aria-describedby="passwordError"/>
                   <span id="passwordError" className="error" aria-live="polite">{fieldErrors.password}</span>
               </div>

               <div className="formRow">
               <div className="formItem">
                   <label htmlFor="firstName">First Name</label>
                   <input id="firstName" name="firstName" value={form.firstName} onChange={handleChange}
                          aria-describedby="firstNameError"/>
                   <span id="firstNameError" className="error" aria-live="polite">{fieldErrors.firstName}</span>
               </div>

               <div className="formItem">
                   <label htmlFor="lastName">Last Name</label>
                   <input id="lastName" name="lastName" value={form.lastName} onChange={handleChange}
                          aria-describedby="lastNameError"/>
                   <span id="lastNameError" className="error" aria-live="polite">{fieldErrors.lastName}</span>
               </div>
               </div>

               {error && <p className="error">{error}</p>}

               <div className="formAction">
                   <button type="submit" className="formSubmitBtn">Register</button>
                   <button type="button" className="formResetBtn" onClick={handleReset}>Reset</button>
               </div>

               <p className="formLinks">Already have an account? <Link to="/login">Login</Link></p>
           </form>
       </div>
    )
}

export default Register;
