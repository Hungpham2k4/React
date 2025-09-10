import React, { useState, type ChangeEvent } from "react";

function Ex05() {
  const [state, setState] = useState("");
  const handleChangeInput = (event: ChangeEvent<HTMLInputElement>) => {
    setState(event.target.value);
  };

  return (
    <>
        <input type="text" placeholder="nhập nọi dung" onChange={handleChangeInput} />
        <h1>{state}</h1>
    </>
  );
}

export default Ex05;
