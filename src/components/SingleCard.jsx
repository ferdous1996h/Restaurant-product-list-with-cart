import { useState, useContext, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
export default function SingleCard({ name, image, category, price }) {
  const [onCart, setOnCart] = useState(false);
  const [cartNum, setCartNum] = useState(0);
  const {
    handleSelect,
    cartClearN,
    clearNumber,
    handleDelete,
    setClearNumber,
    cartObj,
  } = useContext(CartContext);
  useEffect(() => {
    if (name === cartClearN) {
      setCartNum(0);
      setOnCart(false);
    }
  }, [clearNumber]);

  return (
    <div className="single_Card">
      <div className="pic">
        <img src={image.desktop} alt="" />
        <button
          className="single_Card--addCart"
          onClick={() => {
            setOnCart(true);
            setCartNum(prev => prev + 1);
          }}
        >
          <img src="/public/assets/images/icon-add-to-cart.svg" alt="" />
          <p>Add to Cart</p>
        </button>
        {onCart ? (
          <button className="stCartAdd">
            <div
              className="decrement"
              onClick={() => {
                setCartNum(prev => {
                  if (prev === 1) {
                    handleDelete(name);
                    setClearNumber(prev => prev + 1);
                    setOnCart(false);
                    return 0;
                  }
                  return prev - 1;
                });
                handleSelect({ name, count: cartNum - 1, price });
              }}
            >
              <img
                src="../../public/assets/images/icon-decrement-quantity.svg"
                alt=""
              />
            </div>
            {cartNum}
            <div
              className="increment"
              onClick={() => {
                setCartNum(prev => prev + 1);
                handleSelect({ name, count: cartNum + 1, price });
              }}
            >
              <img
                src="/public/assets/images/icon-increment-quantity.svg"
                alt=""
              />
            </div>
          </button>
        ) : (
          <button
            className="single_Card--addCart"
            onClick={() => {
              setOnCart(true);
              setCartNum(prev => prev + 1);
              handleSelect({ name, count: cartNum + 1, price });
            }}
          >
            <img src="/public/assets/images/icon-add-to-cart.svg" alt="" />
            <p>Add to Cart</p>
          </button>
        )}
      </div>
      <div className="description">
        <span className="item_category">{category}</span>
        <h4>{name}</h4>
        <p className="item_price">{price.toFixed(2)}</p>
      </div>
    </div>
  );
}
