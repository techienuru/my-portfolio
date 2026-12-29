import { useEffect, useState } from "react";
import portfolio from "../data/portfolio.json";

export default function ContactSection() {
  const [notification, setNotification] = useState(null);
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  useEffect(() => {
    if (!notification) return undefined;
    const timeout = window.setTimeout(() => setNotification(null), 6000);
    return () => window.clearTimeout(timeout);
  }, [notification]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!accessKey) {
      setNotification({ type: "error", message: "The form is not connected yet. Please email me directly." });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", accessKey);
    formData.append("subject", "New portfolio message");

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Message could not be sent.");
      form.reset();
      setNotification({ type: "success", message: "Your message was sent. Thank you for reaching out." });
    } catch {
      setNotification({ type: "error", message: "Your message could not be sent. Please try again or email me directly." });
    }
  }

  return (
    <section className="section-wrap content-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-heading">
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-title">Have a project or role in mind?</h2>
        <p className="section-intro">Send a message and I’ll get back to you.</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Email<input type="email" name="email" autoComplete="email" required maxLength={200} /></label>
        <label>Message<textarea name="message" rows="5" required maxLength={5000} /></label>
        <button className="button button-primary" type="submit">Send message</button>
      </form>
      <p className="contact-direct">You can also email <a href={`mailto:${portfolio.profile.email}`}>{portfolio.profile.email}</a>.</p>
      {notification && (
        <div className={`form-notification form-notification-${notification.type}`} role={notification.type === "error" ? "alert" : "status"} aria-live={notification.type === "error" ? "assertive" : "polite"}>
          <p>{notification.message}</p>
          <button type="button" aria-label="Dismiss notification" onClick={() => setNotification(null)}>×</button>
        </div>
      )}
    </section>
  );
}
