import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import AddProductPage from './pages/AddProductPage';
import CartPage from './pages/CartPage';
import BusinessHeader from './components/BusinessHeader';

function App(){
  return (
    <ProductProvider>
      <BusinessHeader />
      <div style={{padding: '1rem'}}>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/product/:id' element={<ProductPage />} />
          <Route path='/add' element={<AddProductPage />} />
          <Route path='/cart' element={<CartPage />} />
        </Routes>
      </div>
    </ProductProvider>
  );
}

export default App;
