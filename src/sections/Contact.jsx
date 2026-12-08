
function Contact() {
  const contactDetails = [
    {
      label: "Email",
      value: "maanyaa2519@gmail.com",
      link: "mailto:maanyaa2519@gmail.com"
    },
    {
      label: "Phone",
      value: "+91 9031606870",
      link: "tel:+919031606870"
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/maanya-kumari",
      link: "https://linkedin.com/in/maanya-kumari"
    },
    {
      label: "GitHub",
      value: "github.com/maanyakumari-IT",
      link: "https://github.com/maanyakumari-IT"
    }
  ];

  return (
    <section id="contact" className="contact section">
      <div className="container">

        <div className="section-heading">
          <p className="section-subtitle">GET IN TOUCH</p>
          <h2>Let's Grow & Succeed Together<span></span></h2>
          <p className="section-description">
            I'm always open to new opportunities, meaningful
            collaborations, and conversations. Feel free to reach out!
          </p>
        </div>

        <div className="contact-card">

          <div className="contact-intro">
            <h3>Have an Opportunity in Mind ?</h3>

            <p>
              I'm open to exploring opportunities, collaborating on meaningful projects, and connecting with professionals. Feel free to reach out.
            </p>

            <a
              href="mailto:maanyaa2519@gmail.com"
              className="contact-email-button"
            >
              Say Hello ↗
            </a>
          </div>

          <div className="contact-details">
            <h3>Contact Information</h3>

            {contactDetails.map((item, index) => (
              <a
                href={item.link}
                target={
                  item.label === "Email" || item.label === "Phone"
                    ? undefined
                    : "_blank"
                }
                rel="noopener noreferrer"
                className="contact-item"
                key={index}
              >
                <span className="contact-item-text">
                  <small>{item.label}</small>
                  <span>{item.value}</span>
                </span>

                <span className="contact-arrow">↗</span>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
