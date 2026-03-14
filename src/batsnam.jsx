import { useState } from "react"

export default
function Batman (){

    const [runs , setRuns] = useState(0)
    const [sixes , setSixes] = useState(0)

    const handleSinglerun =()=>{
        const newRun = runs +1
        setRuns(newRun)
    }


    const handleRunFour =()=>{
        const ubdateRunFour = runs+4
        setRuns(ubdateRunFour)
    }


    const hanldeRunSixes =()=>{
        const ubdateSixes = runs + 6
        setRuns(ubdateSixes)

        const countSix = sixes+1
        setSixes(countSix)
    }


    return(
    <div>
        <p>batsman : Bangla batsman</p>
        {
            runs>50 && <p>your score:'You get 50'</p>
        }
        <p>score:{sixes}</p>
        <h2>score :{runs} </h2>
        <button onClick={handleSinglerun} >single run</button>
        <button onClick={handleRunFour} >Four</button>
        <button onClick={hanldeRunSixes} >six</button>
    </div>)
}