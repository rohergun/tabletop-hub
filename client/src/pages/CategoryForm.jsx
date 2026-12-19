import {Link, Navigate, useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {useAuth, hasRole} from "../context/AuthContext.jsx";
import "../styles/gameForm.css";


function CategoryForm() {
    const {user, loading} = useAuth();
    const {id} = useParams();
    const isEditing = Boolean(id);
    const [form, setForm] = useState({title: ""});
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        if (!isEditing) {
            setForm({title: ""});
            return;
        }

        async function loadCategory() {
            try {
                const res = await fetch(`/v1/api/categories/${id}`);

                if (!res.ok) {
                    const data = await res.json().catch(() => ({}));
                    setError(data.message || "Could not load the category.");
                    return;
                }
                const category = await res.json();
                setForm({title: category.title});
            }
            catch {
                setError("Could not reach the server please try again later.");
            }
        }
        loadCategory();
    }, [id, isEditing]);

    if (loading) return <p>Loading...</p>;
    if (!hasRole(user, "curator")) return <Navigate to="/" replace/>

    function handleChange(e) {
        setForm({...form, [e.target.name]: e.target.value});
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const errors = {};
        validateCategory(form.title, errors);
        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        const payload = {title: form.title.trim()};

        try {
            const res = await fetch(isEditing ? `/v1/api/categories/${id}` : `/v1/api/categories`, {
                method: isEditing ? "PATCH" : "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || (isEditing ? "Could not edit the category." : "Could not add the category."));
                return;
            }
            navigate(`/dashboard/categories`);
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
    }

    return (
        <div className="gameFormPage">
            <h2>{isEditing ? "Edit Category" : "Add Category"}</h2>

            {error && <p className="error">{error}</p>}

            <Link to="/dashboard/categories" className="cancelGameEdit">Cancel</Link>

            <form className="gameForm" onSubmit={handleSubmit} noValidate>
                <div className="gameFormActions">
                    <button type="submit" className="gameFormSubmitBtn">
                        {isEditing ? "Save changes" : "Add category"}
                    </button>
                </div>

                <div className="gameFormItem">
                    <label htmlFor="title">Title</label>
                    <input id="title" name="title" type="text" required value={form.title}
                           onChange={handleChange} minLength={3} maxLength={20}
                           aria-describedby="titleError"/>
                    <small>Must be unique, 3 to 20 characters.</small>
                    <span id="titleError" className="error" aria-live="polite">{fieldErrors.title}</span>
                </div>
            </form>
        </div>
    );
}

function validateCategory(data, errors) {
    const title = data.trim();
    if (!title) {
        errors.title = "Title is required.";
    }
    else if (title.length < 3 || title.length > 20) {
        errors.title = "Title length must be between 3-20 characters.";
    }
}

export default CategoryForm;
