export default function Contact() {
  return (
    <section className="contact">
      <div className="contact-container bitcount-grid-double-titlefont">
        
        <div className="contact-title">
          <h2>Get in Touch</h2>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div>
              <p className="label">Email:</p>
              <a href="mailto:nathanpintogoa@gmail.com" style={{"text-decoration":"none", "color":"white"}}>nathanpintogoa@gmail.com</a>
            </div>

            <div>
              <p className="label">Mobile:</p>
              <p>+91 9168400769</p>
            </div>
          </div>

          <div className="social">
            <p>Follow me on social media</p>
            <div className="icons">
              <a href="https://www.instagram.com/nathan10119/" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.linkedin.com/in/nathan-s-pinto/" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* 👇 IMAGE OVERLAY */}
      <div className="contact-bg"></div>
    </section>
  );
}