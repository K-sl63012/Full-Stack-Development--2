import React, {useState} from "react";
import './App6Event.css';
function App6() {
    const [count,setCount]=useState(0);
    const [isDarkTheme, setIsdarkTheme] = useState(false);
    const handleIncrement =() => {
        setCount(count+1);
    };
    const handleDecrement = () => {
        if (count>0){
            setCount(count-1);
        }
    };
    const handleToggleTheme =() => {
        setIsdarkTheme(isDarkTheme);
    };
    return(
        <div className={`App ${isDarkTheme ? 'dark' : 'light'}`}>
            <h1>Button Clock Events Demo</h1>
            <p>Counter: {count}</p>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement}>Decrement</button>
            <button onClick={handleToggleTheme}>
                Switch to {isDarkTheme?'light':'Dark'} Theme
            </button>
            </div>
    );
}

export default App6;