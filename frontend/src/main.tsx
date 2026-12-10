import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Routes, Route, BrowserRouter } from "react-router";
import './index.css'
import App from './App.tsx'
import ItemDetails from './routes/ItemDetails.tsx';
import ItemEdit from './routes/ItemEdit.tsx';
import ItemAdd from './routes/ItemAdd.tsx';
import ItemDelete from './routes/ItemDelete.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/items/:id" element={<ItemDetails />} />
        <Route path="/items/edit/:id" element={<ItemEdit />} />
        <Route path="/items/add/" element={<ItemAdd />} />
        <Route path="/items/delete/:id" element={<ItemDelete />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
