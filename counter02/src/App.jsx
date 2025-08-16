import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {

let [count,setcount]=useState(0)




  return (
    <>
    <h1>Ankit19GG</h1>
    <h2>Counter value: {count}</h2>
    <button onClick={()=>{setcount(count+1)}}>Increase value</button>
    <br />
    <button onClick={()=>{if(count>0){setcount(count-1)}}}>Decrease Value</button>
    </>
  )
}


export default App