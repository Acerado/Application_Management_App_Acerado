import React, { useState } from 'react';
import { useProductContext } from '../context/ProductContext';
import ProductCard from './ProductCard';

export default function ProductFilter(){
  const { products } = useProductContext();
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(products.map(p=>p.category)))];

  return (
    <div style={{maxWidth: 1000, margin: '0 auto', padding: '1rem'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12}}>
        <div>
          <label style={{fontWeight:700, marginRight:8}}>Filter:</label>
          <select value={category} onChange={e=>setCategory(e.target.value)}>
            {categories.map((c,i)=> <option key={i} value={c}>{c}</option>)}
          </select>
        </div>
        <div style={{fontWeight:700}}>Showing: {category}</div>
      </div>

      <div className="product-container" style={{marginTop:12}}>
        {products.filter(p => category==='All' ? true : p.category===category).map(p=>(
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}
