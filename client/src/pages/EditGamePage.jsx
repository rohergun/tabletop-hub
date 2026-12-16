import {Link, Navigate, useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {useAuth, hasRole} from "../context/AuthContext.jsx";
import {validateGame} from "../validation/gameValidation.js";


function EditGamePage() {
    const {user, loading} = useAuth();
    const {id} = useParams();
    
    const [form, setForm] = useState({});
    const [categories, setCategories] = useState([])
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const navigate = useNavigate();


    useEffect(() => {
        async function loadCategories() {
            try {
                const res = await fetch(`/v1/api/categories`);

                if (!res.ok) {
                    const data = await res.json().catch(() => ({}));
                    setError(data.message || "Could not load the categories.");
                    return;
                }
                setCategories(await res.json());
            }
            catch {
                setError("Could not reach the server please try again later.");
            }
        }
        loadCategories();
    }, []);

    useEffect(() => {
        async function loadGame() {
            try {
                const res = await fetch(`/v1/api/games/${id}`);

                if (!res.ok) {
                    const data = await res.json().catch(() => {});
                    setError(data.message || "Could not load the game.");
                    return;
                }
                const game = await res.json();

                setForm({
                    title: game.title,
                    description: game.description,
                    minPlayers: game.minPlayers,
                    maxPlayers: game.maxPlayers,
                    complexity: game.complexity,
                    minAge: game.minAge ?? "",
                    publishedYear: game.publishedYear,
                    publisher: game.publisher ?? "",
                    categoryIds: game.categories.map((c) => c.id)
                });
            }
            catch {
                setError("Could not reach the server please try again later.");
            }
        }
        loadGame();
    }, [id]);
    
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

    async function handleSubmit(e){
        e.preventDefault();
        setError("");

        const errors = validateGame(form);
        setFieldErrors(errors)

        if (Object.keys(errors).length > 0) {
            return;
        }

        const payload = {
            title: form.title.trim(),
            description: form.description.trim(),
            minPlayers: Number(form.minPlayers),
            maxPlayers: Number(form.maxPlayers),
            complexity: Number(form.complexity),
            minAge: form.minAge === "" ? null : form.minAge,
            publishedYear: Number(form.publishedYear),
            publisher: form.publisher === "" ? null : form.publisher.trim(),
            categoryIds: form.categoryIds
        };

        try {
            const res = await fetch(`/v1/api/games/${id}`, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Could not edit the game.");
                return;
            }
            navigate(`/dashboard`);
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
    }

    async function handleDelete() {
        if (!window.confirm("Delete your account? This cannot be undone.")) {
            return;
        }
        setError("");

        try {
            const res = await fetch(`/v1/api/games/${id}`, {method: "DELETE"});

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Could not delete the game.");
                return;
            }
            navigate(`/dashboard`);
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
        
    }

    return (
        <div className="gameFormPage">
            <h2>Edit {form.title}</h2>

            {error && <p className="error">{error}</p>}

            <Link to="/dashboard" className="cancelGameEdit">Cancel Edit</Link>

            <form className="gameForm" onSubmit={handleSubmit} noValidate>
                <div className="gameFormActions">
                    <button type="submit" className="gameFormSubmitBtn">Save changes</button>
                    <button type="button" className="gameFormDangerBtn" onClick={handleDelete}>Delete game</button>
                </div>

                <div className="gameFormItem">
                    <label htmlFor="title">Title</label>
                    <input id="title" name="title" type="text" required value={form.title}
                           onChange={handleChange} minLength={2} maxLength={99}
                           aria-describedby="titleError"/>
                    <small>Must be unique, 2 to 99 characters.</small>
                    <span id="titleError" className="error" aria-live="polite">{fieldErrors.title}</span>
                </div>

                <div className="gameFormItem">
                    <label htmlFor="description">Description</label>
                    <textarea id="description" name="description" required value={form.description}
                              onChange={handleChange} rows={6} minLength={21} maxLength={499}
                              aria-describedby="descriptionError"/>
                    <small>{form.description?.length ?? 0} / 499 (at least 21)</small>
                    <span id="descriptionError" className="error" aria-live="polite">{fieldErrors.description}</span>
                </div>

                <div className="gameFormItem">
                    <label htmlFor="minPlayers">Minimum players</label>
                    <input id="minPlayers" name="minPlayers" type="number" required value={form.minPlayers}
                           onChange={handleChange} min={1} step={1} aria-describedby="minPlayersError"/>
                    <span id="minPlayersError" className="error" aria-live="polite">{fieldErrors.minPlayers}</span>
                </div>

                <div className="gameFormItem">
                    <label htmlFor="maxPlayers">Maximum players</label>
                    <input id="maxPlayers" name="maxPlayers" type="number" required value={form.maxPlayers}
                           onChange={handleChange} min={form.minPlayers || 1} step={1}
                           aria-describedby="maxPlayersError"/>
                    <small>Must be equal to or greater than minimum players.</small>
                    <span id="maxPlayersError" className="error" aria-live="polite">{fieldErrors.maxPlayers}</span>
                </div>

                <div className="gameFormItem">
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
                    <span id="complexityError" className="error" aria-live="polite">{fieldErrors.complexity}</span>
                </div>

                <div className="gameFormItem">
                    <label htmlFor="minAge">Minimum age (optional)</label>
                    <input id="minAge" name="minAge" type="number" value={form.minAge}
                           onChange={handleChange} min={0} max={18} step={1}
                           aria-describedby="minAgeError"/>
                    <small>Between 0 and 18.</small>
                    <span id="minAgeError" className="error" aria-live="polite">{fieldErrors.minAge}</span>
                </div>

                <div className="gameFormItem">
                    <label htmlFor="publishedYear">Published year</label>
                    <input id="publishedYear" name="publishedYear" type="number" required
                           value={form.publishedYear} onChange={handleChange}
                           min={1900} max={new Date().getFullYear()} step={1}
                           aria-describedby="publishedYearError"/>
                    <span id="publishedYearError" className="error" aria-live="polite">{fieldErrors.publishedYear}</span>
                </div>

                <div className="gameFormItem">
                    <label htmlFor="publisher">Publisher (optional)</label>
                    <input id="publisher" name="publisher" type="text" value={form.publisher}
                           onChange={handleChange} aria-describedby="publisherError"/>
                    <span id="publisherError" className="error" aria-live="polite">{fieldErrors.publisher}</span>
                </div>

                <fieldset className="gameFormItem" aria-describedby="categoryIdsError">
                    <legend>Categories (choose at least one)</legend>
                    {categories.length === 0 && <p>No categories available.</p>}
                    {categories.map((category) => (
                        <label key={category.id} className="categoryOption" htmlFor={`category-${category.id}`}>
                            <input id={`category-${category.id}`} type="checkbox" name="categoryIds"
                                   value={category.id}
                                   checked={form.categoryIds?.includes(category.id) ?? false}
                                   onChange={handleCategoryToggle}/>
                            {category.title}
                        </label>
                    ))}
                    <span id="categoryIdsError" className="error" aria-live="polite">{fieldErrors.categoryIds}</span>
                </fieldset>
            </form>
        </div>
    )
}

export default EditGamePage;