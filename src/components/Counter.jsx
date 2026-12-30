import { useState } from "react";
import MyButton from './MyButton.jsx';


function Counter(){
    const [count, setCount] = useState(0);
    return(
        <>
        <h1>{count}</h1>
        <MyButton text="Increase" color="lightgreen"
        onClick={() => setCount(count + 1)}
        />
        <MyButton text="Decrease" color="lightcoral"
        onClick={() => setCount(count - 1)}
        />
        </>
    ) ;
}

export default Counter ;