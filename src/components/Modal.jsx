import { createPortal } from 'react-dom';
import { useContext, Fragment } from 'react';

import Cart from './Cart';
import ModalCartItem from './ModalCartItem';
import { CartContext } from '../context/CartContext';
export default function Modal({ isModalOpen, setIsModalOpen, netBill }) {
  const { cartObj, setClearNumber, setCartObj } = useContext(CartContext);
  if (!isModalOpen) return null;
  return createPortal(
    <div className="UPPERwrapper">
      <div className="mainModal">
        <div className="modalCloseSec">
          <img src="/public/assets/images/icon-order-confirmed.svg" alt="" />
          <button className="closeBTN" onClick={() => setIsModalOpen(false)}>
            ❌
          </button>
        </div>
        <div className="modalHead">
          <h1>Order Confirmed</h1>
          <p>We hope you enjoyed your food</p>
        </div>
        <div className="Modal_cartItem">
          {Object.entries(cartObj).map(([name, value]) => (
            <Fragment key={name}>
              <ModalCartItem value={value} name={name}></ModalCartItem>
            </Fragment>
          ))}
        </div>
        <div className="netBill">
          <h5>Order Total</h5>
          <h1>${netBill.reduce((a, c) => a + c, 0).toFixed(2, 0)}</h1>
        </div>
        <button className='modalNewOrderReset' onClick={()=>{
          setCartObj({});
          setIsModalOpen(false);
        }}>Start New Order</button>
      </div>
    </div>,
    document.body
  );
}
