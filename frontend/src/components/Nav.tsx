import { useNavigate } from "react-router"
import './Nav.css'

export default function Nav() {
    const navigate = useNavigate();
    return (
        <nav>
            <h1 onClick={() => navigate("/")}>Stock preview</h1>
            <span>
                <button onClick={() => navigate("/")}>home</button>
                <button onClick={() => navigate("/items/add")}>add</button>
            </span>
        </nav>
    )
}