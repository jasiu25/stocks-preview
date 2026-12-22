import { useNavigate } from "react-router"
import './Nav.css'

export default function Nav() {
    const navigate = useNavigate();
    return (
        <nav>
            <h1 onClick={() => navigate("/")}>Stock previews</h1>
            <span>
                <button onClick={() => navigate("/")}><span className="material-symbols-outlined">home</span></button>
                <button onClick={() => navigate("/items/add")}><span className="material-symbols-outlined">add</span></button>
            </span>
        </nav>
    )
}