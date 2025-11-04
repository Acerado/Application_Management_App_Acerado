import React from 'react';
import { useProductContext } from '../context/ProductContext';

export default function CartPage(){
  const { products, totalValue } = useProductContext();

  return (
    <div style={{padding:12}}>
      <h2 style={{textAlign:'center'}}>Cart Summary</h2>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price (₱)</th>
            <th>Qty</th>
            <th>Subtotal (₱)</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p=>(
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.price.toFixed(2)}</td>
              <td>{p.quantity}</td>
              <td>{(p.price * p.quantity).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3" style={{textAlign:'right', paddingRight:20}}><strong>Total:</strong></td>
            <td><strong>₱ {totalValue.toFixed(2)}</strong></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
