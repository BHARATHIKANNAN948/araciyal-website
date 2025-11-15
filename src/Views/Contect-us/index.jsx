import React from "react";
import Navbar from "../../components/common/Navbar";
import Title from "../../components/common/Title";
import Footer from "../../components/common/Footer";
import Contact_Us from "../../components/contact-us";
import ContactUs_form from "../../components/contact-us/form";
import Contactus_map from "../../components/contact-us/map";
import LoginForm from "../../components/contact-us/captcha";
import Captcha from "../../components/contact-us/captcha";

function ContactUs() {

    return (
        <>
            <Title title="Contactus | Araciyal.com">
                <Navbar />
                <Contact_Us />
                <Contactus_map/>
                <ContactUs_form/>
                {/* <Captcha /> */}
                <Footer />
            </Title>
        </>
    )
}

export default ContactUs;