import React from 'react'
import './Section1.css'

export default function Section1() {
  return (
    <div className='contanier'>
        <img src="./7.svg" alt="" className='svg7' />
        <section className='sec1'>
            

            <div className="left" data-aos="fade-right">
                <div className="burger">
                    <img src="./8.svg" alt="" className='svg8'/>
                    <h4 className='price'> Start price Only $25</h4>
                </div>
                <div className="text">
                    <h1 className='Delicious'>delicious food near your town</h1>
                    <p className='Welcome'>Welcome to our culinary sanctuary, where every dish tells a story ever bite is an adventure at our food website, we invite</p>

                    <button className='view'>View All Menu</button>
                </div>
            </div>
            <div className="right"  data-aos="fade-left">
                <img src="./10.svg" alt="" className='svg10'/>
                <img src="./9.svg" alt="" className='svg9'/>
                <img src="./7.svg" alt="" className='svg07'/>
                <img src="./11.svg" alt="" className='svg11'/>
            </div>
        </section>
    </div>
  )
}

