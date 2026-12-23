import { useState, useEffect, useCallback } from 'react';
import { incidentsApi } from '../api/incidents';

const emptyFilters = { search: '', severity: '', status: '' };

export function useIncidents() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(emptyFilters);

  const fetchIncidents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await incidentsApi.getAll();
      setIncidents(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    incidentsApi.getAll().then(
      (result) => { if (active) setIncidents(result.data); },
      (err) => { if (active) setError(err.message); }
    ).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const createIncident = async (data) => {
    const response = await incidentsApi.create(data);
    setIncidents((prev) => [response.data, ...prev]);
  };
  const updateIncident = async (id, data) => {
    const response = await incidentsApi.update(id, data);
    setIncidents((prev) => prev.map((i) => i._id === id ? response.data : i));
  };
  const deleteIncident = async (id) => {
    await incidentsApi.delete(id);
    setIncidents((prev) => prev.filter((i) => i._id !== id));
  };

  const search = filters.search.trim().toLowerCase();
  const filteredIncidents = incidents.filter((incident) =>
    (!filters.severity || incident.severity === filters.severity) &&
    (!filters.status || incident.status === filters.status) &&
    (!search || [incident.title, incident.description, incident.service]
      .some((value) => value.toLowerCase().includes(search)))
  );

  return {
    incidents, filteredIncidents, loading, error, filters, fetchIncidents,
    createIncident, updateIncident, deleteIncident,
    updateFilters: (next) => setFilters((prev) => ({ ...prev, ...next })),
    clearFilters: () => setFilters(emptyFilters)
  };
}

