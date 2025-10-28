import Weather from "./Weather"
import Advice from "./Advice"
import "./App.css"

function App() {
  return (
    <>
    <div className="row" id="parent-node">
          <Weather />
          <Advice />
    </div>
      
    </>
  )
}

export default App
