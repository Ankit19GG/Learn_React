import { useState } from 'react'
import './App.css'
import {Themeprovider} from './ContextAPI/usercontext'
import Themebtn from './Components/themebtn'
import Card from './Components/Card'
import { useEffect } from 'react'

function App() {
  const [theme,settheme]=useState("light")

  const lighttheme=()=>{settheme("light")}

  const darktheme=()=>{settheme("dark")}

  useEffect(() => {
    document.querySelector('html').classList.remove("light","dark")
    document.querySelector('html').classList.add(theme)
  }, [theme])
  
  return (
    <Themeprovider value={{theme,lighttheme,darktheme}}>
      <div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        <Themebtn/>
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                        <Card/>
                    </div>
                </div>
            </div>
    </Themeprovider>
  )
}

export default App
