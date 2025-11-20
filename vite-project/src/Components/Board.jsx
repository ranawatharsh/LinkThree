import React from 'react'
import Dots from './Dots';


function Board({size=5}) {
  return (
    <div className='Board'>
        {[...Array(size)].map((_,r)=>(
            <div className="row" key={r}>
           
            {[...Array(size)].map((_,c)=>(
            <Dots key={`${r}-${c}`}></Dots>
            ))}
             </div>
            ))}
    
    </div>
  );
}

export default Board
