import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card1 from './Components/card1'
function App() {
  let myobj={
    subject:"Physics"
  }
  return (
    <>
      <div className='text-5xl bg-amber-400 text-slate-800 p-4 rounded-2xl w-70 justify-self-center mb-5'>Ankit19GG</div>
      <Card1 sub={myobj.subject}/>
      <Card1 sub="Maths" subdetails="Abdabwduawbdbafbkwfjbaiwdohafo oihwijawiofaio"/>
    </>
  )
}

export default App
