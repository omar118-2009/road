import { useState } from "react";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
 
export default function App(){
  const [step , usestep]=useState(1)
  const [isopen , setopen]= useState(true)
  const date = new Date().toString
  function Handleprevoius(){
  if(step>1) usestep(step-1)
  }
  function HandleNext(){
     if(step<3)    usestep(step+1)
  }
  return (
    <>
<button className="close" onClick={()=> setopen(!isopen)}>&times;</button>
    {isopen===true ?(<div className="steps">
      <div className="numbers">
         <div className={step >= 1 ? 'active':""}>1</div>
         <div className={step >= 2 ? 'active':""}>2</div>
         <div className={step >= 3 ? 'active':""}>3</div>
      </div>
      <p className="message">{`Step:${step} ${messages[step-1]}`}</p>
      
      <div className="buttons">
        <button style={{backgroundColor: "#7950f2",color:"#fff"}} onClick={Handleprevoius}>Previous</button>
        <button style={{backgroundColor: "#7950f2",color:"#fff"}} onClick={HandleNext}>Next</button>
      </div>
 
    </div>)
    
    :null}
  </>)
}