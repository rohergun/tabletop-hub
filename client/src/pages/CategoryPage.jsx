import {useAuth, hasRole} from "../context/AuthContext.jsx";
import {useEffect, useState} from "react";
import {Navigate, useNavigate} from "react-router-dom";

function CategoryPage() {
    const {user, loading} = useAuth();
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");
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
                setCategories(await res.json())
            }
            catch {
                setError("Could not reach the server please try again later.");
            }
        }
        loadCategories();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (!hasRole(user, "curator")) return <Navigate to={'/'} replace />;


    async function handleDelete(id) {
        if (!window.confirm("Delete this category? There is no undone.")) {
            return;
        }
        setError("");

        try {
            const res = await fetch(`/v1/api/categories/${id}`, {method:"DELETE"});

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Could not delete the category.");
                return;
            }
            setCategories(categories.filter((category) => category.id !== id));
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
    }

    return (
        <div className="categoryPage">
            {error && <strong><p className="error">{error}</p></strong>}

            <div className="addBtn">
                <button onClick={() => navigate(`/dashboard/categories/add`)}>Add New Category</button>
            </div>

            <table className="dataTable">
                <thead>
                <tr>
                    <th>#</th>
                    <th>title</th>
                    <th colSpan={2} className="actions">Actions</th>
                </tr>
                </thead>
                <tbody>
                {categories.map((category) => (
                    <tr key={category.id}>
                        <td>{category.id}</td>
                        <td>{category.title}</td>
                        <td colSpan={2}>

                            <div className="actions">
                                <button className="btnEdit"
                                        onClick={() =>
                                            navigate(`/dashboard/categories/${category.id}/edit`)}>Edit</button>

                                <button className="btnDelete" onClick={() => handleDelete(category.id)}>Delete</button>
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default CategoryPage;