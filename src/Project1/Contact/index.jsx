import "./index.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <div className="contact-container">
        <p>
          <strong>Name:</strong> Dhanush Kumar M
        </p>

        <p>
          <strong>Email:</strong>
          <a href="mailto:mdhanush961@gmail.com"
          target="_blank" rel="noopener noreferrer">mdhanush@gmail.com</a>
        </p>

        <p>
          <strong>Phone:</strong> {" "}
          <a href="tel:+916374611394">+91 6374611394</a>
        </p>

        <p>
          <strong>Location:</strong> Bangalore, India
        </p>

        <p>
          <strong>LinkedIn:</strong> 
          <a href="https://www.linkedin.com/in/dhanush-kumar-m-a529002a2/" target="_blank" rel="noopener noreferrer"> linkedin.com/in/dhanush</a>
        </p>

        <p>
          <strong>GitHub:</strong>
          <a href="https://github.com/ohitzdhanush" target="_blank" rel="noopener noreferrer"> github.com/ohitzdhanush</a>
        </p>
      </div>
    </section>
  );
}

export default Contact;