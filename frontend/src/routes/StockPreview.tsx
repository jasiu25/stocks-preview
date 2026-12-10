import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { Item } from "../../types/Item";
import './StockPreviews.css'
import ItemStatus from "../components/ItemStatus";

export default function StockPreview() {
    const [items, setItems] = useState<Item[] | null>(null);
    const navigate = useNavigate()

    useEffect(() => {
        async function getItems() {
        try {
            const response = await fetch("http://localhost:3000/api/v1/items");
            const result = await response.json();

            setItems(result);
        } catch (error) {
            console.log(error);
        }
        }
        getItems()
    }, [])

    if (!items) return <p>Loading...</p>;

    function handleClick(id: number) {
        navigate(`/items/${id}`);
    }

    return (
        <main>
            <table>
                <thead>
                <tr>
                    <th>id</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Status</th>
                </tr>
                </thead>
                <tbody>
                {items.map((item, index) => {
                    return (
                        <tr key={index} onClick={() => handleClick(item.id)} >
                            <td>{item.id}</td>
                            <td>
                                {item.name}
                            </td>
                            <td>{item.category.name}</td>
                            <td>{item.quantity}</td>
                            <td>
                                <ItemStatus item={item} animate />
                            </td>
                        </tr>
                    )
                })}
                </tbody>
            </table>
        </main>
    )
}