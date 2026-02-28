import React from 'react'
import './Section4.css'

export default function Section4() {

    const menuData = [
  { id: 1, name: "Red King Crab", price: 25 },
  { id: 2, name: "Alaskan King Crab", price: 10 },
  { id: 3, name: "Pizza", price: 22 },
  { id: 4, name: "Hamburger", price: 43 },
  { id: 5, name: "Chicken Soup", price: 77 },

  { id: 6, name: "Beef Steak", price: 35 },
  { id: 7, name: "Grilled Salmon", price: 40 },
  { id: 8, name: "Pasta", price: 18 },
  { id: 9, name: "Hot Dog", price: 12 },
  { id: 10, name: "Fried Chicken", price: 28 },

  { id: 11, name: "Tacos", price: 19 },
  { id: 12, name: "Sushi", price: 30 },
  { id: 13, name: "BBQ Ribs", price: 45 },
  { id: 14, name: "French Fries", price: 9 },
  { id: 15, name: "Ice Cream", price: 15 },
];



  return (
     
    
    <div className='sec4-container'>
      <div class="italian">
  <div class="Pizza">
    <span>Italian pizza • Italian pizza • Italian pizza • </span>
    <span>Italian pizza • Italian pizza • Italian pizza• </span>

  </div>
</div>

<div class="italian">
  <div class="DeliciousF">
    <span>delicious foods • delicious foods • delicious foods • </span>
    <span>delicious foods •delicious foods • delicious foods• </span>

  </div>
</div>
      



      <h3 className='populaR'>Popular Menu</h3>
      <h1 className='provide'>
        We provide exclusive food based in the USA Explore our popular food
      </h1>

      <div className="sec4-box" data-aos="fade-up">

  <div className="cards">
    {menuData.map(item => (
      <div className="card" key={item.id}>
        <div className="Redprice">
          <h4 className='Red'>{item.name}</h4>
          <h3 className='sec4-price'>${item.price}</h3>
        </div>
        <p className='Native'>
          Native to the icy waters of the Pacific
        </p>
      </div>
    ))}
  </div>

  <img src="./23.svg" alt="" className='svg23' data-aos="fade-up"/>

</div>


    </div>
  )
}
