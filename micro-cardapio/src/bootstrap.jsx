import React from 'react';
import ReactDOM from 'react-dom/client';
import CardapioApp from './CardapioApp';

// Permite testar o micro Cardápio sozinho, sem o container,
// acessando http://localhost:3001
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CardapioApp />);
