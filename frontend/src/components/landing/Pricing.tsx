// src/components/landing/Pricing.tsx
import React from 'react';

type Plan = {
  name: string;
  price: string;
  note?: string;
  features: string[];
  highlight?: boolean;
};

const plans: Plan[] = [
  {
    name: 'Starter',
    price: 'R$ 0',
    note: 'Comece agora',
    features: [
      'Dashboard básico',
      'Cadastro de produtos',
      'Relatórios simples',
    ],
  },
  {
    name: 'Pro',
    price: 'R$ 199/mês',
    note: 'Mais vendido',
    features: [
      'Tudo do Starter',
      'Módulo de Delivery',
      'Relatórios avançados',
      'Integrações',
    ],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Sob consulta',
    note: 'Atendimento dedicado',
    features: [
      'SLA e suporte 24/7',
      'Recursos personalizados',
      'Onboarding gerenciado',
    ],
  },
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="section section-dark">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Planos e Preços</span>
          <h2 className="section-title">Transparente e escalável</h2>
          <p className="section-subtitle">Escolha o plano ideal para o seu momento</p>
        </div>

        <div className="grid-3">
          {plans.map((plan) => (
            <div key={plan.name} className={`plan-card ${plan.highlight ? 'plan-highlight' : ''}`}>
              <div className="plan-head">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">{plan.price}</div>
                {plan.note && <div className="plan-note">{plan.note}</div>}
              </div>
              <ul className="plan-features">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <button className="btn btn-primary w-full">Começar</button>
            </div>
          ))}
        </div>

        <div className="cta">
          <p>Fale com nossos especialistas e descubra qual plano é ideal para você</p>
          <div className="cta-actions">
            <button className="btn btn-light">Falar com Especialista</button>
            <button className="btn btn-outline">Ver Comparativo</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

