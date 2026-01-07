import React, { useState} from 'react'

function Counter() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count+1);
    };
    const decrease = () => {
        if(count>0)
        {
            setCount(count-1);
        }        
    };

  return (
    <div>
        <button onClick={increment}>Add+</button>
        <h2>Count: {count}</h2>
        <button onClick={decrease} disabled={count===0}>min-</button>
    </div>
  )
}

export default Counter