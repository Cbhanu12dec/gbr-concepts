import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site } from '../site.config.js';
import { CAREERS_TOPIC, services } from '../data/services.js';

const EMPTY = { name: '', email: '', organization: '', topic: services[0].title, subject: '', message: '' };
const TOPICS = [...services.map((s) => s.title), CAREERS_TOPIC, 'Something else'];
const DRAFT = 'gbr-draft';

// Netlify accepts one file per field and 8 MB per message, so leave some room for the text.
const MAX_FILES = 3;
const MAX_BYTES = 7 * 1024 * 1024;
const TYPES = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'csv', 'png', 'jpg', 'jpeg'];
const size = (bytes) => (bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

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
  const [files, setFiles] = useState([]);
  const [fileNote, setFileNote] = useState('');
  const picker = useRef(null);
  const field = (name) => ({ name, value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT, JSON.stringify(form));
    } catch {
      /* storage is optional */
    }
  }, [form]);

  function addFiles(e) {
    const picked = [...e.target.files];
    e.target.value = ''; // lets the same file be chosen again after it is removed
    const next = [...files];
    let problem = '';
    for (const f of picked) {
      if (!TYPES.includes(f.name.split('.').pop().toLowerCase())) problem = `${f.name} is not a supported file type.`;
      else if (next.length === MAX_FILES) problem = `You can attach up to ${MAX_FILES} files.`;
      else if (next.reduce((n, x) => n + x.size, f.size) > MAX_BYTES) problem = `${f.name} would take the total over 7 MB.`;
      else if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
    }
    setFiles(next);
    setFileNote(problem);
  }

  async function submit(e) {
    e.preventDefault();
    if (!formIsConnected()) {
      const body = `${form.message}\n\n${form.name}\n${form.organization}\n${form.email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
      setNote(`Your email app should open with this message.${files.length ? ' Please attach your files there.' : ''} If it doesn’t, write to ${site.email}.`);
      return;
    }
    setSending(true);
    setNote('Sending…');
    try {
      // The subject field becomes the subject of the email, and the email field becomes its reply-to address.
      const data = new FormData();
      data.set('form-name', 'contact');
      data.set('bot-field', new FormData(e.target).get('bot-field'));
      Object.entries(form).forEach(([k, v]) => data.set(k, v));
      files.forEach((f, i) => data.set(`attachment-${i + 1}`, f, f.name));
      const res = await fetch('/', { method: 'POST', body: data, signal: AbortSignal.timeout(60000) });
      if (!res.ok) throw new Error(res.status);
      setForm(EMPTY);
      setFiles([]);
      setFileNote('');
      setNote(`Message sent${files.length ? ` with ${files.length} ${files.length === 1 ? 'file' : 'files'}` : ''}. We will reply to the email address you gave.`);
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
        Subject
        <input {...field('subject')} maxLength={120} required />
      </label>
      <label className="wide">
        What do you need?
        <textarea {...field('message')} required />
      </label>
      <div className="wide attach">
        <span id="attach-label">Attachments (optional)</span>
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          accept={TYPES.map((t) => `.${t}`).join(',')}
          onChange={addFiles}
        />
        <button type="button" className="btn pick" aria-describedby="attach-label attach-help" onClick={() => picker.current.click()}>
          Choose files
        </button>
        <p id="attach-help" className="small">
          Up to {MAX_FILES} files, 7 MB in total. PDF, Office, text or image files. Please don’t attach ID documents or
          confidential material.
        </p>
        {files.length > 0 && (
          <ul>
            {files.map((f) => (
              <li key={f.name + f.size}>
                <span>
                  {f.name} ({size(f.size)})
                </span>
                <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((x) => x !== f))}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        <p role="status" className="warn">
          {fileNote}
        </p>
      </div>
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
