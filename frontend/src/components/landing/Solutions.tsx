// src/components/landing/Solutions.tsx
import React from 'react';

type SolutionCardProps = {
  title: string;
  highlight: string;
  description: string;
  features: string[];
  accentClass: string; // color accent class for the badge
};

const SolutionCard: React.FC<SolutionCardProps> = ({
  title,
  highlight,
  description,
  features,
  accentClass,
}) => {
  return (
    <div className="solution-card card">
      <div className={`badge ${accentClass}`}>{highlight}</div>
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description}</p>
      <ul className="card-list">
        {features.map((feature) => (
          <li key={feature} className="card-list-item">{feature}</li>
        ))}
      </ul>
      <div className="card-actions">
        <button className="btn btn-primary">Saber mais</button>
        <button className="btn btn-outline">Baixar PDF</button>
      </div>
    </div>
  );
};

const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="section section-light">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Soluções Especializadas</span>
          <h2 className="section-title">
            Para cada tipo de <span className="grad">estabelecimento</span>
          </h2>
          <p className="section-subtitle">
            Funcionalidades sob medida para cada segmento gastronômico, com foco em performance e operação real.
          </p>
        </div>

        <div className="grid-2">
          <SolutionCard
            title="Restaurantes Gourmet"
            highlight="+45%"
            description="Gestão completa para operações sofisticadas com controle de ingredientes premium e custos detalhados."
            features={[
              'Controle de Ingredientes Premium',
              'Análise de Margem por Prato',
              'Gestão de Sommeliers',
            ]}
            accentClass="accent-amber"
          />

          <SolutionCard
            title="Pizzarias e Fast Food"
            highlight="+60%"
            description="Otimizado para alta rotatividade: pedidos ultra-rápidos e integração completa com delivery."
            features={[
              'Pedidos Ultra-Rápidos',
              'Integração Total Delivery',
              'Controle de Tempo de Preparação',
            ]}
            accentClass="accent-red"
          />

          <SolutionCard
            title="Cafeterias e Bistrôs"
            highlight="+35%"
            description="Perfeito para ambientes aconchegantes com fidelidade e produtos artesanais."
            features={[
              'Programa de Fidelidade',
              'Controle de Produtos Artesanais',
              'Ambiente Personalizado',
            ]}
            accentClass="accent-emerald"
          />

          <SolutionCard
            title="Redes e Franquias"
            highlight="+75%"
            description="Solução empresarial para múltiplas unidades com dashboard centralizado e relatórios consolidados."
            features={[
              'Painel Multi-Unidades',
              'Relatórios Consolidados',
              'Gestão Centralizada',
            ]}
            accentClass="accent-blue"
          />
        </div>
      </div>
    </section>
  );
};

export default Solutions;

