import Slashes from './Slashes.jsx';
export default function PageTop({ title, children }) {
  return (
    <section className="top onblue">
      <Slashes />
      <div className="in">
        <h1>{title}</h1>
        <p className="lead">{children}</p>
      </div>
    </section>
  );
}
