import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import './IncidentForm.css';

const SEVERITY_OPTIONS = ['Low', 'Medium', 'High', 'Critical'];
const STATUS_OPTIONS = ['Open', 'Investigating', 'Resolved'];

export default function IncidentForm({
  incident,
  onSubmit,
  onClose,
  submitting,
  error
}) {
  const [formData, setFormData] = useState(() => ({
    title: incident?.title || '',
    description: incident?.description || '',
    service: incident?.service || '',
    severity: incident?.severity || 'Medium',
    status: incident?.status || 'Open',
    assignedTo: incident?.assignedTo || '',
    resolutionNotes: incident?.resolutionNotes || ''
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(Object.fromEntries(Object.entries(formData).map(([key, value]) => [key, value.trim()])));
  };

  const isEdit = !!incident;

  return (
    <div className="modal-overlay" onClick={submitting ? undefined : onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={isEdit ? "Edit incident" : "Create incident"} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? 'Edit Incident' : 'Create Incident'}</h2>
          <button className="close-btn" disabled={submitting} onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <p className="notice error" role="alert">{error}</p>}
          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                maxLength={150}
                placeholder="Brief incident summary"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="service">Service *</label>
              <input
                type="text"
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                maxLength={100}
                placeholder="Affected service or system"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                maxLength={2000}
                rows={4}
                placeholder="Detailed description of the incident..."
              />
            </div>
          </div>

          <div className="form-row two-col">
            <div className="form-group">
              <label htmlFor="severity">Severity *</label>
              <select
                id="severity"
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                required
              >
                {SEVERITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Status *</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row two-col">
            <div className="form-group">
              <label htmlFor="assignedTo">Assigned To</label>
              <input
                type="text"
                id="assignedTo"
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                maxLength={100}
                placeholder="Engineer name"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="resolutionNotes">Resolution Notes</label>
              <textarea
                id="resolutionNotes"
                name="resolutionNotes"
                value={formData.resolutionNotes}
                onChange={handleChange}
                rows={3}
                maxLength={2000}
                placeholder="Notes on resolution, root cause, workarounds..."
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting && <Loader2 size={16} className="spin" />}
              {isEdit ? 'Update Incident' : 'Create Incident'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
