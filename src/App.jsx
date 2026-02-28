
import React from 'react'
import './App.css'
import Section1 from './components/Section1'
import Section2 from './components/Section2'
import Section3 from './components/Section3'
import Section4 from './components/Section4'
import Section5 from './components/Section5'
import Section6 from './components/Section6'
import Form from './components/Form'
import Section7 from './components/Section7'



function App() {
   

  return (
    <div className='app-container'>
       <header>
          <img src="./1.svg" alt="" className='svg1'/>

          <nav className='headerN'>
             <a href="" className='headerA'>Home</a>
             <a href="" className='headerA'>Menu</a>
             <a href="" className='headerA'>Pages</a>
             <a href="" className='headerA'>Blog</a>
             <a href="" className='headerA'>Shop</a>
             <a href="" className='headerA'>Contact</a>
          </nav>

          <div className="call">
              <img src="./2.svg" alt="" className='svg2'/>
              <h3 className='nomer'>Call : +880 123 456 88</h3>
          </div>
              <div className="Search">
                  <img src="./3.svg" alt="" className='svg3'/>
                  <img src="./4.svg" alt="" className='svg4'/>
                  <img src="./5.svg" alt="" className='svg5'/>
                  <button className='Book'>Book now</button>
                   {/* <img src="./6.svg" alt="" className='svg6'/> */}
              </div>
              
       </header>


       <main>
            <Section1/>
            
            <Section2/>

            <Section3/>

            <Section4/>

            <Section5/>

            <Section6/>

            <Section7/>




       </main>




<Form/>
       
       <link href='https://fonts.googleapis.com/css?family=Bebas Neue' rel='stylesheet'></link>
    
    </div>
    
  )
}

export default App

