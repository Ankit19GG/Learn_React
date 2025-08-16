import { useEffect,useState } from "react";
//API key=51fc95c729003e76d4783b7345e1fcdc
function useCurrencyinfo(){
    useEffect(()=>{
        fetch(`https://api.exchangeratesapi.io/v1/latest?access_key=51fc95c729003e76d4783b7345e1fcdc`)
    },[])
}