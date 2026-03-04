import React from 'react';
import { useNavigate } from 'react-router-dom';
import CityWidget from '../components/CityWidget';
import WorldMap from '../components/WorldMap';
import { cities, actionItemsCount } from '../data/mockData';
import { widgetAlignment } from '../config/widgetConfig';
import './LandingPage.css';

export default function LandingPage() {
  const navigate = useNavigate();
  const alignment = widgetAlignment;
  const showWidgetScroll = cities.length > 6;

  return (
    <div className={`landing page-alignment-${alignment}`}>
      <header className="landing-header">
        <div className="nav-left">
          <button type="button" className="nav-menu" aria-label="Menu">
            <span className="nav-menu-bar" />
            <span className="nav-menu-bar" />
            <span className="nav-menu-bar" />
          </button>
          <span className="nav-brand">Webapp</span>
          <button
            type="button"
            className="nav-stack-dashboard"
            onClick={() => navigate('/details')}
          >
            Stack Dashboard
          </button>
        </div>
        <div className="nav-right">
          <span className="nav-icon" aria-hidden>🌐</span>
          <span className="nav-icon" aria-hidden>👤</span>
          <span className="nav-user">user</span>
        </div>
      </header>

      <main className="landing-main">
        <section className="greeting-section">
          <h1 className="greeting">Hello User,</h1>
          <div className="action-badge">
            <span className="action-badge-icon" aria-hidden>ℹ</span>
            <span>There are {actionItemsCount} to action items.</span>
          </div>
        </section>

        <div className="content-layout">
          {alignment === 'top' && (
            <div className={`widgets-wrap ${showWidgetScroll ? 'widgets-scroll' : ''}`}>
              <div className="widgets-inner">
                {cities.map((city) => (
                  <CityWidget key={city.id} city={city} />
                ))}
              </div>
            </div>
          )}
          {alignment === 'left' && (
            <div className={`widgets-wrap widgets-vertical ${showWidgetScroll ? 'widgets-scroll' : ''}`}>
              <div className="widgets-inner">
                {cities.map((city) => (
                  <CityWidget key={city.id} city={city} />
                ))}
              </div>
            </div>
          )}

          <div className="map-wrap">
            <WorldMap />
          </div>

          {alignment === 'bottom' && (
            <div className={`widgets-wrap ${showWidgetScroll ? 'widgets-scroll' : ''}`}>
              <div className="widgets-inner">
                {cities.map((city) => (
                  <CityWidget key={city.id} city={city} />
                ))}
              </div>
            </div>
          )}
          {alignment === 'right' && (
            <div className={`widgets-wrap widgets-vertical ${showWidgetScroll ? 'widgets-scroll' : ''}`}>
              <div className="widgets-inner">
                {cities.map((city) => (
                  <CityWidget key={city.id} city={city} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
