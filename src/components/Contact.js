// src/components/Contact.js

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        <div className="contact-left">

          <h2 className="contact-title">Get In Touch</h2>

          <p className="contact-text">
            Have a project, proposal, or idea you want to discuss?  
            I’m open for collaboration, freelance work, and internship opportunities.  
            Send me an email or connect with me on my social platforms below.
          </p>

          <ul className="contact-info">
            <li><strong>Email:</strong> jmacasa41@gmail.com</li>
            <li><strong>LinkedIn:</strong> linkedin.com/in/jamesmarco</li>
            <li><strong>GitHub:</strong> github.com/jmacasa41-commits</li>
          </ul>

         <a 
  href="mailto:jmacasa41@gmail.com?subject=Project Inquiry&body=Hi James,%0D%0A%0D%0AI would like to ask about..."
  className="contact-btn"
>
  Send Email
</a>


        </div>

        <div className="contact-right">
          <div className="contact-card">
            <h3>Let’s Work Together</h3>
            <p>I respond within 24 hours — promise.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
