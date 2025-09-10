import React, { useState } from 'react'

function Toggle() {
    const [toggle, setToggle] = useState<boolean>(true)
    const handleChangeToggle = () =>{
        setToggle(toggle? false : true)
    }
  return (
    <div>
        <button onClick={handleChangeToggle}>Toggle</button>
        {toggle && <h1>Tieu de van ban</h1>}
    </div>
  )
}

export default Toggle