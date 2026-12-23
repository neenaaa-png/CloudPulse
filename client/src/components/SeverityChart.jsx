import './SeverityChart.css';

const severity = [['Critical','#df4455'],['High','#e77c37'],['Medium','#d8a02e'],['Low','#2b9c86']];
const statuses = [['Open','#e6a23a'],['Investigating','#5279df'],['Resolved','#29a58b']];

export default function SeverityChart({ incidents }) {
  const total = incidents.length;
  const groups = severity.map(([label,color]) => ({label,color,count:incidents.filter(i=>i.severity===label).length}));
  const lifecycle = statuses.map(([label,color]) => ({label,color,count:incidents.filter(i=>i.status===label).length}));
  let start = 0;
  const segments = lifecycle.map(({color,count}) => {
    const end = start + (total ? count / total * 100 : 0);
    const segment = `${color} ${start}% ${end}%`;
    start = end;
    return segment;
  });
  const resolved = lifecycle[2].count;
  const background = total ? `conic-gradient(${segments.join(',')})` : '#e6ebf2';
  return <section className="overview-grid" aria-label="Incident analytics">
    <article className="chart-container">
      <div className="chart-header"><h2>Severity breakdown</h2><span>All incidents</span></div>
      <div className="severity-bars">
        {groups.map(({label,color,count})=><div className="severity-row" key={label}>
          <span className="severity-label"><i style={{background:color}} />{label}</span>
          <div className="bar-track"><div style={{width:total ? `${count/total*100}%` : '0%',background:color}} /></div>
          <strong>{count}</strong>
        </div>)}
      </div>
    </article>
    <article className="chart-container status-chart">
      <div className="chart-header"><h2>Incident lifecycle</h2><span>Current status</span></div>
      <div className="lifecycle-body">
        <div className="donut" style={{background}} role="img" aria-label={`${resolved} of ${total} incidents resolved`}><div><strong>{total ? Math.round(resolved/total*100) : 0}%</strong><small>Resolved</small></div></div>
        <div className="lifecycle-legend">{lifecycle.map(({label,color,count})=><div key={label}><span><i style={{background:color}} />{label}</span><strong>{count}</strong></div>)}</div>
      </div>
    </article>
  </section>;
}
