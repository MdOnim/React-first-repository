import { useState } from "react"

export default
function Count (){
const [count,setCount] = useState(0)
const handleClick =()=>{
    const newCount = count +1 
    setCount(newCount)
}

    return (
        <div>
            <p>count:{count}</p>
            <button onClick={handleClick}>add Count </button>
        </div>
    )
}