export default function ConfirmDialog({ title, message, confirmLabel, onConfirm, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="btn-row">
          <button className="btn btn-primary" onClick={onConfirm}>
            {confirmLabel}
          </button>
          <button className="btn" onClick={onClose}>
            Abbrechen
          </button>
        </div>
      </div>
    </div>
  )
}
