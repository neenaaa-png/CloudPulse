import { useState, useEffect } from 'react';
import { Activity, Plus, RefreshCw, LayoutDashboard, List, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { useIncidents } from '../hooks/useIncidents';
import SummaryCards from '../components/SummaryCards';
import SeverityChart from '../components/SeverityChart';
import IncidentTable from '../components/IncidentTable';
import FiltersBar from '../components/FiltersBar';
import IncidentForm from '../components/IncidentForm';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import './Dashboard.css';

const currentView = () => window.location.hash === '#incidents' ? 'incidents' : 'overview';

export default function Dashboard() {
  const [view, setView] = useState(currentView);
  const isOverview = view === 'overview';

  useEffect(() => {
    const onHashChange = () => {
      setView(currentView());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const {
    incidents,
    filteredIncidents,
    loading,
    error,
    filters,
    fetchIncidents,
    createIncident,
    updateIncident,
    deleteIncident,
    updateFilters,
    clearFilters
  } = useIncidents();

  const [notice, setNotice] = useState(null);
  const showToast = (message, type) => setNotice({ message, type });

  const [editingIncident, setEditingIncident] = useState(null);
  const [creatingIncident, setCreatingIncident] = useState(false);
  const [deletingIncident, setDeletingIncident] = useState(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [deleteConfirming, setDeleteConfirming] = useState(false);

  const hasActiveFilters = filters.search || filters.severity || filters.status;

  const handleCreate = async (data) => {
    setNotice(null);
    setFormSubmitting(true);
    try {
      await createIncident(data);
      showToast('Incident created successfully', 'success');
      setCreatingIncident(false);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleEdit = async (data) => {
    setNotice(null);
    setFormSubmitting(true);
    try {
      await updateIncident(editingIncident._id, data);
      showToast('Incident updated successfully', 'success');
      setEditingIncident(null);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingIncident) return;
    setNotice(null);
    setDeleteConfirming(true);
    try {
      await deleteIncident(deletingIncident._id);
      showToast('Incident deleted successfully', 'success');
      setDeletingIncident(null);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleteConfirming(false);
    }
  };

  const openCreate = () => { setNotice(null); setCreatingIncident(true); };
  const openEdit = (incident) => { setNotice(null); setEditingIncident(incident); };
  const openDelete = (incident) => { setNotice(null); setDeletingIncident(incident); };

  return (
    <div className="dashboard">


      <aside className="workspace-rail">
        <a className="brand" href="#overview"><span className="brand-mark"><Activity size={23} /></span><span>CloudPulse<small>Incident management</small></span></a>
        <nav aria-label="Workspace navigation">
          <a href="#overview" aria-current={isOverview ? 'page' : undefined}><LayoutDashboard size={18} /> Overview</a>
          <a href="#incidents" aria-current={!isOverview ? 'page' : undefined}><List size={18} /> Incidents</a>
        </nav>
        <div className="rail-footer"><span className={'connection-dot ' + (error ? 'offline' : loading ? 'pending' : '')} />{loading ? 'Loading incidents' : error ? 'API unavailable' : 'API connected'}</div>
      </aside>
      <main className="workspace-main">
        <header className="dashboard-header">
          <div className="header-content">
            <h1>{isOverview ? 'Incident overview' : 'Incidents'}</h1>
            <p className="subtitle">{isOverview ? 'Monitor, prioritize and resolve service incidents.' : 'Search, update and manage all reported service incidents.'}</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-ghost" onClick={fetchIncidents} disabled={loading} aria-label="Refresh incidents"><RefreshCw size={16} className={loading ? 'spin' : ''} /> Refresh</button>
            <button className="btn btn-primary" onClick={openCreate} disabled={loading || !!error}><Plus size={18} /> New incident</button>
          </div>
        </header>

        {notice && (
          <div className={'notice ' + notice.type} role="status">
            <span>{notice.type === 'success' ? <CheckCircle size={17} /> : <AlertCircle size={17} />}{notice.message}</span>
            <button className="btn btn-ghost btn-sm" onClick={() => setNotice(null)}>Dismiss</button>
          </div>
        )}
        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button className="btn btn-ghost btn-sm" onClick={fetchIncidents}><RefreshCw size={16} /> Retry</button>
          </div>
        )}
        {isOverview && !loading && !error && <>
          <SummaryCards incidents={incidents} />
          <SeverityChart incidents={incidents} />
        </>}
        <section className="table-section" aria-label={isOverview ? "Recent incidents" : "Incident register"}>
          <div className="table-heading">
            <div><h2>{isOverview ? 'Recent incidents' : 'Incident register'}</h2><p>{isOverview ? 'Latest reported service issues' : 'Review and manage reported service issues.'}</p></div>
            {isOverview ? <a className="view-all" href="#incidents">View all incidents <ArrowRight size={15} /></a> : !loading && !error && <span className="result-count">{filteredIncidents.length} of {incidents.length} incidents</span>}
          </div>
          {!isOverview && <FiltersBar filters={filters} onFiltersChange={updateFilters} onClearFilters={clearFilters} hasActiveFilters={hasActiveFilters} />}
          <IncidentTable
            incidents={error ? [] : isOverview ? incidents.slice(0, 5) : filteredIncidents}
            onEdit={openEdit}
            onDelete={openDelete}
            loading={loading}
            emptyMessage={error ? 'Unable to load incidents.' : !isOverview && hasActiveFilters ? 'No incidents match your filters.' : 'No incidents recorded yet.'}
            emptyAction={!error && (isOverview || !hasActiveFilters) ? openCreate : undefined}
            clearAction={!error && !isOverview && hasActiveFilters ? clearFilters : undefined}
          />
        </section>
      </main>

      {creatingIncident && (
        <IncidentForm
          onSubmit={handleCreate}
          onClose={() => setCreatingIncident(false)}
          error={notice?.type === "error" ? notice.message : ""}
          submitting={formSubmitting}
        />
      )}

      {editingIncident && (
        <IncidentForm
          incident={editingIncident}
          onSubmit={handleEdit}
          onClose={() => setEditingIncident(null)}
          error={notice?.type === "error" ? notice.message : ""}
          submitting={formSubmitting}
        />
      )}

      {deletingIncident && (
        <DeleteConfirmModal
          incident={deletingIncident}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingIncident(null)}
          error={notice?.type === "error" ? notice.message : ""}
          loading={deleteConfirming}
        />
      )}
    </div>
  );
}
