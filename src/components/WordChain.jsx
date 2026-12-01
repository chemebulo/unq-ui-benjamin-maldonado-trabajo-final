export function WordChain({ words }) {
	if (words.length === 0) {
		return (
			<p className="empty-chain">
				Todavía no ingresaste palabras. El reloj de 15 segundos
				arrancará con la primera palabra válida y cada letra suma 1
				punto.
			</p>
		);
	}

	return (
		<div className="chain-container">
			{words.map((item, index) => {
				const text =
					typeof item === 'string'
						? item
						: item.word || item.text || '';
				const points =
					typeof item === 'string'
						? item.length
						: item.points ?? item.score ?? text.length;
				const prefix = text.slice(0, -1);
				const lastChar = text.slice(-1);
				const isLastWord = index === words.length - 1;

				return (
					<span key={`${text}-${index}`} className="word-chip">
						<span>
							{prefix}
							<span
								className={`chain-link-char ${isLastWord ? 'active-link' : ''}`}
							>
								{lastChar}
							</span>
						</span>
						<small>+{points}</small>
					</span>
				);
			})}
		</div>
	);
}