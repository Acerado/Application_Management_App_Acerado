import React, { useState } from 'react';
import { useProductContext } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

export default function AddProductPage(){
  const { addProduct } = useProductContext();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', imgURL:'', category:'', description:'', price:'', quantity:1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!form.title || !form.imgURL || !form.category || !form.description || !form.price){
      alert('Please fill all fields');
      return;
    }
    const newProduct = {
      ...form,
      id: String(Date.now()),
      price: Number(form.price),
      quantity: Number(form.quantity)
    };
    addProduct(newProduct);
    alert('Product added');
    navigate('/');
  };

  return (
    <form className="add-product-form" onSubmit={handleSubmit}>
      <h3>Add New Product</h3>
      <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
      <input placeholder="Image URL" value={form.imgURL} onChange={e=>setForm({...form, imgURL:e.target.value})} />
      <input placeholder="Category" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
      <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
      <input placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form, price:e.target.value})} />
      <input placeholder="Quantity" type="number" value={form.quantity} onChange={e=>setForm({...form, quantity:e.target.value})} />
      <button type="submit">Add Product</button>
    </form>
  );
}
