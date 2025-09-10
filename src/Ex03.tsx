import React, { useState } from 'react'

type Color = {
    name: string
}

function ChangeColor() {
    const [color, setColor] = useState<Color>({name: "Black"})

    const handleChangeColor = () => {
        setColor({name: color.name == "Black" ? "red" : "Black"})
    }

  return (
    <>
        <h1 style={{color: color.name}}>Title document</h1>
        <button onClick={handleChangeColor}>Change Color</button>
    </>
  )
}

export default ChangeColor