import React from 'react'

function Login() {
    const isLogin = true
  return (
    <div>
        {isLogin ? "welcome siva" : "login please"}
    </div>
  )
}

export default Login