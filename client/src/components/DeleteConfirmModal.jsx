import { AlertTriangle } from 'lucide-react';
import './DeleteConfirmModal.css';

export default function DeleteConfirmModal({
  incident,
  onConfirm,
  onCancel,
  loading,
  error
}) {
  if (!incident) return null;

  return (
    <div className="modal-overlay" onClick={loading ? undefined : onCancel}>
      <div className="modal modal-sm" role="dialog" aria-modal="true" aria-label="Delete incident" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header danger">
          <AlertTriangle size={24} className="danger-icon" />
          <h3>Delete Incident</h3>
        </div>

        <div className="modal-body">
          {error && <p className="notice error" role="alert">{error}</p>}
          <p>Are you sure you want to delete this incident? This action cannot be undone.</p>
          <div className="incident-preview">
            <strong>{incident.title}</strong>
            <span className="preview-meta">
              {incident.service} • {incident.severity} • {incident.status}
            </span>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            Delete Incident
          </button>
        </div>
      </div>
    </div>
  );
}
