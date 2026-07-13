import React, { Suspense, lazy } from 'react';
import './App.css';

// Importação dinâmica dos micro frontends remotos via Module Federation.
// "cardapio" e "pedido" são os nomes definidos em cada webpack.config.js remoto.
const CardapioApp = lazy(() => import('cardapio/CardapioApp'));
const PedidoApp = lazy(() => import('pedido/PedidoApp'));

export default function App() {
  return (
    <div className="container-app">
      <header className="container-header">
        <h1>🍽️ Cardápio do Restaurante</h1>
      </header>
      <main className="container-main">
        <Suspense fallback={<p>Carregando cardápio...</p>}>
          <CardapioApp />
        </Suspense>
        <Suspense fallback={<p>Carregando pedido...</p>}>
          <PedidoApp />
        </Suspense>
      </main>
    </div>
  );
}
