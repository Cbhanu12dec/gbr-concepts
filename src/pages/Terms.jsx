import { Link } from 'react-router-dom';
import LegalPage from '../components/LegalPage.jsx';

const sections = [
  { id: 'agreement', title: 'Agreeing to these terms', body: (
    <p>This website belongs to GBR Concepts LLC (“GBR Concepts”, “we”, “us”). By using it or contacting us through it, you agree to these terms. If you don’t agree, please don’t use the website.</p>
  ) },
  { id: 'using-the-website', title: 'Using the website', body: (
    <>
      <p>You may use this website for lawful purposes. You may not:</p>
      <ul className="ticks">
        <li>Try to break into, overload or disrupt the website</li>
        <li>Send false information, spam or harmful files</li>
        <li>Pretend to be another person or company</li>
      </ul>
    </>
  ) },
  { id: 'our-services', title: 'Our consulting services', body: (
    <>
      <p>The website describes our services in general terms. It is not an offer or a quote, and sending us a message does not create a contract.</p>
      <p>Any work we do for you is covered by a separate written agreement that sets out the scope, price and responsibilities. If that agreement and these terms differ, the agreement applies.</p>
    </>
  ) },
  { id: 'what-you-send-us', title: 'What you send us', body: (
    <p>Please don’t send or attach confidential information until we have a written confidentiality agreement with you. Our <Link to="/privacy-policy">Privacy Policy</Link> explains how we handle personal information.</p>
  ) },
  { id: 'calls-and-texts', title: 'Phone calls and text messages', body: (
    <>
      <p>If you give us your phone number, you agree that we may call or text you about your enquiry, your project or your job application. You don’t have to agree to texts to use our services.</p>
      <p>The number of messages depends on our conversation with you. Message and data rates may apply. Reply STOP to end texts, or HELP to get our contact details. Mobile carriers are not responsible for late or undelivered messages.</p>
    </>
  ) },
  { id: 'content', title: 'Website content', body: (
    <p>The text, graphics, design and GBR Concepts logo on this website belong to us or to those who license them to us. You may view and share links to our pages. Ask us in writing before you copy or reuse the content. Product names mentioned on the website belong to their owners, and naming them does not mean they endorse us.</p>
  ) },
  { id: 'no-guarantee', title: 'No guarantee about the website', body: (
    <p>We try to keep the website accurate and available, but we provide it “as is” and “as available”, without warranties of any kind, express or implied. The content is general information, not advice for your situation.</p>
  ) },
  { id: 'liability', title: 'Limit on our liability', body: (
    <p>To the fullest extent the law allows, GBR Concepts is not liable for indirect, incidental, special or consequential losses that come from using this website or being unable to use it. This section is about the website only. Liability for consulting work is set out in the written agreement for that work.</p>
  ) },
  { id: 'governing-law', title: 'Governing law', body: (
    <p>The laws of the State of Texas govern these terms, without regard to its rules on conflicts of law.</p>
  ) },
  { id: 'changes', title: 'Changes to these terms', body: (
    <p>We may update these terms. The date at the top shows when they last changed, and the version on this page is the one that applies.</p>
  ) },
];

export default function Terms() {
  return <LegalPage title="Terms of Service" intro="The rules for using this website and contacting us through it." sections={sections} />;
}
