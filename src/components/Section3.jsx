import React from 'react'
import './Section3.css'

export default function Section3() {
  return (
    <div className='sec3-container'>
        <div className="sec3-main">
            <div className="sec3-left" data-aos="fade-right">

            <img src="./18.svg" alt="" className='svg18'/>
            <h1 className='special'>Special deal offer for this week</h1>
            <div className="grilledD">
                <h3 className='grilled'>grilled beef meat only </h3>
                <h2 className='pricE'>$59</h2>
            </div>
             <p className='deliciousP'>Restaurant, where culinary excellence meets warm hospitality in every dish we serve nestled in the heart of city</p>

             <button className='order-btn'>order now</button>


             
        </div>
        <div className="sec3-right" data-aos="fade-left">
                <img src="./19.svg" alt="" className='svg19'/>
             </div>
        </div>


    </div>
  )
}
