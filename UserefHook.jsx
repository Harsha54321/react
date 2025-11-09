import React,{useState,useRef,useEffect} from "react";

export default function UserefHook(){

    const inputRef=useRef();

    const focusinput=()=>{
        inputRef.current.focus();
    }

    const [sec, setSec]=useState(0);
    const intervalRef=useRef()
    useEffect(()=>{
        intervalRef.current=setInterval(()=>{
            setSec((prev)=>prev+1);
        },1000)
        return()=>clearInterval(intervalRef.current)
    },[])

    const [newProductImg,setNewProductImg]=useState(true);
    const [imageURL,setImageURL]=useState("")
    const inputImg=useRef(0)
    const handleImage=(e)=>{
        const file=e.target.files[0]
        if(file){
            const preview=URL.createObjectURL(file)
            setImageURL(preview);
            setNewProductImg(false)
        }
    }

    return(
    
        <div>
            <h2>UserefHook</h2>
            <input type="text" placeholder="Name" ref={inputRef} />
            <button onClick={focusinput}>Focus</button>

            <p>Timer:{sec}</p>
            <button onClick={()=>clearInterval(intervalRef.current)}>Stop</button>

            <br />
            <input type="file" accept="image/*" ref={inputImg} hidden onChange={handleImage}/>
            {newProductImg?(
                <div className="container-img" onClick={()=>inputImg.current.click()} >upload image</div>
            ):(
                <img className
                ="Image" onClick={()=>inputImg.current.click()} src={imageURL} />
            )}
        </div>
        
    )
}