// src/components/layout/Navbar.tsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(15,23,42,0.9)', backdropFilter: 'blur(6px)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff', fontWeight: 800 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(90deg, #2563eb, #7c3aed)', display: 'grid', placeItems: 'center' }}>V</div>
          <span>Vynlo Tech</span>
        </Link>
        <ul style={{ display: 'flex', gap: 16, listStyle: 'none' }}>
          <li><a href="#solutions" style={{ color: '#e5e7eb' }}>Soluções</a></li>
          <li><a href="#contact" style={{ color: '#e5e7eb' }}>Contato</a></li>
          <li><Link to="/login" style={{ color: '#e5e7eb' }}>Área do Cliente</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;