import { useState } from 'react';
import emailjs from '@emailjs/browser';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      if (result.status === 200) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('EmailJS send failed:', error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" className="rounded-lg bg-accent px-5 py-4">
        <p className="font-bold">Message sent!</p>
        <p>We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block font-medium">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-400 bg-white px-4 py-3"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block font-medium">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-400 bg-white px-4 py-3"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-1 block font-medium">
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-400 bg-white px-4 py-3"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block font-medium">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={4}
          className="w-full rounded-lg border border-gray-400 bg-white px-4 py-3"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-ball w-full disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'error' && (
        <p role="alert" className="text-destructive">
          Your message didn't send. Please call <a href="tel:+16262362902" className="underline">+1 626 236-2902</a> or email <a href="mailto:hitallc20@gmail.com" className="underline">hitallc20@gmail.com</a>.
        </p>
      )}
    </form>
  );
}