import React, { useState, type ChangeEvent } from "react";
type City ={
  name: 
}

function Select() {
  const [state, setState] = useState("");

  const handleChangeOption = (event: ChangeEvent<HTMLSelectElement>) => {
    setState(event.currentTarget.value)
  };

  return (
    <>
      <h1>Thành phố: {state}</h1>
      <select onChange={handleChangeOption}>
        <option value="">-- Chọn --</option>
        <option value="HaNoi">Hà nội</option>
        <option value="HaNam">Hà Nam</option>
        <option value="NinhBinh">Ninh Bình</option>
        <option value="ThanhHoa">Thanh Hóa</option>
        <option value="NgheAn">Nghệ An</option>
      </select>
    </>
  );
}

export default Select;
