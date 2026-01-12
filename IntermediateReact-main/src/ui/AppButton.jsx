export default function AppButton({ variant = "primary", disabled, children, onClick, type = "button" }) {
  const className = ["btn", variant].join(" ");
  return (
    <button className={className} disabled={disabled} onClick={onClick} type={type}>
      {children}
    </button>
  );
}
