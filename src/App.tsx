import { useState } from "react";
import { getRandomInt, secretWords } from "./lib";
import { motion } from "motion/react";

export default function App() {
  const [stage, setStage] = useState(1);

  const [playerCount, setPlayerCount] = useState<number>();
  const [impostor, setImpostor] = useState(0);

  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [reveal, setReveal] = useState(false);
  const [word, setWord] = useState<{
    first: string;
    second: string;
  }>();

  const handleStartGame = () => {
    if (!playerCount) {
      alert("Player count is required");
      return;
    }

    if (playerCount < 3) {
      alert("At least 3 players is required");
      return;
    }

    setImpostor(getRandomInt(playerCount));
    setWord(secretWords[getRandomInt(secretWords.length - 1)]);
    setStage(2);
  };

  const handleConfirm = () => {
    if (currentPlayer === playerCount) setStage(3);
    setCurrentPlayer((prev) => prev + 1);
    setReveal(false);
  };

  return (
    <main className="px-2 py-4">
      {stage === 1 && (
        <div className="text-center">
          <h1>Word Impostor Game</h1>
          <h2>Welcome to word impostor game</h2>

          <p>Let's play, how many will be playing?</p>
          <input
            className="input"
            type="text"
            placeholder="x Players"
            autoFocus
            value={playerCount ?? ""}
            onChange={(e) => setPlayerCount(Number(e.target.value))}
          />

          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartGame}
            className="btn btn-primary mt-2"
          >
            Start Game!
          </motion.button>
        </div>
      )}

      {stage === 2 && (
        <div className="text-center">
          {!reveal && (
            <>
              <h1>Pass to player {currentPlayer}</h1>
              <button
                onClick={() => setReveal(true)}
                className="btn btn-primary"
              >
                Reveal word
              </button>
            </>
          )}
          {reveal && (
            <>
              <h2>player {currentPlayer} your word is...</h2>
              <h2>
                {/* player may be assigned the first or second word,
                to make the word DB more variative esp for the devs */}
                {currentPlayer === impostor && <span className="text-sm font-normal text-red-700">you are the impostor! heres your word:</span>}
                <br />
                {currentPlayer === impostor
                  ? word?.[impostor % 2 === 0 ? "second" : "first"]
                  : word?.[impostor % 2 === 0 ? "first" : "second"]}
              </h2>

              <button
                onClick={handleConfirm}
                className="btn btn-outline"
              >
                Confirm
              </button>
            </>
          )}
        </div>
      )}

      {stage === 3 && (
        <div className="text-center">
          <h4>Discuss, Go another round or Pick the impostor!</h4>
          <button
            onClick={() => setStage(4)}
            className="btn btn-error"
          >
            End Game
          </button>
        </div>
      )}

      {stage === 4 && (
        <div className="text-center">
          <h2>The impostor is: player #{impostor}</h2>
          <button
            onClick={() => {
              setStage(1);
              setCurrentPlayer(1);
            }}
            className="btn btn-primary"
          >
            Play Again
          </button>
        </div>
      )}
    </main>
  );
}
