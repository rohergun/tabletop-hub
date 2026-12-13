import {Link, Navigate, useNavigate, useParams} from "react-router-dom";
import {useAuth} from "../context/AuthContext.jsx";
import {useEffect, useState} from "react";
import {validateReview} from "../validation/reviewValidation.js";
import "../styles/reviewPage.css"

function ReviewPage() {
    const {id} = useParams();
    const navigate = useNavigate();
    const {user, loading} = useAuth();
    const [form, setForm] = useState({rating:"", isRecommended: true, content:""});
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (!user) return;

        async function loadMine() {
            try {
                const res = await fetch(`/v1/api/games/${id}/reviews/me`);

                if (res.ok) {
                    const mine = await res.json();
                    setForm({rating: mine.rating, isRecommended: mine.isRecommended, content: mine.content ?? ""});
                    setIsEditing(true);
                }
            }
            catch {
                setError("Could not reach the server please try again later.");
            }
        }
        loadMine();
    }, [id, user]);

    if (loading) return <p>Loading...</p>
    if (!user) return <Navigate to="/login"/>

    function handleChange(e) {
        const {name, type, value, checked} = e.target;
        setForm({...form, [name]: type === "checkbox" ? checked : value});
    }

    async function handleSubmit(e){
        e.preventDefault();

        setError("");
        const errors = validateReview(form);
        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        try {
            const res = await fetch(`/v1/api/games/${id}/reviews/`, {
                method: isEditing ? "PUT" : "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({...form, rating: Number(form.rating)})
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Review failed.");
                return;
            }
            navigate(`/games/${id}`);
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
    }

    async function handleDelete() {
        if (!confirm("Delete your review?")) {
            return;
        }
        setError("");

        try {
            const res = await fetch(`/v1/api/games/${id}/reviews/`, {method: "DELETE"});

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Could not delete review.");
                return;
            }
            navigate(`/games/${id}`);
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
    }

    return (
        <div className="reviewFormPage">
            <h2>{isEditing ? "Edit your review" : "Complete your review"}</h2>

            <form className="reviewForm" onSubmit={handleSubmit} noValidate>

                <div className="reviewActions">
                    <button type="submit" className="postReview">Post Review</button>
                    <Link to={`/games/${id}`} className="cancelReview">Cancel</Link>
                </div>

                {isEditing &&
                    (
                        <button type="button" className="reviewBtnDelete" onClick={handleDelete}>Delete Review</button>
                    )
                }

                {error && <p className="error">{error}</p>}

                <div className="reviewItem">
                    <label htmlFor="rating">Enter a rating ⭐</label>
                    <input id="rating" name="rating" type="number" value={form.rating} onChange={handleChange}
                           aria-describedby="ratingError" min={1} max={10}/>
                    <span id="ratingError" className="error" aria-live="polite">{fieldErrors.rating}</span>
                </div>

                <div className="checkboxItem">
                    <input id="isRecommended" name="isRecommended" type="checkbox"
                           checked={form.isRecommended} onChange={handleChange}/>
                    <label htmlFor="isRecommended">I recommend this game to others 👍</label>
                </div>

                <div className="reviewContent">
                    <label htmlFor="content">Write your review (optional)</label>
                    <textarea id="content" name="content" value={form.content} onChange={handleChange}
                              rows={6} maxLength={2000} placeholder="What do you think of the game?"
                              aria-describedby="contentError"/>
                    <small>{form.content.length} / 2000</small>
                    <span id="contentError" className="error" aria-live="polite">{fieldErrors.content}</span>
                </div>
            </form>
        </div>
    );
}

export default ReviewPage;