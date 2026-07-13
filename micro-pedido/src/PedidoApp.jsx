import React, { useEffect, useState } from 'react';
import './PedidoApp.css';

// Componente reaproveitável: representa uma linha de item no pedido
function ItemPedido({ item }) {
  return (
    <li className="item-pedido">
      <span>{item.nome}</span>
      <span>R$ {item.preco.toFixed(2)}</span>
    </li>
  );
}

// Componente principal exposto via Module Federation
export default function PedidoApp() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    // Comunicação entre micro frontends: escuta o evento customizado
    // disparado pelo micro Cardápio via window.dispatchEvent.
    function handleNovoItem(event) {
      setItens((itensAtuais) => [...itensAtuais, event.detail]);
    }

    window.addEventListener('adicionar-item', handleNovoItem);

    // Boa prática: remove o listener ao desmontar o componente
    return () => window.removeEventListener('adicionar-item', handleNovoItem);
  }, []);

  const total = itens.reduce((soma, item) => soma + item.preco, 0);

  return (
    <section className="pedido-app">
      <h2>Meu Pedido</h2>
      {itens.length === 0 ? (
        <p className="pedido-vazio">Nenhum item adicionado ainda.</p>
      ) : (
        <>
          <ul className="pedido-lista">
            {itens.map((item, index) => (
              <ItemPedido key={index} item={item} />
            ))}
          </ul>
          <strong className="pedido-total">Total: R$ {total.toFixed(2)}</strong>
        </>
      )}
    </section>
  );
}
