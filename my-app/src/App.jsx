import React from "react";
import Die from "./components/die"
import {nanoid} from "nanoid"
function App(){

  function DieNumber(){
return new Array(10)
  .fill()
  .map(()=>({
    value:Math.ceil( Math.random() * 6), 
    isHeld:false,
     id:nanoid()
    }))
  }
function hold(id){
  setDice(oldDice=>{
    return oldDice.map(die=>{
      return die.id===id ? {...die,isHeld: !die.isHeld}:
      die
    })
})
}
  function Rolling(){
   setDice(old =>
    old.map(die =>
        die.isHeld
            ? die
            : {
                ...die,
                value: Math.ceil(Math.random() * 6)
              }
    )
);
  }
  const[dice,setDice]=React.useState(DieNumber());
  const diceElements=dice.map(dicObj=>(<Die 
    key={dicObj.id} 
    value={dicObj.value} 
    isHeld={dicObj.isHeld}
     hold={()=>hold(dicObj.id)}
      />))
     
  return(
  <main>
<div className="dice-container">
   {diceElements}
</div>
<button className="roll" onClick={Rolling}>
  ROLL</button>
  </main>
)}
export default App;