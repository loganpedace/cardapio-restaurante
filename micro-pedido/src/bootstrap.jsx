import React from 'react';
import ReactDOM from 'react-dom/client';
import PedidoApp from './PedidoApp';

// Permite testar o micro Pedido sozinho, sem o container,
// acessando http://localhost:3002
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<PedidoApp />);
