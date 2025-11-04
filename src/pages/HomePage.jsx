import React from 'react';
import ProductFilter from '../components/ProductFilter';
import { useProductContext } from '../context/ProductContext';
import AddProductForm from './AddProductPage';

export default function HomePage(){
  const { products } = useProductContext();

  return (
    <div>
      <ProductFilter />
    </div>
  );
}
