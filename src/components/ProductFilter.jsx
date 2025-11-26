import React, { useState } from 'react';
import { useProductContext } from '../context/ProductContext';
import ProductCard from './ProductCard';

export default function ProductFilter() {
  const { products } = useProductContext();
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '1rem' }}>

      {/* ===== PRODUCT SELECTION BANNER ===== */}
      <div
        style={{
          background: 'linear-gradient(to right, #dcfce7, #bbf7d0)',  // soft green gradient
          border: '2px solid #16a34a',
          padding: '14px 20px',
          borderRadius: '12px',
          textAlign: 'center',
          marginBottom: '1.5rem',
          boxShadow: '0 4px 10px rgba(22, 101, 52, 0.15)'
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: '1.9rem',
            fontWeight: 900,
            color: '#166534'
          }}
        >
          PRODUCT SELECTION
        </h2>
      </div>

      {/* ===== FILTER SECTION ===== */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12
        }}
      >
        <div>
          <label style={{ fontWeight: 700, marginRight: 8 }}>Filter:</label>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map((c, i) => (
              <option key={i} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div style={{ fontWeight: 700 }}>
          Showing: {category}
        </div>
      </div>

      {/* ===== PRODUCT LIST ===== */}
      <div className="product-container" style={{ marginTop: 12 }}>
        {products
          .filter(p => (category === 'All' ? true : p.category === category))
          .map(p => (
            <ProductCard key={p.id} {...p} />
          ))}
      </div>
    </div>
  );
}
