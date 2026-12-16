import {Routes, Route} from "react-router-dom";
import MainComponent from "./components/MainComponent.jsx";
import Home from "./pages/HomePage.jsx";
import Register from "./pages/RegisterPage.jsx";
import Login from "./pages/LoginPage.jsx";
import BrowsePage from "./pages/BrowsePage.jsx";
import GamePage from "./pages/GamePage.jsx";
import DashBoard from "./pages/DashBoard.jsx";
import UserPage from "./pages/UserPage.jsx";
import ReviewPage from "./pages/ReviewPage.jsx";
import AddGamePage from "./pages/AddGamePage.jsx";
import EditGamePage from "./pages/EditGamePage.jsx";

function App() {
    return (
        <Routes>
            <Route path="/" element={<MainComponent/>}>
                <Route index element={<Home/>}/>
                <Route path="login" element={<Login/>}/>
                <Route path="register" element={<Register/>}/>
                <Route path="browse" element={<BrowsePage/>}/>
                <Route path="games/:id" element={<GamePage/>}/>
                <Route path="dashboard" element={<DashBoard/>}/>
                <Route path="/profile" element={<UserPage/>}/>
                <Route path="/games/:id/review" element={<ReviewPage/>}/>
                <Route path="/dashboard/addgame" element={<AddGamePage/>}/>
                <Route path="/dashboard/:id/edit" element={<EditGamePage/>}/>
            </Route>
        </Routes>
    );
}

export default App;
