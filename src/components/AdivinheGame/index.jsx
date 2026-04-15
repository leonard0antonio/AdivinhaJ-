import React, { useState } from "react";
import "./styles.css"; // Importa os estilos específicos do jogo

// 1. Criamos uma lista de palavras fora do componente para não recriá-la em cada render
const listaDePalavras = [
  {
    palavra: "REACT",
    dica: "Biblioteca para criar interfaces Web com Javascript.",
  },
  {
    palavra: "COMPONENTES",
    dica: "Pedaços de interface reutilizáveis no React.",
  },
  {
    palavra: "JAVASCRIPT",
    dica: "A linguagem de programação que dá vida à Web.",
  },
  {
    palavra: "VIRTUALDOM",
    dica: "Conceito do React para atualizar a tela de forma rápida.",
  },
  {
    palavra: "ESTILIZAÇAO",
    dica: "Processo de dar visual bonito para o site.",
  },
  {
    palavra: "PROGRAMAÇAO",
    dica: "A arte de escrever códigos para computadores.",
  },
  { palavra: "HOOKS", dica: "Funções que permitem usar estado no React." },
];

const AdivinheGame = () => {
  // 2. Estado para armazenar o objeto da palavra atual (palavra + dica)
  const [jogoAtual, setJogoAtual] = useState(() => {
    // Sorteia uma palavra inicial ao carregar o componente
    return listaDePalavras[Math.floor(Math.random() * listaDePalavras.length)];
  });

  const [letrasUsadas, setLetrasUsadas] = useState([]);
  const [palpite, setPalpite] = useState("");

  // 3. Extraímos os dados do objeto atual para facilitar o uso no código
  const palavraSecreta = jogoAtual.palavra.toUpperCase();
  const dica = jogoAtual.dica;
  const maxTentativas = 10;

  // Lógica de erros e vitória
  const erros = letrasUsadas.filter(
    (letra) => !palavraSecreta.includes(letra),
  ).length;
  const tentativasRestantes = maxTentativas - erros;
  const isGameOver = tentativasRestantes <= 0;
  const isVictory = palavraSecreta
    .split("")
    .every((letra) => letrasUsadas.includes(letra));

  // --- Funções de controle ---

  const handleInputChange = (e) => {
    const valor = e.target.value.toUpperCase();
    if (/^[A-Z]*$/.test(valor)) {
      setPalpite(valor);
    }
  };

  const handleConfirmar = (e) => {
    e.preventDefault();
    if (!palpite || isGameOver || isVictory) return;

    if (!letrasUsadas.includes(palpite)) {
      setLetrasUsadas((prev) => [...prev, palpite]);
    }
    setPalpite("");
  };

  // 4. Função reset atualizada para sortear uma nova palavra
  const resetGame = () => {
    setLetrasUsadas([]);
    setPalpite("");
    // Sorteia uma nova palavra da lista
    const novaPalavra =
      listaDePalavras[Math.floor(Math.random() * listaDePalavras.length)];
    setJogoAtual(novaPalavra);
  };

  return (
    <div className="game-container">
      {/* Cabeçalho "ADIVINHE" */}
      <div className="title">
        {Array.from("ADIVINHE").map((letra, index) => (
          <span key={index}>{letra}</span>
        ))}
      </div>

      {/* Barra de Status */}
      <div className="status-bar">
        <span>
          <strong>{erros}</strong> de {maxTentativas} tentativas
        </span>
        <button
          className="reset-btn"
          onClick={resetGame}
          title="Reiniciar jogo"
        >
          ↻
        </button>
      </div>

      {/* Dica */}
      <div className="hint-box">
        <span>💡</span>
        <div>
          <strong>Dica</strong>
          <p>{dica}</p>
        </div>
      </div>

      {/* Palavra Oculta */}
      <div className="word-container">
        {palavraSecreta.split("").map((letra, index) => {
          const revelada = letrasUsadas.includes(letra) || isGameOver;
          return (
            <div
              key={index}
              className={`letter-box ${revelada ? "revealed" : ""}`}
            >
              {revelada ? letra : ""}
            </div>
          );
        })}
      </div>

      {/* Formulário de Palpite */}
      <div className="guess-section">
        <label>Palpite</label>
        <form className="input-group" onSubmit={handleConfirmar}>
          <input
            type="text"
            className="guess-input"
            maxLength={1}
            value={palpite}
            onChange={handleInputChange}
            disabled={isGameOver || isVictory}
            autoFocus
          />
          <button
            type="submit"
            className="confirm-btn"
            disabled={!palpite || isGameOver || isVictory}
          >
            Confirmar
          </button>
        </form>
      </div>

      {/* Lista de Letras Utilizadas */}
      <div className="used-letters-section">
        <p>Letras utilizadas</p>
        <div className="used-letters">
          {letrasUsadas.map((letra, index) => {
            const isCorrect = palavraSecreta.includes(letra);
            return (
              <div
                key={index}
                className={`used-letter ${isCorrect ? "correct" : "wrong"}`}
              >
                {letra}
              </div>
            );
          })}
        </div>
      </div>

      {/* Feedback de Fim de Jogo com Botão de Tentar Novamente */}
      {(isVictory || isGameOver) && (
        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
            padding: "20px",
            backgroundColor: "#f4f5f7",
            borderRadius: "8px",
          }}
        >
          {isVictory && (
            <p
              style={{
                color: "#2e7d32",
                fontWeight: "bold",
                fontSize: "1.2rem",
                margin: "0 0 15px 0",
              }}
            >
              Você venceu! Parabéns! 🎉
            </p>
          )}

          {isGameOver && !isVictory && (
            <p
              style={{
                color: "#d32f2f",
                fontWeight: "bold",
                fontSize: "1.1rem",
                margin: "0 0 15px 0",
              }}
            >
              Game Over! 😢 <br />
              <span
                style={{
                  color: "#555",
                  fontSize: "0.9rem",
                  fontWeight: "normal",
                }}
              >
                A palavra era <strong>{palavraSecreta}</strong>.
              </span>
            </p>
          )}

          <button
            onClick={resetGame}
            className="confirm-btn"
            style={{ padding: "12px 24px", fontSize: "1rem", width: "auto" }}
          >
            {isVictory ? "Jogar Novamente" : "Tentar Novamente"}
          </button>
        </div>
      )}
    </div>
  );
};

export default AdivinheGame;
