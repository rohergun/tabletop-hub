import {useState} from "react";
import {Link} from "react-router-dom";
import "../registerPage.css";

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

    function handleChange(e) {
        setForm({...form, [e.target.name]: e.target.value });
    }

    function handleReset() {
        setForm(initialForm);
        setError("");
        setFieldErrors({});
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const res = await fetch("", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(form)
        });

        if (!res.ok) {
            const data = await res.json();
            setError(data.message || "Registration failed");
            return;
        }
        // success navigate to login page
    }

    return (
       <>
           <form className="registerForm" onSubmit={handleSubmit} noValidate>
               <h1>Create Account</h1>
               <div className="formItem">
                   <label htmlFor="userName">UserName</label>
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
                          autoComplete="new-password" aria-describedby="passwordError"/>
                   <span id="passwordError" className="error" aria-live="polite">{fieldErrors.password}</span>
               </div>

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

               {error && <p className="error">{error}</p>}

               <div className="formAction">
                   <button type="submit" className="formSubmitBtn">Register</button>
                   <button type="button" className="formResetBtn" onClick={handleReset}>Reset</button>
               </div>

               <p className="formLinks"><Link to="/">Go back home</Link> </p>
               <p className="formLinks">Already have an account? <Link to="/">Login</Link></p>
           </form>
       </>
    )
}

export default Register;
