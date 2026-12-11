import "../styles/dashboard.css";

function DashBoard() {
    return (
        <div className="dashboardPage">
            <h2>Curator Dashboard</h2>
            <hr/>
            <div className="addBtn">
                <button>Add New Game</button>
            </div>

            <table className="dataTable">
                <thead>
                <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Min Players</th>
                    <th>Max Players</th>
                    <th>Min Age</th>
                    <th>Complexity</th>
                    <th>Published Year</th>
                    <th>Publisher</th>
                    <th>Created At</th>
                    <th>Updated At</th>
                    <th colSpan={2}>Actions</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td>e</td>
                    <td>e</td>
                    <td>e</td>
                    <td>e</td>
                    <td>e</td>
                    <td>e</td>
                    <td>e</td>
                    <td>e</td>
                    <td>e</td>
                    <td>e</td>
                    <td>e</td>
                    <td><button className="btnUpdate">update</button></td>
                    <td><button className="btnDelete">delete</button></td>
                </tr>
                </tbody>
            </table>
        </div>
    );
}

export default DashBoard;