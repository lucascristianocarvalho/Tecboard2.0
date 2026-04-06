import './label.style.css';
//function Label({ children, htmlFor })
export function Label({ children, htmlFor }) {
  return (
    <label htmlFor={htmlFor} className="label">
      {children}
    </label>
  );
}
