import React from 'react';
import SingleCard from './SingleCard';
const { default: data } = await import('./../data.json', {
  assert: { type: 'json' },
});
console.log(data);
export default function Cards() {
  return (
    <section className='allCARD'>
      {data.map((item, ind) => (
        <SingleCard
          key={ind}
          image={item.image}
          name={item.name}
          category={item.category}
          price={item.price}
        />
      ))}
    </section>
  );
}
