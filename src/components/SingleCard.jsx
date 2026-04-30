import { useState, useContext, useEffect, useRef } from 'react';
import { CartContext } from '../context/CartContext';
export default function SingleCard({ name, image, category, price }) {
  const [onCart, setOnCart] = useState(false);
  const [cartNum, setCartNum] = useState(0);
  const initialStart = useRef(true);
  const { handleSelect, cartObj } = useContext(CartContext);
  useEffect(() => {
    // use **_useRef_** to render the useeffect after first render
    if (initialStart.current) {
      initialStart.current = false;
      return;
    }
    //
    if (cartObj[name] === undefined) {
      setOnCart(false);
      setCartNum(0);
    }
  }, [cartObj, name]);
  useEffect(() => {
    handleSelect({ name, count: cartNum, price });
  }, [cartNum]);
  return (
    <div className="single_Card">
      <div className="pic">
        <img src={image.desktop} alt="" />
        {onCart ? (
          <button className="stCartAdd">
            <div
              className="decrement"
              onClick={() => {
                setCartNum(prev => Math.max(prev - 1, 0));
              }}
            >
              <img
                src="/assets/images/icon-decrement-quantity.svg"
                alt=""
              />
            </div>
            {cartNum}
            <div
              className="increment"
              onClick={() => {
                setCartNum(prev => prev + 1);
              }}
            >
              <img
                src="/assets/images/icon-increment-quantity.svg"
                alt=""
              />
            </div>
          </button>
        ) : (
          <button
            className="single_Card--addCart"
            onClick={() => {
              setOnCart(true);
              setCartNum(1);
            }}
          >
            <img src="/assets/images/icon-add-to-cart.svg" alt="" />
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
