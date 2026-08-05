import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
// REMOVED: import API from "../services/api"; (No backend import needed)

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Track submission state to prevent duplicate submissions & power UI loading states
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send form data directly to Formspree
      const response = await fetch("https://formspree.io/f/mjgqayzp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success("Message Sent Successfully!");

        // Reset all form fields on success
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        // Formspree error handling
        const data = await response.json();
        if (data.errors) {
          toast.error(data.errors.map((err) => err.message).join(", "));
        } else {
          toast.error("Something went wrong. Please try again.");
        }
      }
    } catch (error) {
      // Network/Deployment error handling
      toast.error("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-slate-900 text-white">
      <ToastContainer position="top-right" />

      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-14">
          Contact Me
        </h2>

        {/* Form elements, styling, and classes preserved strictly as original */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/10 space-y-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-slate-800 outline-none focus:ring-2 focus:ring-cyan-400 transition"
            required
            disabled={isSubmitting}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-slate-800 outline-none focus:ring-2 focus:ring-cyan-400 transition"
            required
            disabled={isSubmitting}
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-slate-800 outline-none focus:ring-2 focus:ring-cyan-400 transition"
            required
            disabled={isSubmitting}
          ></textarea>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 py-4 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;