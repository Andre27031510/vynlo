import React from 'react';
import Solutions from '../../components/landing/Solutions';
import Pricing from '../../components/landing/Pricing';

const Home: React.FC = () => {
  return (
    <div>
      <header style={{ padding: '3rem 1rem', textAlign: 'center' }}>
        <h1>Vynlo Taste</h1>
        <p>Plataforma completa para gestão de restaurantes</p>
        <div style={{ marginTop: '1rem' }}>
          <a href="#solutions" style={{ marginRight: '1rem' }}>Ver Soluções</a>
          <a href="#pricing">Ver Preços</a>
        </div>
      </header>

      <Solutions />
      <Pricing />
    </div>
  );
};

export default Home;
