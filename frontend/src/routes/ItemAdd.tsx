import { useEffect, useState } from "react";
import type { Category } from "../../types/Category";
import Nav from "../components/Nav";
import { useNavigate } from "react-router";
import './ItemAdd.css';
import { apiUrl } from "../utilities/importEnv";

export default function ItemAdd() {
    const [categories, setCategories] = useState<Category[] | null>(null);
    const [itemName, setItemName] = useState<string>("");
    const [quantity, setQuantity] = useState<string>("");
    const [lowQuantityThreshold, setLowQuantityThreshold] = useState<string>("");
    const [categoryId, setCategoryId] = useState<string>("");
    const navigate = useNavigate();

    useEffect(() => {
        async function getCategories() {
            try {
                const response = await fetch(`${apiUrl}/categories`);
                if (response.ok) {
                    const result = await response.json();
                    setCategories(result);
                }
            } catch (error) {
                console.log(error)
            }
        }
        getCategories()
    }, [])

    if (categories === null) return <p>Loading...</p>

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        const response = await fetch(`${apiUrl}/items`, {
            headers: { "Content-Type": "application/json" },
            method: "POST",
            body: JSON.stringify({
                name: itemName,
                quantity: Number(quantity),
                lowThreshold: Number(lowQuantityThreshold),
                categoryId: Number(categoryId)
            })
        });
        if (response.ok) navigate("/");
    }

    return (
        <>
            <Nav />
            <form id="add-item-form" onSubmit={handleSubmit}>
                <h3>Add item</h3>
                <small>Add your item details</small>
                <label htmlFor="item-name">Name</label>
                <input type="text" placeholder="Item name" onChange={e => setItemName(e.target.value)} value={itemName} required/>
                <label htmlFor="item-quantity">Quantity</label>
                <input type="number" min="0" placeholder="Quantity" onChange={e => setQuantity(e.target.value)} value={quantity} required/>
                <label htmlFor="item-low-quantity-threshold">Low quantity threshold</label>
                <input type="number" min="0" placeholder="Low quantity threshold" onChange={e => setLowQuantityThreshold(e.target.value)} value={lowQuantityThreshold} required/>
                <label htmlFor="item-category">Category</label>
                <select name="category" id="category" onChange={e => setCategoryId(e.target.value)} value={categoryId} required>
                    <option value="" disabled>Select category</option>
                    {categories.map((category, index) => {
                        return (
                            <option key={index} value={category.id}>{category.name}</option>
                        )
                    })}
                </select>
                <button type="submit">Submit</button>
            </form>
        </>
    );
}