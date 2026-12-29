import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site } from '../site.config.js';
import { CAREERS_TOPIC, services } from '../data/services.js';

const EMPTY = { name: '', email: '', organization: '', topic: services[0].title, message: '' };
const TOPICS = [...services.map((s) => s.title), CAREERS_TOPIC, 'Something else'];
const DRAFT = 'gbr-draft';

// Netlify strips data-netlify from the form in index.html once form detection is on.
// While the attribute is still there, nothing would receive a submission, so we use email instead.
const formIsConnected = () => !document.querySelector('#netlify-contact[data-netlify]');

function readDraft() {
  try {
    return { ...EMPTY, ...JSON.parse(sessionStorage.getItem(DRAFT) || '{}') };
  } catch {
    return EMPTY;
  }
}

export default function ContactForm() {
  const { state } = useLocation(); // the Careers page preselects its topic
  const [form, setForm] = useState(() => ({ ...readDraft(), ...(state?.topic && { topic: state.topic }) })); // an unsent draft survives a page reload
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
    if (!formIsConnected()) {
      const body = `${form.message}\n\n${form.name}\n${form.organization}\n${form.email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry: ${form.topic}`)}&body=${encodeURIComponent(body)}`;
      setNote(`Your email app should open with this message. If it doesn’t, write to ${site.email}.`);
      return;
    }
    setSending(true);
    setNote('Sending…');
    try {
      const botField = new FormData(e.target).get('bot-field');
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', 'bot-field': botField, ...form }).toString(),
      });
      if (!res.ok) throw new Error(res.status);
      setForm(EMPTY);
      setNote('Message sent. We will reply to the email address you gave.');
    } catch {
      setNote(`The message was not sent. Try again, or email ${site.email}.`);
    }
    setSending(false);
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
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <p id="note" className="wide" role="status">
        {note}
      </p>
      <p className="wide small">
        We use these details to answer you. See our <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
      <button className="btn blue" type="submit" disabled={sending}>
        Send message
      </button>
    </form>
  );
}
