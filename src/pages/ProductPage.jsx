import React from 'react';
import { useParams } from 'react-router-dom';
import { useProductContext } from '../context/ProductContext';

export default function ProductPage(){
  const { id } = useParams();
  const { products } = useProductContext();
  const p = products.find(x=>x.id===id);
  if(!p) return <div style={{padding:20}}>Product not found.</div>;

  return (
    <div style={{maxWidth:800, margin:'12px auto', padding:12, background:'white', borderRadius:8}}>
      <img src={p.imgURL} alt={p.title} style={{width:300, float:'left', marginRight:12, borderRadius:8}} />
      <h2>{p.title}</h2>
      <p><strong>Category:</strong> {p.category}</p>
      <p><strong>Description:</strong> {p.description}</p>
      <p className="price">₱ {p.price.toFixed(2)}</p>
      <p><strong>Quantity:</strong> {p.quantity}</p>
      <div style={{clear:'both'}} />
    </div>
  );
}
