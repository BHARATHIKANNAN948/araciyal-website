import React, { useState, useEffect } from "react";
import { FaSync } from "react-icons/fa";
import "./index.css";
import { toast } from "react-toastify";
import { ContactUs } from "../service/apiserver";

function ContactUs_form() {
  const [fullname, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [msg, setMsg] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submit, setSubmit] = useState(false);

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    setUserInput("");
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let newCaptcha = "";
    for (let i = 0; i < 5; i++) {
      newCaptcha += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }
    setCaptcha(newCaptcha);
  };

  const ValidateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    let newErrors = {};
    if (!fullname) newErrors.fullname = "*Name is required";
    if (!email) {
      newErrors.email = "*Email is required";
    } else if (!ValidateEmail(email)) {
      newErrors.email = "*Invalid email address";
    }
    if (!phoneno) newErrors.phoneno = "*Phone number is required";
    // if (!msg) newErrors.msg = "*Message is required";
    if (!userInput) {
      newErrors.captcha = "*Please enter the CAPTCHA";
    } else if (userInput !== captcha) {
      newErrors.captcha = "*CAPTCHA does not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const Contactsend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSubmit(true);

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      const responseData = await ContactUs(fullname, email, phoneno, msg);
      if (responseData.apiStatus.code === "200") {
        setName("");
        setEmail("");
        setPhoneno("");
        setMsg("");
        setUserInput("");
        generateCaptcha();
        toast.success(responseData.apiStatus.message);
        setErrors({});
        setSubmit(false);
      } else {
        // toast.error(responseData.apiStatus.message);
      }
    } catch (error) {
      // setErrorMessage("Failed to connect to the server. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="mt-2 about-us-header">
        <h4 className="trending-news-header">Get In Touch</h4>
        <p className="trending-news-header-underline"></p>
      </div>
      <p className="text-start">
        Visit our agency or simply send us an email anytime you want. If you
        have any questions, please feel free.
      </p>

      <form className="apply-form" onSubmit={Contactsend}>
        <div className="form-row d-flex gap-2">
          <div className="w-100">
            <input
              type="text"
              className="form-control contactus-input"
              placeholder="Name"
              value={fullname}
              onChange={(e) => setName(e.target.value)}
            />
            {submit && fullname.length == 0 ? (
              <div className="text-start text-danger error-message-required">
                <span>*Name is required</span>
              </div>
            ) : (
              <></>
            )}
          </div>
          <div className="w-100">
            <input
              type="email"
              className="form-control contactus-input"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {submit && email.length === 0 ? (
              <div className="text-start text-danger error-message-required">
                *Email is required
              </div>
            ) : (
              <>
                {email.length > 0 &&
                  !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/i) && (
                    <div className="text-start text-danger error-message-required">
                      *Invalid email format
                    </div>
                  )}
              </>
            )}
          </div>
          <div className="w-100">
            <input
              type="tel"
              className="form-control contactus-input"
              placeholder="Mobile No"
              value={phoneno}
              onChange={(e) => setPhoneno(e.target.value)}
            />
            {submit && phoneno.length == 0 ? (
              <div className="text-start text-danger error-message-required">
                <span>*Phone no is required</span>
              </div>
            ) : (
              <></>
            )}
          </div>
        </div>

        <div className="form-row mt-4">
          <textarea
            className="form-control message-box contactus-input"
            placeholder="Message"
            rows="5"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          ></textarea>
          {submit && msg.length == 0 ? (
            <div className="text-start text-danger error-message-required">
              <span>*Message is required</span>
            </div>
          ) : (
            <></>
          )}
        </div>

        <div className="form-row mt-4">
          <div className="d-flex gap-2 align-items-center">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Enter CAPTCHA"
              className="contactus-input-1 p-2"
            />
            <div className="captcha-bg-image">
              <del> {captcha}</del>
            </div>
            <button
              type="button"
              onClick={generateCaptcha}
              className="refresh-icon"
            >
              <FaSync />
            </button>
          </div>
          {errors.captcha && (
            <p className="error-text">
              <div className="text-start text-danger error-message-required">
                <span>*Captcha is required</span>
              </div>
            </p>
          )}
        </div>

        <div className="text-start mt-4">
          <button type="submit" className="submit-button contactus-submit-btn">
            {loading ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactUs_form;
