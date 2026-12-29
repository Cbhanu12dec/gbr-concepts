import Slashes from './Slashes.jsx';
export default function GlassSheet({ children }) {
  return (
    <div className="under">
      <Slashes />
      <div className="sheet glass">{children}</div>
    </div>
  );
}
