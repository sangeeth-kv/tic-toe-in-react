import React from 'react'
import Board from './component/Board'
import { useState } from 'react'
import calculateWinner from './helper/calculateWinner'

function App() {
    const [squares,setSquares]=useState(Array(9).fill(null))
    const [xIsNext,setXisNext]=useState(true)

    const handleClick=(i)=>{
        if(squares[i] || calculateWinner(squares))return 
        const nextSqares= squares.slice()
        nextSqares[i] = xIsNext? "X":"O";
        setSquares(nextSqares)
        setXisNext(!xIsNext)
    }

    const handleReset=()=>{
        setSquares(Array(9).fill(null));
        setXisNext(true);
    }

    const winner=calculateWinner(squares)
    const status= winner ? `Winner is : ${winner}`:`Next Player is ${xIsNext ? "X" : "O"}`
    // if(!status){
    //     status="No one wi"
    // }

    return (
    <div className='game'>
         <div className={status.startsWith("Winner")?"winner":"status"}>{status}</div>
         <Board squares={squares} onClick={handleClick}/>
         <button className='reset-button' onClick={handleReset}>Restart game</button>
    </div>
  )
}

export default App