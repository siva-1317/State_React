import React from 'react'

function Notification() {
    const hasMessage = true
  return (
    <div>
        {hasMessage && <p>you have  a new msg</p>}
    </div>
  )
}

export default Notification