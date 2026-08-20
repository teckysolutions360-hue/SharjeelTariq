"use client";

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");
    const whatsappMessage = [
      "Hello Sharjeel, I would like to discuss a project.",
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      `Message: ${message}`,
    ].join("\n");

    window.open(
      `https://wa.me/923259579107?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="wrap contact-layout">
        <div className="contact-intro">
          <span className="eyebrow">Let&apos;s Talk</span>
          <h2>
            Got a project?
            <br />
            <span className="accent contact-script">Let&apos;s talk.</span>
          </h2>
          <p>
            Whether you have a specific project in mind, need a consultant for
            backend structure, or simply want to chat about AI automation,
            I&apos;m here.
          </p>

          <div className="contact-details">
            <a href="mailto:teckysolutions360@gmail.com">
              <span className="contact-detail-icon">@</span>
              <span><small>Email</small><strong>teckysolutions360@gmail.com</strong></span>
            </a>
            <a href="https://wa.me/923259579107" target="_blank" rel="noreferrer">
              <span className="contact-detail-icon">+</span>
              <span><small>Phone / WhatsApp</small><strong>+92 325 9579107</strong></span>
            </a>
            <div>
              <span className="contact-detail-icon">o</span>
              <span><small>Location</small><strong>Pakistan - Available Worldwide</strong></span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Your Name</label>
          <input id="contact-name" name="name" type="text" placeholder="John Doe" required />
          <label htmlFor="contact-email">Email Address</label>
          <input id="contact-email" name="email" type="email" placeholder="john@example.com" required />
          <label htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" type="text" placeholder="Project Inquiry / Collaboration" required />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" placeholder="Tell me about your project..." rows="4" required />
          <button type="submit">Contact Us <span aria-hidden="true">-&gt;</span></button>
        </form>
      </div>
    </section>
  );
}
