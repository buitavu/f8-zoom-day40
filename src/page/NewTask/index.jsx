import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "../../libs/react-redux";
import TaskForm from "../../Component/taskForm";

function NewTask() {
  // const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlerSubmit = async (title) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:3001/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
        }),
      });

      if (!response.ok) {
        throw new Error("Không thể thêm task");
      }

      const result = await response.json();

      console.log("Task mới:", result);

      dispatch({
        type: "ADD_TASK",
        payload: result,
      });

      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // const handlerSubmit = async (title) => {
  //   // e.preventDefault();

  //   if (!value.trim()) {
  //     setError("Value ko đc để trống");
  //     return;
  //   }
  //   try {
  //     setLoading(true);
  //     setError("");

  //     const response = await fetch("http://localhost:3001/tasks", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         title: title,
  //       }),
  //     });

  //     if (!response.ok) {
  //       throw new Error("Không thể lấy dữ liệu");
  //     }

  //     const result = await response.json();

  //     dispatch({
  //       type: "ADD_TASK",
  //       payload: result,
  //     });
  //     navigate("/");
  //   } catch (err) {
  //     setError(err.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const hanhlerChange = (e) => {
  //   setValue(e.target.value);
  //   setError("");
  // };
  return (
    <div>
      <h2>New Task</h2>
      <TaskForm
        initialData={{ title: "" }}
        onSubmit={handlerSubmit}
        submitText="Create"
        isLoading={loading}
      />
      <button onClick={() => navigate("/")}>Cancel</button>
      {/* <form action="" onSubmit={handlerSubmit}>
        <input
          value={value}
          type="text"
          placeholder="Enter..."
          onChange={hanhlerChange}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit">{loading ? "Loanding..." : "submit"}</button>
      </form> */}
    </div>
  );
}

export default NewTask;
