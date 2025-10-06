import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [count2, setCount2] = useState(0)
  const[count3, setCount3] = useState(0)

    return (
      <>
      
        <div>
          <h1>Heading boi</h1>
          <h4>small heading</h4>
          <h6>smaller heading</h6>
          <p>lil regular shi</p>
          <a href="https://narea.dev">linky dinky</a>
          <ol>
            <li>first ordered shi</li>
            <li>2nd ordered shi</li>
          </ol>
          <ul>
            <li>unordered shi</li>
            <li>also unordered shi</li>
          </ul>
          <button onClick={()=> setCount3(count3 + 1)}>{count3}</button>

          <form>
            <input type = "text" placeholder="input type" />
            <button type = "submit">buttony</button>
          </form>
          <p>Hello <span style={{ color: "red" }}>Red Text</span></p>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ background: "lightblue", padding: "10px" }}>Item 1</div>
            <div style={{ background: "lightgreen", padding: "10px" }}>Item 2</div>
            <div style={{ background: "lightcoral", padding: "10px" }}>Item 3</div>
          </div>

        </div>

      

      </>
    )

  // return (
  //   <>
  //     <div>
  //       <a href="https://vite.dev" target="_blank">
  //         <img src={viteLogo} className="logo" alt="Vite logo" />
  //       </a>
  //       <a href="https://react.dev" target="_blank">
  //         <img src={reactLogo} className="logo react" alt="React logo" />
  //       </a>
  //       <button onClick={() => setCount2(count2 + 1)}>random ah button {count2}</button>
  //       <button onClick={() => setCount(count + 1)}>Add</button>
        
  //     </div>
  //     <h1>Vite + React</h1>
  //     <div className="card">
  //       <button onClick={() => setCount((count) => count + 1)}>
  //         count is {count}
  //       </button>
  //       <p>
  //         Edit <code>src/App.jsx</code> and save to test HMR
  //       </p>
  //     </div>
  //     <p className="read-the-docs">
  //       Click on the Vite and React logos to learn more
  //     </p>
  //   </>
  // )
}

export default App
