import React, { useState } from 'react'

function Toggle() {
    const [show, setShow] = useState(false);
    const [count, setCount] = useState(0);
    const [name,setName] = useState("This is personal please hide this...");
    const doa = () =>
    {
        setShow(!show);
        setCount(count+1);
        chg();
    };
    const chg = (name) =>
    {
        if(count===1){
            setName("close mee...😒😒");
        }
        else if(count===3)
        {
            setName("😡😡🤬🤬")
        }
        else if(count>5)
        {
            setName("Ada poda 🥱😤😤🙂‍↔️🙂‍↔️🙂‍↔️")
        }
    }



  return (
    <div>
        <button onClick={doa} >{show ? "Hide":  "Show"}</button>
        
        {show && <h1>{name}</h1>}
        
        
    </div>
  )
}

export default Toggle