import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Item } from "../../types/Item";
import type { Category } from "../../types/Category";
import Nav from "../components/Nav";

export default function ItemEdit() {
    const { id } = useParams();
    const [item, setItem] = useState<Item | null>(null);
    const [itemName, setItemName] = useState<string | null>(null);
    const [categoryId, setCategoryId] = useState<string | null>(null);
    const [itemQuantity, setItemQuantity] = useState<string | null>(null);
    const [categories, setCategories] = useState<Category[] | null>(null);
    const navigate = useNavigate();
    
    useEffect(() => {
        async function getItem() {
            try {
                const response = await fetch(`http://localhost:3000/api/v1/items/${id}`);
                
                if (response.ok) {
                    const result = await response.json();
                    setItem(result);
                    setItemName(result.name);
                    setCategoryId(result.category.id);
                    setItemQuantity(result.quantity);
                }
            } catch (error) {
                console.log(error);
            }
        }
        getItem()
    }, [id])

    useEffect(() => {
        async function getCategories() {
            try {
                const response = await fetch('http://localhost:3000/api/v1/categories');
                
                if (response.ok) {
                    const result = await response.json();
                    setCategories(result);
                }
            } catch (error) {
                console.log(error);
            }
        }
        getCategories()
    }, [])

    if (item === null || itemName === null || categoryId === null || itemQuantity === null || categories === null) return <p>Loading...</p>

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:3000/api/v1/items", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id,
                    name: itemName,
                    quantity: Number(itemQuantity),
                    categoryId: Number(categoryId),
                }),
            })

            if (response.ok) navigate(`/items/${id}`);
        } catch (error) {
            console.log(error);
        }
    }

    return(
        <>
            <Nav />
            <form onSubmit={handleSubmit}>
                <input type="text" value={itemName} onChange={(e) => setItemName(e.target.value)} />
                <input type="number" value={itemQuantity} onChange={(e) => setItemQuantity(e.target.value)} />
                <select name="category-name" id="category-name" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                    {categories.map((category, index) => {
                        return (
                            <option key={index} value={category.id}>{category.name}</option>
                        )
                    })}
                </select>
                <button type="submit">Update</button>
            </form>
        </>
    );
}