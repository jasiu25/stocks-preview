import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Item } from "../../types/Item";
import Nav from "../components/Nav";
import './ItemDelete.css'
import { apiUrl } from "../utilities/importEnv";

export default function ItemDelete() {
    const { id } = useParams();
    const [error, setError] = useState<string>("");
    const [item, setItem] = useState<Item | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function getItem() {
            try {
                const response = await fetch(`${apiUrl}/items/${id}`);
                const result = await response.json();
                if (response.status === 404) {
                    setError(result.error);
                }
                if (response.ok) setItem(result);
            } catch (error) {
                console.log(error)
            }
        }
        getItem()
    }, [id])

    if (item === null) return error ? <p>{error}</p> : <p>Loading...</p>

    async function handleDelete() {
        try {
            const response = await fetch(`${apiUrl}/items/${id}`, {
                method: "DELETE"
            });
            if (response.ok) {
                navigate("/");
            }
        } catch (error) {
            console.log(error)
        }
    }

    return(
        <>
            <Nav/>
            <div id="item-delete-card">
                <small>Item #{item.id}</small>
                <h2>Are you sure you want to delete product "{item.name}"?</h2>
                <div id="buttons-wrapper">
                    <button onClick={handleDelete}>Yes</button>
                    <button onClick={() => navigate(`/items/${id}`)}>No</button>
                </div>
            </div>
        </>
    )
}