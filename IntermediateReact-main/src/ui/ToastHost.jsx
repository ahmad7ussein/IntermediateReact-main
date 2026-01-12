export default function ToastHost({ toasts }) {
  return (
    <div className="toast-host">
      {toasts.map(toast => (
        <div className="toast" key={toast.id}>
          {toast.message}
        </div>
      ))}
    </div>
  );
}
