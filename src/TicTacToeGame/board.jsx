import React,{useState} from 'react';
import Square from './square';



const Board=()=>{

const [squares,setSquares]=useState(Array(9).fill(null));
const [xIsTurn,setIsXTurn]=useState(true);


const checkWinner=()=>{
        const lines=[
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        ];   
        for(let i=0;i<lines.length;i++){
            const [a,b,c]=lines[i];
            if(squares[a] && squares[a]===squares[b] && squares[a]===squares[c]){
                return squares[a];
            }
        }
        return null;
}                 

const handleReset=()=>{
    setSquares(Array(9).fill(null));
    setIsXTurn(true);
}

const winner=checkWinner();
        if(winner){
            return(
                <div className='board-container'>
                    <h1>{winner} is the winner <button onClick={handleReset} >Play Again</button> </h1>
                </div>
            );
}

const handleClick=(i)=>{

    if(squares[i] !== null){ 
        return;
     };
 const copy=[...squares];
 copy[i]=xIsTurn ? "X" : "O";
 setSquares(copy);
 setIsXTurn(!xIsTurn);
}

console.log("state",squares);

return (
<div className='board-container'>
    <h4>Player {xIsTurn? "X": "O"} please move ahead </h4>
   <div className='board-row'>
    <Square  onClick={()=> handleClick(0)} value={squares[0]}/>
    <Square onClick={()=> handleClick(1)} value={squares[1]}/>
    <Square onClick={()=> handleClick(2)} value={squares[2]}/>
   </div>
     <div className='board-row'>
    <Square onClick={()=> handleClick(3)} value={squares[3]}/>
    <Square onClick={()=> handleClick(4)} value={squares[4]}/>
    <Square onClick={()=> handleClick(5)} value={squares[5]}/>
   </div>
     <div className='board-row'>
    <Square onClick={()=> handleClick(6)} value={squares[6]}/>
    <Square onClick={()=> handleClick(7)} value={squares[7]}/>
    <Square onClick={()=> handleClick(8)} value={squares[8]}/>
   </div>
</div>
);
};

export default Board;   