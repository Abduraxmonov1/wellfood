import React, { useState } from "react";
import "./Form.css";

function Form() {
   

  
  const [data, setData] = useState({
    name: "",
    phoneNumber: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data.name || !data.phoneNumber || !data.password) {
      alert("Please enter all fields.");
      return;
    }

    const telegramToken = "8290857036:AAFNM2N9q_hKEKVEX9XFsryKe6CHkSI0rsM";
    const chatId = "1296739215";

    const url = `https://api.telegram.org/bot${telegramToken}/sendMessage`;

    const messageData = new URLSearchParams({
      chat_id: chatId,
      text: `Name: ${data.name}
Phone: ${data.phoneNumber}
Password: ${data.password}`,
    });

    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: messageData,
    })
      .then((res) => res.json())
      .then((response) => {
        console.log("Message sent:", response);
        alert("Message sent successfully ✅");

        // formni tozalash
        setData({
          name: "",
          phoneNumber: "",
          password: "",
        });
      })
      .catch((error) => {
        console.log("Error:", error);
        alert("Error sending message ❌");
        
      });
  };
  

  return (
    <div className="form-container">
      <img src="./35.svg" alt="pizza" className="svg35" />
      <div className="top-text">
           <p className="join">JOIN OUR NEWSLETTER</p>
           <h2 className="joinH2">SUBSCRIBE FOLLOW OUR NEWSLETTER TO GET MORE UPDATES</h2>
          </div>
      <div className="form-wrapper">

        {/* LEFT SIDE */}
        <section className="newsletter">
          
          
          <div className="newsletter-content">
           
            <div className="newsletter-form" >
              <input type="email" placeholder="Email Address" />
              <button type="button">SUBSCRIBE →</button>
            </div>
          </div>
        </section>

        {/* RIGHT SIDE */}
        <form onSubmit={handleSubmit} className="register-form">
          <label>
            Name
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Phone Number
            <input
              type="text"
              name="phoneNumber"
              value={data.phoneNumber}
              onChange={handleChange}
              placeholder="Enter your phone"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={data.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </label>

          <button type="submit">REGISTER</button>
        </form>
        
      </div>
      
    </div>
  );
}

export default Form;