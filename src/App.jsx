import Cards from './components/Cards';
import Cart from './components/Cart';
import Modal from './components/Modal';
import { CartContext } from './context/CartContext';
import { useState } from 'react';
export default function App() {
  const [cartObj, setCartObj] = useState({});
  const [cartClearN, setCartClearN] = useState(null);
  const [clearNumber, setClearNumber] = useState(0);

  function handleSelect(data) {
    console.log(data);
    const { name, count, price } = data;
    setCartObj(prev => ({ ...prev, [name]: { count, price } }));
    // console.log(cartObj);
  }
  function handleDelete(data) {
    setCartObj(prev => {
      const newInfo = { ...prev };
      delete newInfo[data];
      return newInfo;
    });

    setCartClearN(data);
  }
  return (
    <CartContext.Provider
      value={{
        handleSelect,
        cartObj,
        handleDelete,
        cartClearN,
        clearNumber,
        setCartObj,
        setClearNumber,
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
