import {useEffect, useState} from "react";

function UserManagement() {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadUsers() {
            try {
                const res = await fetch(`/v1/api/users?page=${page}&limit=10`);

                if (!res.ok) {
                    const data = await res.json().catch(() => ({}));
                    setError(data.message || "Could not load users.");
                    return;
                }
                const body = await res.json();
                setUsers(body.data);
                setTotalPages(body.totalPages);
                setError("");
            }
            catch {
                setError("Could not reach the server please try again later.");
            }
        }
        loadUsers();
    }, [page]);

    async function changeUserRole(id, role) {
        try {
            const res = await fetch(`/v1/api/users/${id}/role`, {
                method: "PATCH",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({role})
            });
            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                setError(data.message || "Could not change the role.");
                return;
            }
            setUsers(users.map(user => user.id === id ? data: user));
            setError("");
        }
        catch {
            setError("Could not reach the server please try again later.");
        }
    }

    return (
        <>
            <section className="userManagement">
                {error && <p className="error">{error}</p>}
                <table className="dataTable">
                    <thead>
                    <tr>
                        <th>#</th>
                        <th>Username</th>
                        <th>Role</th>
                        <th>Email</th>
                        <th>Name</th>
                        <th>Joined At</th>
                        <th colSpan={2}>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.userName}</td>
                            <td>{user.role}</td>
                            <td>{user.email}</td>
                            <td>{user.firstName}  {user.lastName}</td>
                            <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                            <td colSpan={2}>
                                <div className="actions">
                                    {user.role === "user" && (
                                        <button type={"button"} className="btnEdit"
                                                onClick={() => changeUserRole(user.id, "curator")}>
                                            Promote to Curator</button>)}

                                    {user.role === "curator" && (
                                        <button type={"button"} className="btnEdit"
                                                onClick={() => changeUserRole(user.id, "user")}>
                                            Demote to User</button>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                <div className="pagination">
                    <button disabled={page <= 1} onClick={() => setPage(page - 1)}>prev</button>
                    <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>next</button>
                </div>
            </section>
        </>
    )
}

export default UserManagement;