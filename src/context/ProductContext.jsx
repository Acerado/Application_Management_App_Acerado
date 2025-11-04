import React, { createContext, useContext, useState } from 'react';

const ProductContext = createContext(null);

export const useProductContext = () => useContext(ProductContext);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([
    {
      id: '1',
      title: 'Fruit Salad',
      imgURL: 'https://tse3.mm.bing.net/th/id/OIP.N-Z7Xp-t59XapmYe4-abFQHaHa?pid=Api&P=0&h=220',
      description: 'Fresh seasonal fruits mixed with a light syrup.',
      category: 'Dessert',
      rating: 5.5,
      price: 300,
      quantity: 1
    },
    {
      id: '2',
      title: 'Buko Pandan',
      imgURL: 'https://tse4.mm.bing.net/th/id/OIP.EcZOgawWPp_V4apQ3MlqsQHaHa?pid=Api&P=0&h=220',
      description: 'Creamy buko pandan with nata de coco.',
      category: 'Dessert',
      price: 400,
      quantity: 2
    },
    {
      id: '3',
      title: 'Cafe Latte',
      imgURL: 'https://tse2.mm.bing.net/th/id/OIP.f5U57T3PKZUYKQk1zYamggHaHa?pid=Api&P=0&h=220',
      description: 'Smooth espresso with steamed milk.',
      category: 'Beverage',
      price: 500,
      quantity: 1
    }
  ]);

  const addProduct = (product) => {
    setProducts(prev => [...prev, product]);
  };

  const updateQuantity = (id, qty) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, quantity: qty } : p));
  };

  const totalValue = products.reduce((acc, p) => acc + p.price * p.quantity, 0);

  return (
    <ProductContext.Provider value={{ products, addProduct, updateQuantity, totalValue }}>
      {children}
    </ProductContext.Provider>
  );
}
