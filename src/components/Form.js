import React, { useState } from 'react'

function Form() {
    const [name, setName] = useState("");
  return (
    <div>
        <input type='text' placeholder='enter the name' onChange={(e)=> setName(e.target.value)}/>
        <h1>Hello, {name} </h1>
    </div>
  )
}

export default Form