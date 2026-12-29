import { Link } from 'react-router-dom';
import LegalPage from '../components/LegalPage.jsx';
import { emailLink, site } from '../site.config.js';

const mail = <a href={emailLink}>{site.email}</a>;

const sections = [
  { id: 'what-we-collect', title: 'What we collect', body: (
    <>
      <p>Most of what we hold is information you choose to send us:</p>
      <ul className="ticks">
        <li>Your name, work email, organization, message and any files you attach when you use the contact form</li>
        <li>Your email address, phone number and anything you tell us when you email, call or text</li>
        <li>Your resume and work history if you contact us about a job</li>
      </ul>
      <p>The company that hosts this website also records basic technical details of each visit, such as IP address, browser type, the page requested and the time. This keeps the site running and helps stop abuse.</p>
    </>
  ) },
  { id: 'cookies', title: 'Cookies and tracking', body: (
    <>
      <p>This website does not use advertising cookies or analytics trackers.</p>
      <p>If you start filling in the contact form, your browser keeps an unsent copy so that you don’t lose it when the page reloads. That copy stays on your device and is removed when you close the tab.</p>
    </>
  ) },
  { id: 'how-we-use-it', title: 'How we use it', body: (
    <ul className="ticks">
      <li>To answer your question and discuss your project</li>
      <li>To prepare proposals and deliver services you ask for</li>
      <li>To consider you for a role you have contacted us about</li>
      <li>To keep the website secure and working</li>
      <li>To meet legal, tax and accounting duties</li>
    </ul>
  ) },
  { id: 'calls-and-texts', title: 'Phone calls and text messages', body: (
    <>
      <p>If you give us your phone number, we may call or text you about your enquiry, your project or your job application. We do not send marketing texts.</p>
      <p>To stop texts from us, reply STOP or email {mail}. Your carrier’s message and data rates may apply.</p>
      <p>We do not sell or share mobile numbers, or your consent to receive texts, with anyone for their marketing.</p>
    </>
  ) },
  { id: 'who-we-share-it-with', title: 'Who we share it with', body: (
    <>
      <p>We do not sell your personal information. We share it only:</p>
      <ul className="ticks">
        <li>With companies that run our website hosting, contact form, email and phone service, so they can provide those services to us</li>
        <li>With a client, if you are a candidate and have agreed to be put forward for a role there</li>
        <li>When the law requires it, or to protect someone’s rights or safety</li>
        <li>With a new owner, if the business is sold or merged, under the same protections</li>
      </ul>
    </>
  ) },
  { id: 'how-we-protect-it', title: 'How we protect it', body: (
    <p>This website uses an encrypted connection (HTTPS), and we limit access to your information to people who need it. No system is completely secure, so please don’t send passwords, payment card numbers or government ID numbers through the form or by email.</p>
  ) },
  { id: 'how-long-we-keep-it', title: 'How long we keep it', body: (
    <p>We keep information for as long as we need it for the purposes above, or for as long as the law requires. After that we delete it.</p>
  ) },
  { id: 'your-choices', title: 'Your choices', body: (
    <p>You can ask us for a copy of the information we hold about you, or ask us to correct or delete it. Email {mail}. We may need to confirm who you are first, and we will tell you if the law requires us to keep something.</p>
  ) },
  { id: 'children', title: 'Children', body: (
    <p>This website is for businesses and job seekers. It is not meant for children under 13, and we do not knowingly collect information from them.</p>
  ) },
  { id: 'changes', title: 'Changes to this policy', body: (
    <p>If we change this policy, we will post the new version here and update the date at the top. Our <Link to="/terms-of-service">Terms of Service</Link> also apply when you use this website.</p>
  ) },
];

export default function Privacy() {
  return <LegalPage title="Privacy Policy" intro="What we collect, why we collect it and the choices you have." sections={sections} />;
}
