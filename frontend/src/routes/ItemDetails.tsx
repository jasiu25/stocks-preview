import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import type { Item } from "../../types/Item"
import './ItemDetails.css'
import Nav from "../components/Nav";
import ItemStatus from "../components/ItemStatus";
import { apiUrl } from "../utilities/importEnv";

export default function ItemDetails() {
    const { id } = useParams();
    const [item, setItem] = useState<Item | null>(null);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function getItem() {
            try {
                const response = await fetch(`${apiUrl}/items/${id}`);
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
    }, [id])

    if (item === null) return error ? <p>{error}</p> : <p>Loading...</p>

    return (
        <>
            <Nav />
            {error ?? null}
            <div id="item-details-wrapper">
                <div id="item-details-header">
                    <h3>{item.name}</h3>
                    <small>Item #{item.id}</small>
                </div>
                <div id="item-details-data">
                    <div id="quantity">
                        <p>Quantity</p>
                        <div id="quantity-value">
                            <h4>{item.quantity}</h4>
                            <ItemStatus item={item} />
                        </div>
                        <small>Units in stock</small>
                    </div>
                    <div id="category">
                        <p>Category</p>
                        <h4>{item.category.name}</h4>
                        <small>Product category</small>
                    </div>
                </div>
                <div id="buttons-wrapper">
                    <button onClick={() => navigate(`/items/edit/${id}`)}><span className="material-symbols-outlined">edit</span></button>
                    <button onClick={() => navigate(`/items/delete/${id}`)}><span className="material-symbols-outlined">delete</span></button>
                </div>
            </div>
        </>
    )
}