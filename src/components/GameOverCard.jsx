import { useState } from 'react';
import { saveGameScore, getSessionPlayer, setSessionPlayer } from '../utils/leaderboardStorage';
import { toast } from 'react-toastify';

export function GameOverCard({ score, wordsCount, onRestart }) {
	const [playerName, setPlayerName] = useState(() => getSessionPlayer());
	const [isSaved, setIsSaved] = useState(false);

	const handleSave = (e) => {
		e.preventDefault();
		if (isSaved) return;

		const name = playerName.trim();
		if (!name) {
			toast.error('Ingresá tu nombre para registrar el puntaje.');
			return;
		}

		saveGameScore(name, score, wordsCount);
		setSessionPlayer(name);
		setIsSaved(true);
		toast.success('¡Puntaje guardado exitosamente!');
	};

	return (
		<div className="gameover-card">
			<h2>
				<span>¡Tiempo agotado!</span>{' '}
				<span>Partida finalizada</span>
			</h2>

			<div className="gameover-details">
				<p>
					Palabras encadenadas: <strong>{wordsCount}</strong>
				</p>
				<p>
					Puntaje final: <strong>{score} puntos</strong>
				</p>
			</div>

			{!isSaved ? (
				<form className="save-score-form" onSubmit={handleSave}>
					<input
						type="text"
						className="word-input"
						placeholder="Tu nombre..."
						value={playerName}
						onChange={(e) => setPlayerName(e.target.value)}
						maxLength={20}
						required
					/>
					<button type="submit" className="btn-save-score">
						Guardar Puntaje
					</button>
				</form>
			) : (
				<p className="saved-confirmation">
					¡Puntaje registrado para <strong>{playerName}</strong>!
				</p>
			)}

			<button
				type="button"
				className="btn-restart-game"
				onClick={onRestart}
			>
				Jugar de nuevo
			</button>
		</div>
	);
}