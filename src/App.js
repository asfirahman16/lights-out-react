import { useState } from 'react';
import Grid from './components/Grid.jsx';
import {
    BOARD_SIZE,
    generateSolvableBoard,
    toggleLightAndNeighbors,
    checkWin,
} from './utils/lightsHelpers.js';

export default function App() {
    // History is an array of board states (each board is an array of booleans)
    const [history, setHistory] = useState(() => {
        const initialBoard = generateSolvableBoard(BOARD_SIZE, 10);
        return [initialBoard];
    });

    // Index into the history array
    const [currentMove, setCurrentMove] = useState(0);

    const currentBoard = history[currentMove];
    const hasWon = checkWin(currentBoard);
    const moveCount = currentMove;

    function handleLightClick(index) {
        // If already won, ignore further clicks
        if (hasWon) return;

        const nextBoard = toggleLightAndNeighbors(currentBoard, index, BOARD_SIZE);

        // Discard any "future" history if we went back in time
        const nextHistory = history.slice(0, currentMove + 1);
        nextHistory.push(nextBoard);

        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }

    function handleReset() {
        const newInitialBoard = generateSolvableBoard(BOARD_SIZE, 10);
        setHistory([newInitialBoard]);
        setCurrentMove(0);
    }

    function handleUndo() {
        if (currentMove === 0) return;
        setCurrentMove(currentMove - 1);
    }

    function jumpToMove(moveIndex) {
        setCurrentMove(moveIndex);
    }

    return ( <
        div className = "app" >
        <
        h1 > Lights Out < /h1>

        <
        div className = "status" > {
            hasWon ? ( <
                span className = "status-win" > 🎉You Win!🎉 < /span>
            ) : ( <
                span > Moves: { moveCount } < /span>
            )
        } <
        /div>

        <
        Grid size = { BOARD_SIZE }
        lights = { currentBoard }
        onLightClick = { handleLightClick }
        />

        <
        div className = "controls" >
        <
        button onClick = { handleReset } > New Game < /button> <
        button onClick = { handleUndo }
        disabled = { currentMove === 0 } >
        Undo <
        /button> <
        /div>

        <
        div className = "history" >
        <
        h2 > Move History < /h2> <
        ol > {
            history.map((_, moveIndex) => {
                const description =
                    moveIndex === 0 ? 'Go to start' : `Go to move #${moveIndex}`;
                return ( <
                    li key = { moveIndex } >
                    <
                    button onClick = {
                        () => jumpToMove(moveIndex) }
                    disabled = { moveIndex === currentMove } >
                    { description } { moveIndex === currentMove ? ' (current)' : '' } <
                    /button> <
                    /li>
                );
            })
        } <
        /ol> <
        /div> <
        /div>
    );
}