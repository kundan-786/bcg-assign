import React from 'react';
import './CityWidget.css';
import { useNavigate } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const formatValue = (value, unit) => {
  if (unit === 'T') return `$${value}${unit}`;
  return `${value}${unit}`;
};

const MiniChart = ({ data, color, valueFormatter, showBullet }) => {
  const displayData = data.map((v, i) => ({ value: v, index: i }));

  return (
    <ResponsiveContainer width="100%" height={36}>
      <LineChart
        data={displayData}
        margin={{ top: 4, right: 4, left: 4, bottom: 0 }}
      >
        <XAxis dataKey="index" hide />
        <YAxis hide domain={['auto', 'auto']} />
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const idx = payload[0].payload.index;
            const val = payload[0].value;
            return (
              <div className="chart-tooltip-bullet">
                <span className="chart-tooltip-label">Period {idx + 1}</span>
                <span className="chart-tooltip-value">{valueFormatter(val)}</span>
              </div>
            );
          }}
          cursor={false}
          position={{ y: 0 }}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={1.5}
          dot={false}
          activeDot={showBullet ? { r: 4, fill: color, stroke: '#fff', strokeWidth: 1 } : false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default function CityWidget({ city }) {
  const navigate = useNavigate();
  const trendUp = city.trend === 'up';
  const trendColor = trendUp ? '#22c55e' : '#ef4444';
  const TrendIcon = () => (
    <span style={{ color: trendColor, fontSize: 12 }}>{trendUp ? '▲' : '▼'}</span>
  );

  const handleClick = () => {
    navigate(`/details/${city.id}`, { state: { city } });
  };

  return (
    <article
      className="city-widget"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      aria-label={`View details for ${city.name}`}
    >
      <h3 className="city-widget-title">{city.name}</h3>
      <div className="city-widget-metrics">
        <div className="metric-block">
          <span className="metric-label">Forecast</span>
          <div className="metric-value-row">
            <span className="metric-value">
              {formatValue(city.forecastValue, city.forecastUnit)}
            </span>
            <TrendIcon />
          </div>
          <div className="mini-chart-wrap">
            <MiniChart
              data={city.chartData}
              color="#38bdf8"
              valueFormatter={(v) => formatValue(v, city.forecastUnit)}
              showBullet
            />
          </div>
        </div>
        <div className="metric-block">
          <span className="metric-label">Forecast</span>
          <div className="metric-value-row">
            <span className="metric-value percent">{city.forecastPercent}%</span>
            <TrendIcon />
          </div>
          <div className="mini-chart-wrap">
            <MiniChart
              data={city.chartDataPercent}
              color="#a78bfa"
              valueFormatter={(v) => `${v}%`}
              showBullet={false}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
