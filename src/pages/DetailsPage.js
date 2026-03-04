import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import {
  stacks,
  STACK_CATEGORIES,
  ALL_QUARTERS,
} from '../data/mockData';
import './DetailsPage.css';

const CHART_LINES = [
  { key: 'consumption', label: 'Consumption', color: '#3b82f6', strokeDasharray: null },
  { key: 'aiForecast', label: 'AI Forecast', color: '#22c55e', strokeDasharray: '4 4' },
  { key: 'finalForecast', label: 'Final Forecast', color: '#eab308', strokeDasharray: null },
  { key: 'prevQuarterFinalForecast', label: 'Previous Quarter Final Forecast', color: '#e2e8f0', strokeDasharray: '4 4' },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length || !label) return null;
  return (
    <div className="details-chart-tooltip">
      <div className="details-chart-tooltip-quarter">{label}</div>
      {payload.map((p) => (
        p.value != null && (
          <div key={p.dataKey} className="details-chart-tooltip-row" style={{ color: p.color }}>
            <span>{p.name}:</span>
            <span>{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</span>
          </div>
        )
      ))}
    </div>
  );
}

export default function DetailsPage() {
  const { stackId: routeStackId } = useParams();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('BACKLOG');
  const [lineVisibility, setLineVisibility] = useState({
    consumption: true,
    aiForecast: true,
    finalForecast: true,
    prevQuarterFinalForecast: false,
  });
  const [specialRequirements, setSpecialRequirements] = useState(false);
  const [showConfidenceInterval, setShowConfidenceInterval] = useState(false);

  const selectedStack = useMemo(() => {
    const byRoute = routeStackId ? stacks.find((s) => s.id === routeStackId || s.stackId === routeStackId) : null;
    return byRoute || stacks[0];
  }, [routeStackId]);

  const filteredStacks = useMemo(
    () => stacks.filter((s) => (s.category === selectedCategory || selectedCategory === 'ALL')),
    [selectedCategory]
  );

  const chartData = useMemo(() => {
    return (selectedStack?.chartData || []).map((d) => ({
      ...d,
      consumption: d.consumption != null ? d.consumption : undefined,
      aiForecast: d.aiForecast != null ? d.aiForecast : undefined,
      finalForecast: d.finalForecast != null ? d.finalForecast : undefined,
      prevQuarterFinalForecast: d.prevQuarterFinalForecast != null ? d.prevQuarterFinalForecast : undefined,
    }));
  }, [selectedStack]);

  const toggleLine = (key) => {
    setLineVisibility((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleBack = () => navigate('/');
  const handleSelectStack = (stack) => navigate(`/details/${stack.id}`, { replace: true });

  return (
    <div className="details-page">
      <aside className={`details-sidebar ${sidebarCollapsed ? 'details-sidebar--collapsed' : ''}`}>
        <div className="details-sidebar-header">
          <button
            type="button"
            className="details-sidebar-back"
            onClick={handleBack}
            aria-label="Back to landing page"
          >
            ←
          </button>
          {!sidebarCollapsed && (
            <>
              <span className="details-sidebar-title">Sample Stack</span>
              <button
                type="button"
                className="details-sidebar-toggle"
                onClick={() => setSidebarCollapsed(true)}
                aria-label="Collapse sidebar"
              >
                →
              </button>
            </>
          )}
        </div>
        {!sidebarCollapsed && (
          <>
            <nav className="details-sidebar-nav">
              {STACK_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`details-sidebar-nav-btn ${selectedCategory === cat.id ? 'details-sidebar-nav-btn--active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label} ({cat.count})
                </button>
              ))}
            </nav>
            <div className="details-sidebar-filter-wrap">
              <button type="button" className="details-sidebar-filter">
                Filter
              </button>
            </div>
            <div className="details-sidebar-cards">
              {filteredStacks.map((stack) => (
                <button
                  key={stack.id}
                  type="button"
                  className={`details-stack-card ${selectedStack?.id === stack.id ? 'details-stack-card--selected' : ''}`}
                  onClick={() => handleSelectStack(stack)}
                >
                  <span className="details-stack-card-check" aria-hidden />
                  <div className="details-stack-card-tags">
                    {stack.tags.map((tag) => (
                      <span key={tag} className="details-stack-card-tag">{tag}</span>
                    ))}
                  </div>
                  <span className="details-stack-card-name">{stack.name}</span>
                  <span className="details-stack-card-doc" aria-hidden>📄</span>
                </button>
              ))}
            </div>
          </>
        )}
        {sidebarCollapsed && (
          <button
            type="button"
            className="details-sidebar-expand"
            onClick={() => setSidebarCollapsed(false)}
            aria-label="Expand sidebar"
          >
            ⋯
          </button>
        )}
      </aside>

      <div className="details-main-wrap">
        <header className="details-content-header">
          <div className="details-content-header-top">
            <span className="details-content-stack-name">Sample Stack</span>
            <span className="details-content-stack-id">Stack Id: {selectedStack?.stackId ?? '—'}</span>
          </div>
          <div className="details-content-header-badges">
            <span className="details-badge">FORECAST {selectedStack?.forecastPercent ?? 0}%</span>
          </div>
          <div className="details-content-header-controls">
            <div className="details-control-group">
              <span className="details-control-label">SPECIAL REQUIREMENTS</span>
              <label className="details-toggle">
                <input
                  type="checkbox"
                  checked={specialRequirements}
                  onChange={(e) => setSpecialRequirements(e.target.checked)}
                />
                <span className="details-toggle-slider" />
              </label>
            </div>
            <select className="details-select" aria-label="Include">
              <option>INCLUDE</option>
            </select>
            <select className="details-select" aria-label="Forecast Horizon">
              <option>Forecast Horizon</option>
            </select>
            <select className="details-select" aria-label="Latest Issue">
              <option>Latest Issue</option>
            </select>
            <label className="details-checkbox">
              <input
                type="checkbox"
                checked={showConfidenceInterval}
                onChange={(e) => setShowConfidenceInterval(e.target.checked)}
              />
              SHOW CONFIDENCE INTERVAL
            </label>
          </div>
        </header>

        <section className="details-chart-section">
          <div className="details-chart-legend">
            {CHART_LINES.map((line) => (
              <label key={line.key} className="details-legend-item">
                <input
                  type="checkbox"
                  checked={lineVisibility[line.key]}
                  onChange={() => toggleLine(line.key)}
                />
                <span
                  className="details-legend-color"
                  style={{
                    background: line.color,
                    borderStyle: line.strokeDasharray ? 'dashed' : 'solid',
                  }}
                />
                <span className="details-legend-label">{line.label}</span>
              </label>
            ))}
          </div>
          <div className="details-chart-container details-chart-container--segmented">
            <div className="details-chart-segment-label details-chart-segment-label--historical">
              HISTORICAL
            </div>
            <div className="details-chart-segment-label details-chart-segment-label--forecast">
              FORECAST
            </div>
            <ResponsiveContainer width="100%" height={380}>
              <ComposedChart
                data={chartData}
                margin={{ top: 12, right: 24, left: 12, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis
                  dataKey="quarter"
                  stroke="#94a3b8"
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  axisLine={{ stroke: '#475569' }}
                />
                <YAxis
                  label={{ value: 'CONSUMPTION (FT, THOUSANDS)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }}
                  stroke="#94a3b8"
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  axisLine={{ stroke: '#475569' }}
                  domain={[0, 'auto']}
                  tickFormatter={(v) => v}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#475569' }} />
                {chartData.length > 6 && (
                  <ReferenceLine
                    x={chartData[6]?.quarter}
                    stroke="#64748b"
                    strokeDasharray="5 5"
                    strokeWidth={2}
                  />
                )}
                {lineVisibility.consumption && (
                  <Line
                    type="monotone"
                    dataKey="consumption"
                    name="Consumption"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                    connectNulls={false}
                  />
                )}
                {lineVisibility.aiForecast && (
                  <Line
                    type="monotone"
                    dataKey="aiForecast"
                    name="AI Forecast"
                    stroke="#22c55e"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={false}
                    connectNulls={false}
                  />
                )}
                {lineVisibility.finalForecast && (
                  <Line
                    type="monotone"
                    dataKey="finalForecast"
                    name="Final Forecast"
                    stroke="#eab308"
                    strokeWidth={2}
                    dot={false}
                    connectNulls={false}
                  />
                )}
                {lineVisibility.prevQuarterFinalForecast && (
                  <Line
                    type="monotone"
                    dataKey="prevQuarterFinalForecast"
                    name="Previous Quarter Final Forecast"
                    stroke="#e2e8f0"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={false}
                    connectNulls={false}
                  />
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="details-table-section">
          <div className="details-table-wrap">
            <table className="details-table">
              <thead>
                <tr>
                  <th className="details-table-th details-table-th--label" />
                  {ALL_QUARTERS.map((q) => (
                    <th key={q} className="details-table-th">{q}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(selectedStack?.tableRows || []).map((row) => (
                  <tr key={row.label}>
                    <td className="details-table-td details-table-td--label">{row.label}</td>
                    {row.values.map((val, i) => (
                      <td key={i} className="details-table-td">
                        {val.toLocaleString()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
