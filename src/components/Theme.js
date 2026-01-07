import React, { useState } from 'react'
import Counter from './Counter';

function Theme() {
    const [isDark, setisDark] = useState(false);

    const chgTheme = () =>
    {
        setisDark(!isDark)
    }

    const Txt =  {
        backgroundColor: isDark ? '#0333' : 'rgba(172, 248, 248, 1)',
        color:isDark ? 'rgba(8, 255, 255, 1)' : 'rgba(7, 7, 7, 1)',
        minHeight:'100vh'
    }

  return (
    <div>
        <h1 style={Txt}>This is a {isDark ? "Dark" : "Light"} </h1>
        <button  onClick={chgTheme}>change {isDark ? "Light" : "Dark"}</button>
       

    </div> 
  )
}

export default Theme