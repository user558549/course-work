const initialState = {
	currentPlayer: "X",
	isGameEnded: false,
	isDraw: false,
	field: ["", "", "", "", "", "", "", "", ""],
	indexWin: null,
	WIN_PATTERNS: [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	],
};
// const WIN_PATTERNS = [
// 		[0, 1, 2],
// 		[3, 4, 5],
// 		[6, 7, 8], // Варианты побед по горизонтали
// 		[0, 3, 6],
// 		[1, 4, 7],
// 		[2, 5, 8], // Варианты побед по вертикали
// 		[0, 4, 8],
// 		[2, 4, 6], // Варианты побед по диагонали
// 	];
export const reducer = (state = initialState, { type, payload }) => {
	switch (type) {
		case "SET_CURRENT_PLAYER":
			return { ...state, currentPlayer: payload };
		case "SET_FIELD":
			return { ...state, field: payload };
		case "GAME_ENDED":
			return { ...state, isGameEnded: payload };
		case "INDEX_WIN":
			return { ...state, indexWin: payload };
		case "SET_IS_DRAW":
			return { ...state, isDraw: payload };
		case "RESTART_GAME":
			return initialState;

		default:
			return state;
	}
};
