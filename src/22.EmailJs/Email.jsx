import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import "./Index.css";

const ContactUs = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_ofxe6ij', 'template_vwl1ljo', form.current, {
        publicKey: 'UQx9MmJoS0T2wBBC0',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          alert("The Email Has Been Send Succesfully");
        },
        (error) => {
          console.log('FAILED...', error.text);
          alert("The Email Has ben Failed to Send");
        },
      );
  };

  return (
    <form ref={form} onSubmit={sendEmail}>
      <label>Name</label>
      <input type="text" name="user_name" />
      <label>Email</label>
      <input type="email" name="user_email" />
      <label>Message</label>
      <textarea name="message" />
      <input type="submit" value="Send" />
    </form>
  );
}

export default ContactUs;