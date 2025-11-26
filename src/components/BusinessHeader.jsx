import React from 'react';
import { Link } from 'react-router-dom';

export default function BusinessHeader(){
  return (
    <header className="business-header">
      <h1>ACERADO AUTO PARTS</h1>
      <nav>
        <Link className="nav-link" to="/">HOME</Link>
        <Link className="nav-link" to="/add">ADD PRODUCT</Link>
        <Link className="nav-link" to="/cart">CART SUMMARY</Link>
      </nav>
    </header>
  );
}
