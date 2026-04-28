import { CartContext } from '../context/CartContext';
import { useContext } from 'react';
export default function CartItem({ name, value }) {
  const singleNet = value.price * value.count;
  const { handleDelete, setClearNumber } = useContext(CartContext);
  return (
    <section className="cartCalc">
      <div className="cartItem">
        <p>{name}</p>
        <div className="priceCalc">
          <h4 className="cartCalc_count">{value.count}x</h4>
          <p>@{value.price}</p>
          <p>${singleNet.toFixed(2, 0)}</p>
        </div>
        <hr />
      </div>
      <button
        className="cartItem_DLT"
        onClick={() => {
          (handleDelete(name), setClearNumber(prev => prev + 1));
        }}
      >
        <img src="/public/assets/images/icon-remove-item.svg" alt="" />
      </button>
    </section>
  );
}
