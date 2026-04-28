// Section des chiffres clés avec animation de compteur
import { kpiData } from '../../data/mockData';
import { useKPIAnimation } from '../../hooks/useKPIAnimation';
import { GitBranch, ShieldCheck, Database } from 'lucide-react';
import './KPISection.css';

// Map des icônes lucide
const iconMap = {
  GitBranch: GitBranch,
  ShieldCheck: ShieldCheck,
  Database: Database
};

function KPICard({ kpi }) {
  const { currentValue, ref } = useKPIAnimation(kpi.value, 2000);
  const Icon = iconMap[kpi.icon];

  return (
    <div className="kpi-card" ref={ref}>
      <div className="kpi-card__icon">
        {Icon && <Icon size={28} />}
      </div>
      <div className="kpi-card__value">
        {kpi.id === 1 && kpi.suffix === '+' ? '' : ''}{currentValue}{kpi.suffix === '+' ? '+' : kpi.suffix}
      </div>
      <div className="kpi-card__label">{kpi.label}</div>
      <div className="kpi-card__description">{kpi.description}</div>
    </div>
  );
}

export default function KPISection() {
  return (
    <section id="kpi" className="section kpi-section">
      <div className="container">
        <h2 className="section-title">Chiffres clés</h2>
        <p className="section-subtitle">L'impact mesurable de notre Data Office</p>
        <div className="kpi-grid">
          {kpiData.map(kpi => (
            <KPICard key={kpi.id} kpi={kpi} />
          ))}
        </div>
      </div>
    </section>
  );
}
