import { useState } from "react"; 
import "./App.css";

// Componente principal do aplicativo
function App() {
  // Estado que representa o tabuleiro do jogo da velha (9 casas iniciando como null)
  const [board, setBoard] = useState(Array(9).fill(null));

  // Estado que controla de quem é a vez (true = "X", false = "O")
  const [xIsNext, setXIsNext] = useState(true);

  // Função chamada quando o jogador clica em uma casa
  function handleClick(index) {
    // Se a casa já estiver preenchida ou já houver um vencedor, não faz nada
    if (board[index] || calculateWinner(board)) return;

    // Cria uma cópia do tabuleiro atual
    const newBoard = board.slice();
    // Marca a jogada com "X" ou "O"
    newBoard[index] = xIsNext ? "X" : "O";
    // Atualiza o tabuleiro
    setBoard(newBoard);
    // Alterna o jogador
    setXIsNext(!xIsNext);
  }

  // Função que verifica se há um vencedor
  function calculateWinner(squares) {
    // Todas as combinações possíveis para vencer
    const lines = [
      [0, 1, 2], // primeira linha
      [3, 4, 5], // segunda linha
      [6, 7, 8], // terceira linha
      [0, 3, 6], // primeira coluna
      [1, 4, 7], // segunda coluna
      [2, 5, 8], // terceira coluna
      [0, 4, 8], // diagonal principal
      [2, 4, 6], // diagonal secundária
    ];

    // Percorre todas as combinações para ver se alguma tem 3 iguais
    for (let [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]; // Retorna "X" ou "O" vencedor
      }
    }
    return null; // Caso não haja vencedor ainda
  }

  // Verifica se já há um vencedor
  const winner = calculateWinner(board);

  // Define a mensagem de status exibida ao jogador
  const status = winner
    ? "Vencedor: " + winner
    : "Próximo jogador: " + (xIsNext ? "X" : "O");

  // Renderização do componente
  return (
    <div>
      <h1>Jogo da Velha</h1>

      {/* Tabuleiro: mapeia cada posição do array em um botão */}
      <div className="board">
        {board.map((square, i) => (
          <button 
            key={i} 
            className="square" 
            onClick={() => handleClick(i)} // Chama handleClick quando clicado
          >
            {square} {/* Mostra "X", "O" ou vazio */}
          </button>
        ))}
      </div>

      {/* Mensagem de status (quem joga ou quem venceu) */}
      <p>{status}</p>
    </div>
  );
}

export default App;