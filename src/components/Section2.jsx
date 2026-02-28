import React from 'react'
import './Section2.css'

export default function Section2() {
  return (
    <div>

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

        <section className='sec2'>
            <div className="main">
            <div className="wrapper">
                 <div className="sec2-left" >
                <img src="./13.svg" alt="" className='svg13'/>
                <img src="./12.svg" alt="" className='svg12' data-aos="flip-left"/>
             </div>
            

            <div className="sec2-right" data-aos="flip-right">
                <h3 className='Learn'>learn About wellfood</h3>
                <h1 className='Amazing'>the amazing & Quality food for your good health</h1>
                <p className='welcome'>Welcome too restaurant, where culinary excellence meets warm hospitality in every dish we serve. Nestled in the heart of City Name our eatery invites you on a journey</p>

                <button className='learn'>learn more us</button>
                <a href="" className='Explore'>Explore popular menu</a>

                <div className="app-chef">

                    <div className="apple">
                        <img src="./14.svg" alt="" className='svg14'/>
                        <h3 className='app-name'>Best Quality Food</h3>
                        <p className='app-p'>Our talented chefs craft each dish precision sourcing</p>
                    </div> 

                    <div className="chef">
                        <img src="./15.svg" alt="" className='svg15'/>
                        <h3 className='chef-name'>Experience our Chefs</h3>
                        <p className='chef-p'>Our talented chefs craft each dish precision sourcing</p>
                    </div>
                </div>
            </div>
            </div>
                <div className="sec2-img"  data-aos="fade-up">
                    <img src="./16.svg" alt="" className='svg16'/>
                </div>
            </div>
        </section>
    </div>
  )
}
