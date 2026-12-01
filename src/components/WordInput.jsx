import { useState, useRef } from 'react';

const MAX_WORD_LENGTH = 22;

export function WordInput({ onSubmit, disabled, requiredLetter, isValidating }) {
	const [inputValue, setInputValue] = useState('');
	const inputRef = useRef(null);

	const handleSubmit = async (e) => {
		e.preventDefault();
		const success = await onSubmit(inputValue);
		if (success) {
			setInputValue('');
		}
		inputRef.current?.focus();
	};

	const letters = inputValue.toUpperCase().split('');
	const isInteractive = !disabled && !isValidating;

	return (
		<form className="word-tiles-form" onSubmit={handleSubmit}>
			<div
				className="tiles-board"
				onClick={() => inputRef.current?.focus()}
			>
				<input
					ref={inputRef}
					type="text"
					className="hidden-word-input"
					value={inputValue}
					onChange={(e) =>
						setInputValue(
							e.target.value
								.replace(/\s+/g, '')
								.slice(0, MAX_WORD_LENGTH)
						)
					}
					maxLength={MAX_WORD_LENGTH}
					disabled={!isInteractive}
					autoFocus
					autoComplete="off"
					autoCorrect="off"
					autoCapitalize="off"
					spellCheck={false}
					aria-label="Ingresar palabra"
				/>

				{letters.length === 0 ? (
					<div className="letter-tile tile-hint">
						<span>{requiredLetter || '?'}</span>
					</div>
				) : (
					letters.map((char, index) => (
						<div key={index} className="letter-tile tile-filled">
							<span>{char}</span>
						</div>
					))
				)}

				{isInteractive && letters.length < MAX_WORD_LENGTH && (
					<span className="board-caret" aria-hidden="true" />
				)}
			</div>

			<div className="tiles-actions">
				<div className="tiles-hint-group">
					<span className="tiles-hint-text">
						{requiredLetter
							? `Empezá con "${requiredLetter}" · Enter para enviar`
							: 'Escribí cualquier palabra · 1 punto por letra'}
					</span>
					{letters.length > 0 && (
						<span className="live-points-badge">
							+{letters.length}{' '}
							{letters.length === 1 ? 'pt' : 'pts'}
						</span>
					)}
				</div>

				<button
					type="submit"
					className="btn-primary"
					disabled={!isInteractive || !inputValue.trim()}
				>
					{isValidating ? 'Validando...' : 'Enviar'}
				</button>
			</div>
		</form>
	);
}