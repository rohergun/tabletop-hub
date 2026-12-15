import {useAuth, hasRole} from "../context/AuthContext.jsx";
import {Navigate, useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import "../styles/gameForm.css"
import {validateGame} from "../validation/gameValidation.js";

const CURRENT_YEAR = new Date().getFullYear();

const initialForm = {
    title: "",
    description: "",
    minPlayers: "",
    maxPlayers: "",
    complexity: "",
    minAge: "",
    publishedYear: "",
    publisher: "",
    categoryIds: [],
};

function AddGamePage() {
    const {user, loading} = useAuth();
    const [form, setForm] = useState(initialForm);
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");
    const [fieldError, setFieldError] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        async function loadCategories() {
            try {
                const res = await fetch("/v1/api/categories");
                if (!res.ok) {
                    setError("Could not load the categories.");
                    return;
                }
                setCategories(await res.json());
            }
            catch {
                setError("Could not load categories.");
            }
        }
        loadCategories();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (!hasRole(user, "curator")) return <Navigate to="/" replace/>

    function handleChange(e) {
        setForm({...form, [e.target.name]: e.target.value});
    }

    function handleCategoryToggle(e) {
        const id = Number(e.target.value);
        const categoryIds = e.target.checked
            ? [...form.categoryIds, id]
            : form.categoryIds.filter((c) => c !== id);
        setForm({...form, categoryIds});
    }

    function handleReset() {
        setForm(initialForm);
        setError("");
        setFieldError({});
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        const errors = validateGame(form);
        setFieldError(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        const payload = {
            title: form.title.trim(),
            description: form.description.trim(),
            minPlayers: Number(form.minPlayers),
            maxPlayers: Number(form.maxPlayers),
            complexity: Number(form.complexity),
            minAge: form.minAge === "" ? null : Number(form.minAge),
            publishedYear: Number(form.publishedYear),
            publisher: form.publisher.trim() || null,
            categoryIds: form.categoryIds
        };

        try {
            const res = await fetch(`/v1/api/games`, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Game creation failed.");
                return;
            }
            navigate(`/dashboard`);
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
    }


    return (
        <div className="addGamePage">
            <h2>Add a new game</h2>
            <button type={"button"} className="backToDashboard"
               onClick={() => navigate("/dashboard")}>Back to Dashboard</button>

            {error && <p className="error">{error}</p>}

            <form className="addGameForm" onSubmit={handleSubmit} onReset={handleReset} noValidate>
                <div className="addGameFormActions">
                    <button type="submit" className="addGameSubmitBtn">Add game</button>
                    <button type="reset" className="addGameResetBtn">Reset</button>
                </div>

                <div className="addGameFormItem">
                    <label htmlFor="title">Title</label>
                    <input id="title" name="title" type="text" required value={form.title}
                           onChange={handleChange} minLength={2} maxLength={99}
                           aria-describedby="titleError" placeholder="Enter a title"/>
                    <small>Must be unique, 2 to 99 characters.</small>
                    <span id="titleError" className="error" aria-live="polite">{fieldError.title}</span>
                </div>

                <div className="addGameFormItem">
                    <label htmlFor="description">Description</label>
                    <textarea id="description" name="description" required value={form.description}
                              onChange={handleChange} rows={6} minLength={21} maxLength={499}
                              aria-describedby="descriptionError"/>
                    <small>{form.description.length} / 499 (at least 21)</small>
                    <span id="descriptionError" className="error" aria-live="polite">{fieldError.description}</span>
                </div>

                <div className="addGameFormItem">
                    <label htmlFor="minPlayers">Minimum players</label>
                    <input id="minPlayers" name="minPlayers" type="number" required value={form.minPlayers}
                           onChange={handleChange} min={1} step={1} aria-describedby="minPlayersError"/>
                    <span id="minPlayersError" className="error" aria-live="polite">{fieldError.minPlayers}</span>
                </div>

                <div className="addGameFormItem">
                    <label htmlFor="maxPlayers">Maximum players</label>
                    <input id="maxPlayers" name="maxPlayers" type="number" required value={form.maxPlayers}
                           onChange={handleChange} min={form.minPlayers || 1} step={1}
                           aria-describedby="maxPlayersError"/>
                    <small>Must be equal to or greater than minimum players.</small>
                    <span id="maxPlayersError" className="error" aria-live="polite">{fieldError.maxPlayers}</span>
                </div>
                
                <div className="addGameFormItem">
                    <label htmlFor="complexity">Complexity</label>
                    <select id="complexity" name="complexity" required value={form.complexity}
                            onChange={handleChange} aria-describedby="complexityError">
                        <option value="" disabled>Select complexity</option>
                        <option value="1">1 - Very easy</option>
                        <option value="2">2 - Easy</option>
                        <option value="3">3 - Normal</option>
                        <option value="4">4 - Hard</option>
                        <option value="5">5 - Challenging/Complicated</option>
                    </select>
                    <span id="complexityError" className="error" aria-live="polite">{fieldError.complexity}</span>
                </div>

                <div className="addGameFormItem">
                    <label htmlFor="minAge">Minimum age (optional)</label>
                    <input id="minAge" name="minAge" type="number" value={form.minAge}
                           onChange={handleChange} min={0} max={18} step={1}
                           aria-describedby="minAgeError"/>
                    <small>Between 0 and 18.</small>
                    <span id="minAgeError" className="error" aria-live="polite">{fieldError.minAge}</span>
                </div>

                <div className="addGameFormItem">
                    <label htmlFor="publishedYear">Published year</label>
                    <input id="publishedYear" name="publishedYear" type="number" required
                           value={form.publishedYear} onChange={handleChange}
                           min={1900} max={CURRENT_YEAR} step={1}
                           aria-describedby="publishedYearError" placeholder={String(CURRENT_YEAR)}/>
                    <small>Between 1900 and {CURRENT_YEAR}.</small>
                    <span id="publishedYearError" className="error" aria-live="polite">{fieldError.publishedYear}</span>
                </div>

                <div className="addGameFormItem">
                    <label htmlFor="publisher">Publisher (optional)</label>
                    <input id="publisher" name="publisher" type="text" value={form.publisher}
                           onChange={handleChange} aria-describedby="publisherError"
                           placeholder="Enter publisher name"/>
                    <span id="publisherError" className="error" aria-live="polite">{fieldError.publisher}</span>
                </div>

                <fieldset className="addGameFormItem" aria-describedby="categoryIdsError">
                    <legend>Categories (choose at least one)</legend>
                    {categories.length === 0 && <p>No categories available.</p>}
                    {categories.map((category) => (
                        <label key={category.id} className="categoryOption" htmlFor={`category-${category.id}`}>
                            <input id={`category-${category.id}`} type="checkbox" name="categoryIds"
                                   value={category.id}
                                   checked={form.categoryIds.includes(category.id)}
                                   onChange={handleCategoryToggle}/>
                            {category.title}
                        </label>
                    ))}
                    <span id="categoryIdsError" className="error" aria-live="polite">{fieldError.categoryIds}</span>
                </fieldset>

            </form>
        </div>
    );
}

export default AddGamePage;
