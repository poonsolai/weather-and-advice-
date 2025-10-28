import {useState} from "react"
import './Advice.css'
function Advice() {
 const [adviceval,setAdviceval] = useState("Click the button you get some advice");
 const [count,setCount] = useState(0);
 async function fetchAdvice(){
   const advice = await fetch("https://api.adviceslip.com/advice");
   const data = await advice.json();
   setAdviceval(data.slip.advice);
   setCount(count + 1);
 }

  return (
    <>
      <div id="container" className="col-md-6 col-8 mt-5">
        <h3>{adviceval}</h3>
        <button className="btn btn-outline-primary px-4 py-2 mt-2 rounded-3" onClick={fetchAdvice}>Get Advice</button>
        <h4 className="mt-3">Advice Count: {count}</h4>
      </div>
    </>
  )
}

export default Advice
