import { useState } from "react"

function App() {
  const [color,setcolor]=useState("bg-White")
  
  return (
    <>
      <div className="w-screen h-screen flex flex-col justify-center" style={{backgroundColor:color}}>
        <div className='text-5xl text-blue-950 text-center'>Ankit19GG</div>
        <div className="flex flex-row justify-center mt-10">
          <button className="btn w-20 h-9 rounded-2xl bg-red-600 mr-2 border-2" onClick={()=>{setcolor("red")}}>Red</button>
          <button className="btn w-20 h-9 rounded-2xl bg-green-600 mr-2 border-2" onClick={()=>{setcolor("green")}}>Green</button>
          <button className="btn w-20 h-9 rounded-2xl bg-blue-600 mr-2 border-2" onClick={()=>{setcolor("blue")}}>Blue</button>
          <button className="btn w-20 h-9 rounded-2xl bg-yellow-300 mr-2 border-2" onClick={()=>{setcolor("yellow")}}>Yellow</button>
          <button className="btn w-20 h-9 rounded-2xl bg-purple-600 mr-2 border-2" onClick={()=>{setcolor("purple")}}>Purple</button>
          <button className="btn w-20 h-9 rounded-2xl bg-pink-600 mr-2 border-2" onClick={()=>{setcolor("pink")}}>Pink</button>
          <button className="btn w-20 h-9 rounded-2xl bg-white mr-2 border-2" onClick={()=>{setcolor("white")}}>White</button>
          <button className="btn w-20 h-9 rounded-2xl bg-black mr-2 text-white border-2 border-amber-50" onClick={()=>{setcolor("black")}}>Black</button>
        </div>

      </div>
    </>
  )
}

export default App
