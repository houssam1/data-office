// Mini-dashboard avec graphiques recharts
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell
} from 'recharts';
import { pipelineChartData, sourceDistributionData } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { theme } = useTheme();
  const textColor = theme === 'dark' ? '#94A3B8' : '#475569';
  const gridColor = theme === 'dark' ? '#334155' : '#E2E8F0';

  return (
    <section id="dashboard" className="section dashboard-section">
      <div className="container">
        <h2 className="section-title">Dashboard Opérationnel</h2>
        <p className="section-subtitle">Suivi en temps réel de notre infrastructure data</p>

        <div className="dashboard-grid">
          {/* Graphique en barres - Exécutions de pipelines */}
          <div className="dashboard-card">
            <div className="dashboard-card__header">
              <BarChart3 size={20} />
              <h3>Exécutions de pipelines par mois</h3>
            </div>
            <div className="dashboard-card__chart">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={pipelineChartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="mois" tick={{ fill: textColor, fontSize: 12 }} />
                  <YAxis tick={{ fill: textColor, fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                      border: `1px solid ${gridColor}`,
                      borderRadius: '8px',
                      color: theme === 'dark' ? '#F1F5F9' : '#0F172A'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="succes" name="Succès" fill="#2563EB" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="echecs" name="Échecs" fill="#DC2626" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Graphique camembert - Distribution des sources */}
          <div className="dashboard-card">
            <div className="dashboard-card__header">
              <PieChartIcon size={20} />
              <h3>Répartition des sources de données</h3>
            </div>
            <div className="dashboard-card__chart">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={sourceDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, value }) => `${name} (${value}%)`}
                  >
                    {sourceDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                      border: `1px solid ${gridColor}`,
                      borderRadius: '8px',
                      color: theme === 'dark' ? '#F1F5F9' : '#0F172A'
                    }}
                    formatter={(value) => [`${value}%`, 'Part']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
