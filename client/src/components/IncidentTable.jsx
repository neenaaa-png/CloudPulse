import { Edit, Trash2, Inbox, Plus } from 'lucide-react';
import './IncidentTable.css';

const SEVERITY_COLORS = {
  Critical: 'bg-red-500',
  High: 'bg-orange-500',
  Medium: 'bg-amber-500',
  Low: 'bg-green-500'
};

const STATUS_COLORS = {
  Open: 'bg-amber-500',
  Investigating: 'bg-blue-500',
  Resolved: 'bg-green-500'
};

export default function IncidentTable({
  incidents,
  onEdit,
  onDelete,
  loading,
  emptyMessage = 'No incidents found.',
  emptyAction,
  clearAction
}) {
  if (loading) {
    return (
      <div className="table-loading">
        <div className="skeleton-row" />
        <div className="skeleton-row" />
        <div className="skeleton-row" />
      </div>
    );
  }

  if (incidents.length === 0) {
    return (
      <div className="table-empty">
        <span className="empty-icon"><Inbox size={25} /></span>
        <p>{emptyMessage}</p>
        {emptyAction && <button className="btn btn-primary btn-sm" onClick={emptyAction}><Plus size={15} /> Create incident</button>}
        {clearAction && <button className="btn btn-ghost btn-sm" onClick={clearAction}>Clear filters</button>}
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="incident-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Service</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Created</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr key={incident._id}>
              <td>
                <div className="title-cell">
                  <span className="title-text">{incident.title}</span>
                  {incident.description && (
                    <span className="desc-preview">{incident.description.slice(0, 80)}{incident.description.length > 80 ? '…' : ''}</span>
                  )}
                </div>
              </td>
              <td><span className="service-badge">{incident.service}</span></td>
              <td>
                <span className={`badge severity-badge ${SEVERITY_COLORS[incident.severity] || ''}`}>
                  {incident.severity}
                </span>
              </td>
              <td>
                <span className={`badge status-badge ${STATUS_COLORS[incident.status] || ''}`}>
                  {incident.status}
                </span>
              </td>
              <td>{incident.assignedTo || <span className="unassigned">—</span>}</td>
              <td>{new Date(incident.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</td>
              <td className="actions-col">
                <div className="action-buttons">
                  <button
                    className="action-btn edit-btn"
                    onClick={() => onEdit(incident)}
                    title="Edit incident" aria-label={`Edit ${incident.title}`}
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => onDelete(incident)}
                    title="Delete incident" aria-label={`Delete ${incident.title}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
