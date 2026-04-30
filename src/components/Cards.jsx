import React from 'react';
import SingleCard from './SingleCard';
import data from '../data.json'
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
