"use client";

<<<<<<< HEAD
import { useRef, useState } from "react";
import { postJson } from "../api-client";

const EMPTY_VALUES = {
  name: "",
  email: "",
  company: "",
  project_requirements: "",
  budget: "",
  timeline: "",
  additional_notes: "",
};

export default function Contact() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [reviewing, setReviewing] = useState(false);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const idempotencyKey = useRef("");

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!reviewing) {
      setReviewing(true);
      return;
    }

    if (!consent || busy) return;

    async function submitInquiry() {
      setBusy(true);
      try {
        if (!idempotencyKey.current) idempotencyKey.current = crypto.randomUUID();
        const result = await postJson("/leads", {
          ...values,
          idempotency_key: idempotencyKey.current,
          confirmed: true,
          inspiration_urls: [],
        });
        idempotencyKey.current = "";
        setValues(EMPTY_VALUES);
        setReviewing(false);
        setConsent(false);
        setNotice(
          result.email_notifications_sent
            ? "Thanks, your inquiry was received. Sharjeel will follow up using your email."
            : "Your inquiry was saved, but email delivery could not be confirmed. Please contact Sharjeel directly if you need a follow-up."
        );
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setBusy(false);
      }
    }

    submitInquiry();
=======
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
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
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

<<<<<<< HEAD
        <div className="contact-form-wrap">
          <form className="contact-form" onSubmit={handleSubmit} aria-busy={busy}>
          {!reviewing ? (
            <>
              <span className="contact-form-heading">Tell me about your project</span>
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={update}
                maxLength={300}
                required
              />
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={update}
                maxLength={320}
                required
              />
              <label htmlFor="contact-company">Company <span>(optional)</span></label>
              <input
                id="contact-company"
                name="company"
                value={values.company}
                onChange={update}
                maxLength={200}
              />
              <label htmlFor="contact-requirements">What would you like to build?</label>
              <textarea
                id="contact-requirements"
                name="project_requirements"
                value={values.project_requirements}
                onChange={update}
                minLength={10}
                maxLength={5000}
                rows={4}
                required
              />
              <div className="contact-form-row">
                <label htmlFor="contact-budget">
                  Estimated budget <span>(optional)</span>
                  <input
                    id="contact-budget"
                    name="budget"
                    value={values.budget}
                    onChange={update}
                    maxLength={200}
                  />
                </label>
                <label htmlFor="contact-timeline">
                  Preferred timeline <span>(optional)</span>
                  <input
                    id="contact-timeline"
                    name="timeline"
                    value={values.timeline}
                    onChange={update}
                    maxLength={200}
                  />
                </label>
              </div>
              <label htmlFor="contact-notes">Additional notes <span>(optional)</span></label>
              <textarea
                id="contact-notes"
                name="additional_notes"
                value={values.additional_notes}
                onChange={update}
                maxLength={2000}
                rows={2}
              />
              <button type="submit" disabled={busy}>
                Review inquiry <span aria-hidden="true">-&gt;</span>
              </button>
            </>
          ) : (
            <>
              <div className="contact-review">
                <span className="contact-form-heading">Review your inquiry</span>
                <p><strong>{values.name}</strong> · {values.email}</p>
                {values.company && <p>Company: {values.company}</p>}
                <p>{values.project_requirements}</p>
                {values.budget && <p>Budget: {values.budget}</p>}
                {values.timeline && <p>Timeline: {values.timeline}</p>}
                {values.additional_notes && <p>Notes: {values.additional_notes}</p>}
              </div>
              <label className="contact-consent" htmlFor="contact-consent">
                <input
                  id="contact-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  required
                />
                <span>
                  I confirm this inquiry may be sent to Sharjeel so he can
                  respond using the email address I provided.
                </span>
              </label>
              <div className="contact-form-actions">
                <button
                  type="button"
                  className="contact-secondary-button"
                  disabled={busy}
                  onClick={() => {
                    setReviewing(false);
                    setConsent(false);
                    setError("");
                  }}
                >
                  Edit details
                </button>
                <button type="submit" disabled={busy || !consent}>
                  {busy ? "Sending..." : "Confirm & send"}
                  {!busy && <span aria-hidden="true">-&gt;</span>}
                </button>
              </div>
            </>
          )}
          {error && <p className="contact-form-error" role="alert">{error}</p>}
          </form>
          <div className="contact-form-followup">
            {notice && <p role="status">{notice}</p>}
            <a href="https://wa.me/923259579107" target="_blank" rel="noreferrer">
              Prefer WhatsApp? Start a conversation.
            </a>
          </div>
        </div>
=======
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
>>>>>>> e3a64318225089f68ee8bc9489ef1acc415eab7a
      </div>
    </section>
  );
}
