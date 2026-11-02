export default function Brand({ className = "", onClick }) {
  return (
    <a className={`brand ${className}`} href="#home" aria-label="Fractnova Technologies home" onClick={onClick}>
      <span className="brand-mark" aria-hidden="true">F<span>.</span></span>
      <span className="brand-name">FRACTNOVA<small>TECHNOLOGIES</small></span>
    </a>
  );
}
