import React, { useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
  Marker,
} from 'react-simple-maps';
import { mapCities } from '../data/mockData';
import './WorldMap.css';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

function WorldMap() {
  const [center] = useState([0, 20]);
  const [hoveredCity, setHoveredCity] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e, city) => {
    setHoveredCity(city);
    setTooltipPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseLeave = () => setHoveredCity(null);

  const formatMetric = (city) =>
    `${city.forecastValue}${city.forecastUnit} · ${city.forecastPercent}%`;

  return (
    <div className="world-map-container">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 147 }}
        className="world-map-svg"
      >
        <ZoomableGroup center={center} zoom={1.2} minZoom={0.8} maxZoom={8}>
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#0f172a"
                  stroke="#1e3a5f"
                  strokeWidth={0.4}
                  style={{ outline: 'none' }}
                />
              ))
            }
          </Geographies>
          {mapCities.map((city, i) => (
            <Marker key={city.id} coordinates={city.coordinates}>
              <g
                onMouseMove={(e) => handleMouseMove(e, city)}
                onMouseLeave={handleMouseLeave}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  r={6}
                  fill="transparent"
                  stroke={i % 2 === 0 ? '#22c55e' : '#ef4444'}
                  strokeWidth={2}
                />
                <circle r={2} fill={i % 2 === 0 ? '#22c55e' : '#ef4444'} />
              </g>
            </Marker>
          ))}
        </ZoomableGroup>
      </ComposableMap>
      {hoveredCity && (
        <div
          className="map-tooltip"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
        >
          <div className="map-tooltip-name">{hoveredCity.name}</div>
          <div className="map-tooltip-metrics">{formatMetric(hoveredCity)}</div>
        </div>
      )}
    </div>
  );
}

export default WorldMap;
