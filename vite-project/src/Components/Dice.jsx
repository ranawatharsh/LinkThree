import React from 'react'
import { useState } from 'react'
function Dice() {
function onDiceclick(){
    const roll = Math.floor(Math.random() * 6) + 1;
    setdicevalue(roll);
}
  const[dicevalue,setdicevalue]=useState(null);  
  return (
    <div>
        <button onClick={onDiceclick}>{dicevalue}</button>
    </div>
  )
}

export default Dice
