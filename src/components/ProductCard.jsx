import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductContext } from '../context/ProductContext';

export default function ProductCard(props){
  const navigate = useNavigate();
  const { updateQuantity } = useProductContext();
  const [added, setAdded] = useState(false);

  const increment = () => updateQuantity(props.id, props.quantity + 1);
  const decrement = () => updateQuantity(props.id, Math.max(0, props.quantity - 1));

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if(props.quantity > 0){
      setAdded(true);
      setTimeout(()=>setAdded(false), 1200);
    }
  };

  return (
    <div className="product-card" onClick={()=>navigate(`/product/${props.id}`)}>
      <h4 style={{color:'white'}}>{props.title}</h4>
      <img src={props.imgURL} alt={props.title} />
      <p className="price">₱ {props.price.toFixed(2)}</p>

      {props.quantity < 5 && <p className="low-stock">Low Stock!</p>}

      <div className="quantity-control" onClick={e=>e.stopPropagation()}>
        <button onClick={decrement} disabled={props.quantity===0}>−</button>
        <span style={{fontWeight:700}}>{props.quantity}</span>
        <button onClick={increment}>+</button>
      </div>

      <button className="add-to-cart" onClick={handleAddToCart} disabled={props.quantity===0}>
        {added ? '✓ Added' : 'Add to Cart'}
      </button>
    </div>
  );
}
