import React,{useContext} from 'react'
import UserContextProvider from './Context/UserContextProvider'
import Profile from './components/profile'
import Login from './components/login'


function App() {

  return (
    <>
      <UserContextProvider>
        <h1>Welcome to AK industries private limited</h1>
        <Login/>
        <Profile/>
      </UserContextProvider>
    </>
  )
}

export default App
