export default function CaptchaModal({ open, onClose, onSolved }) {
  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSolved?.();
  };

  return (
    <div className="modal">
      <div className="modal__content">
        <h2>Prove you are human</h2>
        <form onSubmit={handleSubmit}>
          <label className="captcha-check">
            <input type="checkbox" required /> I am not a robot
          </label>
          <div className="modal__actions">
            <button type="submit">Continue</button>
            <button type="button" onClick={onClose} className="ghost">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
