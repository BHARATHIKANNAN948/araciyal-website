import React, { useState, useEffect } from "react";
import { FaSync } from "react-icons/fa";
import './index.css';

const Captcha = () => {
  const [captcha, setCaptcha] = useState("");
  const [userInput, setUserInput] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    setUserInput("");
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let newCaptcha = "";
    for (let i = 0; i < 5; i++) {
      newCaptcha += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setCaptcha(newCaptcha);
  };

  const verifyCaptcha = () => {
    if (userInput === captcha) {
      setMessage("Matched");
    } else {
      setMessage("Not Matched");
    }
    generateCaptcha();
  };

  return (
    <div className="container">
      <div className="d-flex">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Enter CAPTCHA"
  
        />
        <div>
       <del> {captcha}</del>
      </div>
        <button onClick={generateCaptcha}>
          <FaSync />
        </button>
      </div> 
      <button onClick={verifyCaptcha} >
        Submit
      </button>
      <p className="font-semibold text-lg">{message}</p>
    </div>
  );
};

export default Captcha;
