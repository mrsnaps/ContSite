import React, { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    };
    console.log('Contact submit', data);
    setStatus('Thanks — we received your message!');
    form.reset();
  }

  return (
    <main className="app mainContent">
      <h1 className="text-2xl">Contact Us</h1>
      <p className="mt-4 max-w-prose">Questions about membership, events, or partnerships? Send us a message.</p>

      <form onSubmit={handleSubmit} className="mt-6 w-full max-w-md text-left">
        <label className="block mb-2">
          <span className="text-sm">Name</span>
          <input name="name" required className="input mt-1 w-full" placeholder="Your name" />
        </label>

        <label className="block mb-2">
          <span className="text-sm">Email</span>
          <input name="email" type="email" required className="input mt-1 w-full" placeholder="you@example.com" />
        </label>

        <label className="block mb-4">
          <span className="text-sm">Message</span>
          <textarea name="message" rows="4" required className="input mt-1 w-full" placeholder="How can we help?"></textarea>
        </label>

        <button type="submit" className="btn">Send Message</button>

        {status && <p className="mt-4 text-sm">{status}</p>}
      </form>
    </main>
  );
}