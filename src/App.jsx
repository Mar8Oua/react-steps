import { useState } from "react";
import './index.css'


 function message(step) {
  if (step === 1) return "step1 : Learn React ⚛️ ";
  if (step === 2) return "step2 : Apply for a job 💼";
  if (step === 3) return "step3 : Invest your new income  💰";
 }

 function App() {
  const [step, setstep] = useState(1) ;
  const [isopen, setisopen] = useState(false) ;
  const [showcard, setshowcard] = useState(false);
  const handclose = () => {
    setisopen(!isopen);
    setshowcard(!showcard);
  }
      return (
    <>
    <div className= {isopen ? "close" : "open"} onClick={ () => handclose()} > {isopen ? "Close" : "Open"} </div>
    {showcard && 
    <div className='card'>
      <div className='steps'> 
        <h4 className={step >= 1 ? "active" : ""}>1</h4>
        <h4 className={step >= 2 ? "active" : ""}>2</h4>
        <h4 className={step >= 3 ? "active" : ""}>3</h4>
      </div>
      <h4> {message(step)}</h4>
      <div className='buttons'>
         <button className={step >= 2 ? "active" : ""} onClick={ () => setstep(step-1)}>preview</button>
         <button className={step >= 3 ? "nonactive" : "active"} onClick={ () => setstep(step+1)}>next</button>
      </div>
    </div>
    }
    </>
  )
 }
  
export default App
 


