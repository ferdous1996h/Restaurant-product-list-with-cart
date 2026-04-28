import React from 'react';
const { default: data } = await import('./../data.json', {
  assert: { type: 'json' },
});
export default function ModalCartItem({ value, name }) {
  const singleNet = value.price * value.count;
  return (
    <section className="cartCalc__Modal">
      <div className="modalItem__img">
        <img src={data.find(ele => ele.name === name).image.thumbnail} alt="" />
      </div>
      <div className="cartItem">
        <h5>{name}</h5>
        <div className="priceCalc_modal">
          <div className="priceCalc_left">
            <h4 className="cartCalc_count">{value.count}x</h4>
            <p>@{value.price}</p>
          </div>
          <h4>${singleNet.toFixed(2,0)}</h4>
        </div>
        <hr />
      </div>

    </section>
  );
}
