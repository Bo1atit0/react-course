import { useState } from "react";
import PopUp from "./PopUp";

function Todo({ task, description }) {
  const [popUpVisible, setPopUpVisible] = useState(false);
  return (
    <>
      <div className="todo">
        <h2>{task}</h2>
        <p>{description}</p>
        <button onClick={() =>setPopUpVisible(true)}>Delete</button>
      </div>
      {popUpVisible && <PopUp heading={`Are you sure you want to delete ${task}?`}/>}
    </>
  );
}

export default Todo;
