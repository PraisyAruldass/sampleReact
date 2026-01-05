
import React, { useState } from "react";

import './Counter.css';

function Counter(){

    //declaring state variable and state function using "useState()"
    //  count =0
    const[count,setCount]= useState(0);
    //To increment
    const increment = () =>{
        setCount(count + 1);
    }
    // To decrement
    const decrement = () =>{
        setCount(count - 1);
    }
    return(
        <div>
         
         <h2>Counter APP</h2>

         <h3>Count: {count}</h3>

         <button onClick={increment}>+</button>
         <button onClick={decrement} style={{margin:"10px"}}>-</button>


        </div>
    );
}

export default Counter;