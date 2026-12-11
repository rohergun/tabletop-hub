import {Routes, Route} from "react-router-dom";
import MainComponent from "./components/MainComponent.jsx";
import Home from "./pages/HomePage.jsx";
import Register from "./pages/RegisterPage.jsx";
import Login from "./pages/LoginPage.jsx";
import BrowsePage from "./pages/BrowsePage.jsx";
import GamePage from "./pages/GamePage.jsx";
import DashBoard from "./pages/DashBoard.jsx";
import UserPage from "./pages/UserPage.jsx";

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
            </Route>
        </Routes>
    );
}

export default App;
