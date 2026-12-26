import React, { useState } from "react";
import { Award, ExternalLink, GraduationCap, Linkedin, Mail, Send } from "lucide-react";

const ContactSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    setIsSending(true);
    setSubmitError(null);

    fetch(form.action, {
      method: form.method,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    })
      .then((response) => {
        if (response.ok) {
          setIsSubmitted(true);
        } else {
          setSubmitError("Failed to send message. Please try again later.");
        }
      })
      .catch(() => {
        setSubmitError("Network error while sending message. Please try again.");
      })
      .finally(() => setIsSending(false));
  };

  return (
    <section className="page active section-container contact-section" id="page-12">
      <div className="section-header text-center mb-4">
        <h2 className="section-title">Have a data or AI project in mind?</h2>
        <p className="section-subtitle mb-0">
          Open to freelance work, research collaborations and supervision.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <ul className="contact-info-list">
              <li>
                <Mail size={17} className="text-primary flex-shrink-0" />
                <div>
                  <div className="small text-muted">Email</div>
                  <a href="mailto:8.chems@gmail.com" className="contact-link">
                    8.chems@gmail.com
                  </a>
                </div>
              </li>
              <li>
                <Linkedin size={17} className="text-primary flex-shrink-0" />
                <div>
                  <div className="small text-muted">LinkedIn</div>
                  <a
                    href="https://www.linkedin.com/in/8-chems"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link d-inline-flex align-items-center gap-1"
                  >
                    <span>linkedin.com/in/8-chems</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </li>
              <li>
                <Award size={17} className="text-primary flex-shrink-0" />
                <div>
                  <div className="small text-muted">Kaggle</div>
                  <a
                    href="https://www.kaggle.com/bchems"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link d-inline-flex align-items-center gap-1"
                  >
                    <span>kaggle.com/bchems</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </li>
              <li>
                <GraduationCap size={17} className="text-primary flex-shrink-0" />
                <div>
                  <div className="small text-muted">Faculty Profile</div>
                  <a
                    href="https://talents.estin.dz/scolar/enseignant_detail/141/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link d-inline-flex align-items-center gap-1"
                  >
                    <span>ESTIN</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="contact-form">
            <h3 id="contact-form-title">Get in Touch</h3>
            {isSubmitted ? (
              <div className="thank-you-message">
                <h4 className="h5 fw-bold mb-2">Thank you!</h4>
                <p className="mb-3 text-center">
                  Your message has been sent. I&apos;ll get back to you soon!
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-success"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                action="https://formspree.io/f/mjkvaayv"
                method="POST"
                aria-labelledby="contact-form-title"
                onSubmit={handleFormSubmit}
              >
                {submitError && (
                  <div className="alert alert-danger py-2 small">{submitError}</div>
                )}

                <div className="mb-3">
                  <label htmlFor="name" className="form-label small fw-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    required
                    className="form-control"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label small fw-semibold">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="form-control"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label small fw-semibold">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Write your message here"
                    required
                    className="form-control"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary d-inline-flex align-items-center gap-2"
                  disabled={isSending}
                >
                  <Send size={15} />
                  <span>{isSending ? "Sending..." : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
