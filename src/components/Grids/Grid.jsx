import { useState } from "react";
import Card from "../Cards/Card";
import isWinner from "../../helper/checkWinner";
import "./Grid.css"

function Grid({ numberOfCards }) {
    const [board, setBoard] = useState(Array(numberOfCards).fill(""));
    const [turn, setTurn] = useState(true)  //ture->O ,false->X
    const [winner, setWinner] = useState(null);

    function play(index) {
        if (turn == true) {
            board[index] = "O";

        } else {
            board[index] = "X";
        }


        const win = isWinner(board, (turn) ? "O" : "X");
        if (win) {

            setWinner(win)
        }

        setBoard([...board]);
        setTurn(!turn);
    }
    function reset() {
        setBoard(Array(numberOfCards).fill(""));
        setTurn(true);
        setWinner(null);

    }

    return (
        <div>
            {(winner) && (<div>
                <h1 className="turn-highlight">Winner:{winner}</h1>
                <button className="reset" onClick={reset}> Reset Game</button>
            </div>)}

            <h1 className="turn-highlight">Current Turn:{(turn) ? "O" : "X"}</h1>
            <div className="grid">
                {board.map((el, idx) => <Card key={idx} gameEnd={winner ? true : false} onPlay={play} index={idx} player={el} />)}
            </div>

        </div>
    )
}
export default Grid;