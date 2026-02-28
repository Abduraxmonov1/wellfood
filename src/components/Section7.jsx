import React from 'react'
import './Section7.css'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";


export default function Section7() {
    useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
  });
}, []);
  return (
    <div className='sec7-container'>
        <h3 className='pDish'>popular dishes</h3>
        <h1 className='explorePM'>explore popular menus</h1>

        <div className="sec7-cards">
            <div className="sec7-card" data-aos="fade-up" data-aos-delay="100">
                <img src="./30.svg" alt="" className='svg30'/>
                <div className="stars">
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <p className='starsT'>(5k)</p>
                </div>
                 <h2 className='FRESH'>fresh chicken burger</h2>
                <div className="sec7-price">
                   <h3 className='elli'>50$</h3>
                   <h3 className='ybesh'>25$</h3>
                </div>
            </div>

            <div className="sec7-card" data-aos="fade-up" data-aos-delay="200">
                <img src="./32.svg" alt="" className='svg30'/>
                <div className="stars">
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <p className='starsT'>(5k)</p>
                </div>
                 <h2 className='FRESH'>pizza with mushrooms</h2>
                <div className="sec7-price">
                   <h3 className='elli'>60$</h3>
                   <h3 className='ybesh'>35$</h3>
                </div>
            </div>

            <div className="sec7-card" data-aos="fade-up" data-aos-delay="300">
                <img src="./33.svg" alt="" className='svg30'/>
                <div className="stars">
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <p className='starsT'>(5k)</p>
                </div>
                 <h2 className='FRESH'>double burger & fries</h2>
                <div className="sec7-price">
                   <h3 className='elli'>100$</h3>
                   <h3 className='ybesh'>75$</h3>
                </div>
            </div>

           <div className="sec7-card" data-aos="fade-up" data-aos-delay="400">
                <img src="./34.svg" alt="" className='svg30'/>
                <div className="stars">
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <img src="./31.svg" alt="" className='svg31'/>
                    <p className='starsT'>(5k)</p>
                </div>
                 <h2 className='FRESH'>fried chicken french</h2>
                <div className="sec7-price">
                   <h3 className='elli'>65$</h3>
                   <h3 className='ybesh'>40$</h3>
                </div>
            </div>
        </div>
         <h3 className='pDish'>latest news & blog</h3>
        <h1 className='explorePM'>get every single updates lates</h1>
        <img src="./36.svg" alt="" className='svg36'/>
    </div>
  )
}
