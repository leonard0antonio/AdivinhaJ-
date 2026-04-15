import React from 'react';
import AdivinheGame from './AdivinheGame/index'; // Importa o componente do jogo
import './index.css'; // Importa os estilos globais

function App() {
  return (
    // Renderiza o jogo na tela principal
    <main>
      <AdivinheGame />
    </main>
  );
}

export default App;