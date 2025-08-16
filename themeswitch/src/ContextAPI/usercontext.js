import React, { useContext } from 'react'

const Usercontext=React.createContext({
    theme:"light",
    lighttheme:()=>{},
    darktheme:()=>{},
});

export const Themeprovider= Usercontext.Provider

export default function usetheme(){
    return(
        useContext(Usercontext)
    )
}