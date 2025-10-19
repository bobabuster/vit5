import { useState, useEffect } from "react"

const NotHome = () => {
    const [counter, setCounter] = useState(0);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (counter < 0) {
            setCounter(0);
        } else if (counter >= 5) {
            setMessage("You passed 5!")
        }
    }
        , [counter])

    return ( 
        <>  
        <h1>Not Home Page</h1>
        <p>Counter: {counter}</p>
        <p>{message}</p>
        <button onClick={() => setCounter(counter + 1)}>increment</button>
        <button onClick={() => setCounter(counter - 1)}>decrement</button>
        </>
    )
};

export default NotHome;
