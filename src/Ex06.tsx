import React, { useState, type ChangeEvent } from "react";

function CounText() {
    const [state, setState] = useState(0)

    const handleChangeText = (event: ChangeEvent<HTMLTextAreaElement>) =>{
        setState(event.target.value.length)
    }
  return <>
    <textarea name="text" onChange={handleChangeText}></textarea>
    <h1>Count: {state}</h1>
  </>;
}

export default CounText;
