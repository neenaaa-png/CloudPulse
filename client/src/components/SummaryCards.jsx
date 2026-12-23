import { FileText, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import './SummaryCards.css';

export default function SummaryCards({ incidents }) {
  const resolved = incidents.filter(i => i.status === 'Resolved').length;
  const active = incidents.filter(i => i.status !== 'Resolved').length;
  const critical = incidents.filter(i => i.severity === 'Critical' && i.status !== 'Resolved').length;
  const stats = [
    { label: 'Total incidents', value: incidents.length, icon: FileText, tone: 'blue', detail: 'All reported incidents' },
    { label: 'Active incidents', value: active, icon: Clock, tone: 'amber', detail: 'Open or investigating' },
    { label: 'Critical active', value: critical, icon: AlertTriangle, tone: 'red', detail: 'Critical and unresolved' },
    { label: 'Resolved', value: resolved, icon: CheckCircle, tone: 'green', detail: 'Successfully closed' },
  ];
  return <section className="summary-grid" aria-label="Incident summary">
    {stats.map(({label, value, icon: Icon, tone, detail}) => <article key={label} className={'summary-card tone-' + tone}>
      <div className="stat-top"><span>{label}</span><span className="card-icon"><Icon size={19} /></span></div>
      <strong className="card-value">{value}</strong>
      <span className="stat-detail">{detail}</span>
    </article>)}
  </section>;
}
