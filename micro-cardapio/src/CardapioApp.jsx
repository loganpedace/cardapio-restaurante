import React from 'react';
import { pratos } from './pratos';
import './CardapioApp.css';

// Componente reaproveitável: representa um card de prato individual
function PratoCard({ prato, onAdicionar }) {
  return (
    <div className="prato-card">
      <h3>{prato.nome}</h3>
      <p>{prato.descricao}</p>
      <div className="prato-rodape">
        <span className="prato-preco">R$ {prato.preco.toFixed(2)}</span>
        <button onClick={() => onAdicionar(prato)}>Adicionar ao pedido</button>
      </div>
    </div>
  );
}

// Componente principal exposto via Module Federation
export default function CardapioApp() {
  // Comunicação entre micro frontends: dispara um evento customizado
  // no objeto global "window". Qualquer outro micro (ex: Pedido) pode
  // escutar esse evento com window.addEventListener.
  function handleAdicionar(prato) {
    window.dispatchEvent(new CustomEvent('adicionar-item', { detail: prato }));
  }

  return (
    <section className="cardapio-app">
      <h2>Cardápio</h2>
      <div className="cardapio-lista">
        {pratos.map((prato) => (
          <PratoCard key={prato.id} prato={prato} onAdicionar={handleAdicionar} />
        ))}
      </div>
    </section>
  );
}
