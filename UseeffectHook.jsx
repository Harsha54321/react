import React,{useEffect,useState} from "react";

export default function UseeffectHook() {
    const [count, setCount]=useState(0);
    useEffect(()=>{
        console.log("Component rendering");
    },[count]);
    useEffect(()=>{
        console.log(`count changed to:${count}`);
    },[count]);


    return(
        <div>
            <h2>Count:{count}</h2>
            <button onClick={()=>setCount(count+1)}>Increment</button>
        </div>
    )
}