import Header from "./HeaderComponent.jsx";
import Footer from "./FooterComponent.jsx";
import {Outlet} from "react-router-dom";

function MainComponent() {
    return (
        <>
            <Header/>
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </>
    );
}

export default MainComponent;
