import { useState } from 'react';
import { getTopScores, clearTopScores } from '../utils/leaderboardStorage';
import './RankingPage.css';

export function RankingPage() {
	const [scores, setScores] = useState(() => getTopScores());

	const handleClear = () => {
		clearTopScores();
		setScores([]);
	};

	return (
		<main className="page-container">
			<section className="arena-card">
				<div className="ranking-header">
					<div>
						<h2>Top 10 mejores puntajes</h2>
						<p className="ranking-subtitle">
							Mejores marcas guardadas en este navegador
						</p>
					</div>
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
					<div className="table-wrapper">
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
										<td>
											<span
												className={`rank-badge ${idx < 3 ? `rank-${idx + 1}` : ''}`}
											>
												{idx + 1}
											</span>
										</td>
										<td>{item.playerName || 'Anónimo'}</td>
										<td>
											<strong className="score-cell">
												{item.score} pts
											</strong>
										</td>
										<td>{item.wordsCount}</td>
										<td className="date-cell">{item.date}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</section>
		</main>
	);
}