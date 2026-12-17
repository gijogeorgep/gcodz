import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from './data.js';

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.target;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) return;

    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `New Portfolio Inquiry from ${name} — GCODZ`,
          _template: 'table'
        })
      });

      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      form.reset();
      setTimeout(() => setStatus('idle'), 4500);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  const labelByStatus = {
    idle: 'Send message',
    sending: 'Sending…',
    sent: 'Message sent successfully ✓',
    error: 'Failed — click to retry'
  };

  return (
    <form id="form" autoComplete="off" onSubmit={submit}>
      <div className="fld">
        <input id="f1" name="name" placeholder=" " required disabled={status === 'sending'} />
        <label htmlFor="f1">Your name</label>
        <i></i>
      </div>
      <div className="fld">
        <input id="f2" name="email" type="email" placeholder=" " required disabled={status === 'sending'} />
        <label htmlFor="f2">Email address</label>
        <i></i>
      </div>
      <div className="fld">
        <textarea id="f3" name="message" rows="3" placeholder=" " required disabled={status === 'sending'}></textarea>
        <label htmlFor="f3">Tell me about your project</label>
        <i></i>
      </div>

      <button
        className="btn"
        id="send"
        type="submit"
        disabled={status === 'sending'}
        data-mag
        data-cur=""
        style={{
          padding: '1.1rem 2.2rem',
          fontSize: '1rem',
          opacity: status === 'sending' ? 0.75 : 1
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={status}
            style={{ display: 'inline-block' }}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {labelByStatus[status]}
          </motion.span>
        </AnimatePresence>
      </button>

      {status === 'error' && (
        <p style={{ marginTop: '0.9rem', fontSize: '0.85rem', color: '#ff7aa2' }}>
          Couldn’t reach the mail service. You can{' '}
          <a href={`mailto:${PROFILE.email}`} style={{ color: 'var(--b)', textDecoration: 'underline' }}>
            email directly
          </a>{' '}
          instead.
        </p>
      )}
    </form>
  );
}
