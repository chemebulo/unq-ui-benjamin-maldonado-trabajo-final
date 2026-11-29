import { useState } from 'react';
import { getTopScores, clearTopScores } from '../utils/leaderboardStorage';

export function RankingPage() {
	const [scores, setScores] = useState(() => getTopScores());

	const handleClear = () => {
		clearTopScores();
		setScores([]);
	};

	return (
		<main className="page-container">
			<div className="ranking-header">
				<h2>Top 10 Mejores Puntajes</h2>
				{scores.length > 0 && (
					<button
						type="button"
						className="btn-secondary"
						onClick={handleClear}
					>
						Limpiar ranking
					</button>
				)}
			</div>

			{scores.length === 0 ? (
				<p className="empty-chain">Aún no hay partidas registradas.</p>
			) : (
				<table className="ranking-table">
					<thead>
						<tr>
							<th>#</th>
							<th>Jugador</th>
							<th>Puntaje</th>
							<th>Palabras</th>
							<th>Fecha</th>
						</tr>
					</thead>
					<tbody>
						{scores.map((item, idx) => (
							<tr key={item.id}>
								<td>{idx + 1}</td>
								<td>{item.playerName || 'Anónimo'}</td>
								<td>
									<strong>{item.score} pts</strong>
								</td>
								<td>{item.wordsCount}</td>
								<td>{item.date}</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</main>
	);
}