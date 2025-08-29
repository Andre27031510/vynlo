import React from 'react';

const HeroSection: React.FC = () => (
  <section id="home" style={{
    background: 'linear-gradient(135deg, #0f172a 0%, #111827 60%, #1f2937 100%)',
    color: '#fff',
    padding: '80px 0'
  }}>
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'center' }}>
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)',
            borderRadius: 999, padding: '10px 14px', marginBottom: 16
          }}>
            <span style={{ color: '#60a5fa', fontWeight: 700, fontSize: 14 }}>Vynlo Tech</span>
          </div>
          <h1 style={{ fontSize: 56, lineHeight: 1.05, marginBottom: 16 }}>Tecnologia para impulsionar seu negócio</h1>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: '#d1d5db', marginBottom: 28 }}>
            Soluções corporativas completas: ERP, automação, IA conversacional e plataformas verticais.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#solutions" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'linear-gradient(90deg, #2563eb, #7c3aed)', color: '#fff',
              padding: '14px 22px', borderRadius: 12, fontWeight: 700
            }}>Explorar Soluções</a>
            <a href="#contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              border: '2px solid #9ca3af', color: '#fff', padding: '14px 22px',
              borderRadius: 12, fontWeight: 700
            }}>Falar com Especialista</a>
          </div>
        </div>
        <div>
          <div style={{
            background: 'radial-gradient(1200px 400px at 100% 0%, rgba(96,165,250,0.2), transparent), linear-gradient(135deg, rgba(59,130,246,0.15), rgba(124,58,237,0.15))',
            border: '1px solid rgba(148,163,184,0.2)', borderRadius: 24, padding: 24
          }}>
            <img src="/hero-vynlo-tech.png" alt="Vynlo Tech" style={{ width: '100%', borderRadius: 16 }} />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const BannersSection: React.FC = () => (
  <section style={{ background: '#0b1220', color: '#e5e7eb', padding: '48px 0' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      {[{
        title: 'Vynlo Taste', desc: 'Gestão completa para restaurantes', href: '/login'
      }, {
        title: 'Vynlo Bot', desc: 'IA conversacional para atendimento e operações', href: '#'
      }, {
        title: 'Vynlo ERP', desc: 'ERP modular e escalável para PMEs', href: '#'
      }].map((item) => (
        <a key={item.title} href={item.href} style={{
          display: 'block', padding: 24, borderRadius: 16,
          background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(124,58,237,0.12))',
          border: '1px solid rgba(148,163,184,0.2)'
        }}>
          <div style={{ color: '#93c5fd', fontWeight: 700, marginBottom: 8 }}>{item.title}</div>
          <div style={{ color: '#e5e7eb' }}>{item.desc}</div>
        </a>
      ))}
    </div>
  </section>
);

const SolutionsGrid: React.FC = () => (
  <section id="solutions" style={{ background: '#f8fafc', padding: '80px 0' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h2 style={{ fontSize: 40, color: '#0f172a', marginBottom: 8 }}>Nossas Soluções</h2>
        <p style={{ color: '#475569' }}>Plataformas verticais da Vynlo Tech</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {[
          { title: 'Vynlo Taste', desc: 'Sistema para restaurantes', href: '#vynlo-taste' },
          { title: 'Vynlo Bot', desc: 'Assistente com IA', href: '#' },
          { title: 'Vynlo ERP', desc: 'ERP modular', href: '#' },
          { title: 'Vynlo Ekklesia', desc: 'Gestão eclesiástica', href: '#' },
          { title: 'Vynlo Barber', desc: 'Barbearias e salões', href: '#' },
          { title: 'Vynlo Pet', desc: 'Petshops e clínicas', href: '#' },
          { title: 'Vynlo Edu', desc: 'Educação e cursos', href: '#' },
          { title: 'Vynlo Field', desc: 'Field Service', href: '#' },
        ].map((card) => (
          <a key={card.title} href={card.href} style={{
            display: 'block', background: '#ffffff', border: '1px solid #e2e8f0',
            borderRadius: 16, padding: 20, transition: 'transform .25s ease, box-shadow .25s ease'
          }}
             onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 12px 24px rgba(15,23,42,0.08)'; }}
             onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none'; }}
          >
            <div style={{ color: '#1d4ed8', fontWeight: 800, marginBottom: 8 }}>{card.title}</div>
            <div style={{ color: '#334155' }}>{card.desc}</div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

const CTASection: React.FC = () => (
  <section id="contact" style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)', color: '#fff', padding: '64px 0' }}>
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
      <h3 style={{ fontSize: 32, marginBottom: 8 }}>Pronto para começar?</h3>
      <p style={{ color: '#cbd5e1', marginBottom: 24 }}>Fale com um especialista e receba uma proposta personalizada.</p>
      <a href="#" style={{
        display: 'inline-block', background: 'linear-gradient(90deg, #2563eb, #7c3aed)',
        color: '#fff', padding: '14px 22px', borderRadius: 12, fontWeight: 700
      }}>Agendar Demonstração</a>
    </div>
  </section>
);

const Home: React.FC = () => {
  return (
    <main>
      <HeroSection />
      <BannersSection />
      <SolutionsGrid />
      <CTASection />
    </main>
  );
};

export default Home;
