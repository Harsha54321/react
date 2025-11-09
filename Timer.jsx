import React,{useState,useEffect} from "react";

export default function Timer(){
    const [second,setSecond]=useState(0);
    const [isRunning, setIsRunning]=useState(false);
    useEffect(()=>{
        let intervalId;
        if(isRunning){
            intervalId=setInterval(()=>{
                setSecond((prev)=>prev+1);
            },1000
        );
        }
        return ()=>clearInterval(intervalId);
    },[isRunning]);

    const handleStart=(()=>{
        setIsRunning(true);
    })
    const handleStop=(()=>{
        setIsRunning(false);
    })
    const handleReset=(()=>{
        setSecond(0);
        setIsRunning(false);
    })


    return(
        <div>
            <h1>Time:{second}</h1>
            <button onClick={handleStart}>start</button>
            <button onClick={handleStop}>stop</button>
            <button onClick={handleReset}>reset</button>
        </div>
    )
}