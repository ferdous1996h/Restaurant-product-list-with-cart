import Cards from './components/Cards';
import Cart from './components/Cart';
import { CartContext } from './context/CartContext';
import { useState } from 'react';
export default function App() {
  const [cartObj, setCartObj] = useState({});
  const [isModalOpen, setIsModalOpen]=useState(false);
  function handleSelect(data) {
    const { name, count, price } = data;
    if (count === 0) {
      setCartObj(prev => {
        const newInfo = { ...prev };
        delete newInfo[name];
        return newInfo;
      });
    } else {
      setCartObj(prev => ({ ...prev, [name]: { count, price } }));
    }
  }
  function handleDelete(data) {
    setCartObj(prev => {
      const newInfo = { ...prev };
      delete newInfo[data];
      return newInfo;
    });
  }
  return (
    <CartContext.Provider
      value={{
        handleSelect,
        cartObj,
        handleDelete,
        setCartObj,
        isModalOpen,
        setIsModalOpen,
      }}
    >
      <h1 className="title">Desserts</h1>
      <main className="app_main">
        <Cards />
        <Cart />
      </main>
    </CartContext.Provider>
  );
}
