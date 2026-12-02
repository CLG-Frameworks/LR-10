import "./App.css";
import CartContainer from "./components/CartContainer.jsx";
import Navbar from "./components/Navbar.jsx";
import {useGlobalContext} from "./useGlobalContext.js";

export default function App() {

    const { loading } = useGlobalContext();

    if (loading) {
        return (
            <div className="loading">
                <h1>
                    Loading...
                </h1>
            </div>
        );
    }

    return (
        <main>
            <Navbar />
            <CartContainer />
        </main>
    );
}
