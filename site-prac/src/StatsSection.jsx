import React from 'react';

const StatsSection = () => (
  <section className="stats-section" style={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '4rem 2rem',
    textAlign: 'center'
  }}>
    <div className="container" style={{maxWidth: '1200px', margin: '0 auto'}}>
      <div className="stats-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '2rem'
      }}>
        <div className="stat" style={{
          textAlign: 'center'
        }}>
          <div className="stat-number" style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>500+</div>
          <div className="stat-label" style={{
            fontSize: '1.2rem',
            opacity: 0.9
          }}>Репетиторов</div>
        </div>
        <div className="stat">
          <div className="stat-number" style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>10000+</div>
          <div className="stat-label" style={{
            fontSize: '1.2rem',
            opacity: 0.9
          }}>Учеников</div>
        </div>
        <div className="stat">
          <div className="stat-number" style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>4.9</div>
          <div className="stat-label" style={{
            fontSize: '1.2rem',
            opacity: 0.9
          }}>⭐ Средний рейтинг</div>
        </div>
      </div>
    </div>
  </section>
);

export default StatsSection;

