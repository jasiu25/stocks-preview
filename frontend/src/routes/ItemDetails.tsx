import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import type { Item } from "../../types/Item"
import './ItemDetails.css'
import Nav from "../components/Nav";

export default function ItemDetails() {
    const { id } = useParams();
    const [item, setItem] = useState<Item | null>(null);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function getItem() {
            try {
                const response = await fetch(`http://localhost:3000/api/v1/items/${id}`);
                const result = await response.json();
                if (result.error === "Item not found") {
                    setError(result.error);
                }
                if (response.ok) setItem(result);
            } catch (error) {
                console.log(error)
            }
        }
        getItem()
    }, [])

    if (item === null) return error ? <p>{error}</p> : <p>Loading...</p>


    function handleEdit() {
        navigate(`/items/edit/${id}`);
    }

    async function handleDelete() {
        try {
            const response = await fetch(`http://localhost:3000/api/v1/items/${id}`, {
                method: "DELETE"
            });
            if (response.ok) {
                navigate("/");
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <Nav />
            {error ?? null}
            <div>
                <button onClick={handleEdit}>Edit</button>
                <button onClick={handleDelete}>Delete</button>
                <h2>{item.name}</h2>
                <p>{item.category.name}</p>
                <p>{item.quantity} in stock</p>
            </div>
        </>
    )
}