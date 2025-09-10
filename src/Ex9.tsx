import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./assets/style.css";

function Ex9() {
  return (
    <>
      <h1>Danh Sách Công Việc</h1>

      <form>
        <input
          type="text"
          name="todo"
          id="todo"
          placeholder="Nhập tên công việc"
        />
        <button>Thêm</button>
      </form>
      <p className="error">Tên công việc không được để trống</p>

      <div className="listTodo">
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
        <p>
          Công việc đã hoàn thành: <strong>0/4</strong>
        </p>
      </div>
    </>
  );
}

export default Ex9;
