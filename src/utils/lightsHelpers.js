export const BOARD_SIZE = 5;

/**
 * Create an empty board (all lights off).
 * @param {number} size
 * @returns {boolean[]}
 */
export function createEmptyBoard(size) {
    return new Array(size * size).fill(false);
}

/**
 * Toggle a light and its up/down/left/right neighbors.
 * Returns a new board (does not mutate original).
 * @param {boolean[]} board
 * @param {number} index
 * @param {number} size
 * @returns {boolean[]}
 */
export function toggleLightAndNeighbors(board, index, size) {
    const newBoard = board.slice();
    const row = Math.floor(index / size);
    const col = index % size;

    function toggleAt(r, c) {
        if (r < 0 || r >= size || c < 0 || c >= size) return;
        const idx = r * size + c;
        newBoard[idx] = !newBoard[idx];
    }

    toggleAt(row, col); // self
    toggleAt(row - 1, col); // up
    toggleAt(row + 1, col); // down
    toggleAt(row, col - 1); // left
    toggleAt(row, col + 1); // right

    return newBoard;
}

/**
 * Check if all lights are off.
 * @param {boolean[]} board
 * @returns {boolean}
 */
export function checkWin(board) {
    return board.every((cell) => !cell);
}

/**
 * Generate a guaranteed-solvable board by starting from
 * all-off and applying a number of random valid moves.
 * @param {number} size
 * @param {number} steps
 * @returns {boolean[]}
 */
export function generateSolvableBoard(size, steps = 10) {
    let board = createEmptyBoard(size);

    for (let i = 0; i < steps; i++) {
        const randomIndex = Math.floor(Math.random() * size * size);
        board = toggleLightAndNeighbors(board, randomIndex, size);
    }

    return board;
}