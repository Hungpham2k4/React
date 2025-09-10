import React from "react";
import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function TodoItem() {
  return (
    <div className="todoItem">
      <input type="checkbox" name="task" id="task" />
      <label htmlFor="todoItem">Test</label>
      <button>
        <FontAwesomeIcon icon={faPen} />{" "}
      </button>
      <button>
        <FontAwesomeIcon icon={faTrash} />
      </button>
    </div>
  );
}

export default TodoItem;
