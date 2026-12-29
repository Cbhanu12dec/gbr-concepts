import { useEffect, useState } from 'react';
import { site } from '../site.config.js';
import { services } from '../data/services.js';

const EMPTY = { name: '', email: '', organization: '', topic: services[0].title, message: '' };
const TOPICS = [...services.map((s) => s.title), 'Working at GBR Concepts', 'Something else'];
const DRAFT = 'gbr-draft';

function readDraft() {
  try {
    return { ...EMPTY, ...JSON.parse(sessionStorage.getItem(DRAFT) || '{}') };
  } catch {
    return EMPTY;
  }
}

export default function ContactForm() {
  const [form, setForm] = useState(readDraft); // an unsent draft survives a page reload
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const field = (name) => ({ name, value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT, JSON.stringify(form));
    } catch {
      /* storage is optional */
    }
  }, [form]);

  async function submit(e) {
    e.preventDefault();
    if (site.formEndpoint) {
      setSending(true);
      setNote('Sending…');
      try {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error(res.status);
        setForm(EMPTY);
        setNote('Message sent. We will reply to the email address you gave.');
      } catch {
        setNote(
          `The message was not sent. Check your connection and try again${site.email ? `, or email ${site.email}` : ''}.`,
        );
      }
      setSending(false);
    } else if (site.email) {
      const body = `${form.message}\n\n${form.name}\n${form.organization}\n${form.email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry: ${form.topic}`)}&body=${encodeURIComponent(body)}`;
      setNote(`Your email app should open with this message. If it doesn’t, write to ${site.email}.`);
    } else setNote('Preview only: this form is not connected to an inbox yet, so nothing was sent.');
  }

  return (
    <form className="glass" onSubmit={submit}>
      <label>
        Name
        <input {...field('name')} autoComplete="name" required />
      </label>
      <label>
        Work email
        <input {...field('email')} type="email" autoComplete="email" required />
      </label>
      <label>
        Organization
        <input {...field('organization')} autoComplete="organization" />
      </label>
      <label>
        I’m writing about
        <select {...field('topic')}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="wide">
        What do you need?
        <textarea {...field('message')} required />
      </label>
      <p id="note" className="wide" role="status">
        {note}
      </p>
      <button className="btn blue" type="submit" disabled={sending}>
        Send message
      </button>
    </form>
  );
}
