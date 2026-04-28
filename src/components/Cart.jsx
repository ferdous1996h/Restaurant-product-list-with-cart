import { useState, useContext, Fragment } from 'react';
import { CartContext } from '../context/CartContext';
import CartItem from './CartItem';
import Modal from './Modal';
const Cart = function () {
  const { cartObj } = useContext(CartContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  console.log(Object.keys(cartObj).length);
  const netBill = Object.entries(cartObj).map(
    ([key, value]) => value.price * value.count
  );
  return (
    <>
      <section className="cart_Sec">
        <h2 className="cartT">Your Cart({Object.keys(cartObj).length})</h2>
        {Object.keys(cartObj).length > 0 ? (
          <>
            <div className="singleCart">
              {Object.entries(cartObj).map(([name, value]) => {
                if (value.count) {
                  return (
                    <Fragment key={name}>
                      <CartItem name={name} value={value} />
                    </Fragment>
                  );
                }
              })}
            </div>
            <div className="netBill">
              <h5>Order Total</h5>
              <h1>${netBill.reduce((a, c) => a + c, 0).toFixed(2, 0)}</h1>
            </div>
            <div className="envMSG">
              <img src="/public/assets/images/icon-carbon-neutral.svg" alt="" />
              <p>This is a carbon-neutral delivery</p>
            </div>
            <button className="confirmBTN" onClick={() => setIsModalOpen(true)}>
              Confirm Order
            </button>
          </>
        ) : (
          <>
            <div className="cartImage">
              <img
                src="/public/assets/images/illustration-empty-cart.svg"
                alt=""
              />
            </div>
            <p className="noItemCaption">Your added item will appear here</p>
          </>
        )}
      </section>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        netBill={netBill}
      />
    </>
  );
};
export default Cart;
