import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch, useStore } from "../../libs/react-redux";
import { useEffect, useState } from "react";
import TaskItem from "../../Component/taskItems";

function TaskList() {
  const states = useSelector((state) => state.tasks);
  const loading = useSelector((state) => state.loading);
  const error = useSelector((state) => state.error);
  const [deletingId, setDeletingId] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTasks = async () => {
      dispatch({
        type: "SET_LOADING",
        payload: true,
      });
      try {
        const response = await fetch("http://localhost:3001/tasks");

        if (!response.ok) {
          throw new Error("Không thể tải danh sách task");
        }

        const result = await response.json();

        dispatch({
          type: "SET_TASKS",
          payload: result,
        });
      } catch (error) {
        dispatch({
          type: "SET_ERROR",
          payload: error.message,
        });
      }
    };
    fetchTasks();
  }, [dispatch]);

  async function handleDelete(id) {
    try {
      setDeletingId(id);
      const response = await fetch(`http://localhost:3001/tasks/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Delete task failed");
      }

      dispatch({
        type: "DELETE_TASK",
        payload: id,
      });
    } catch (error) {
      console.log("Delete error:", error);
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  // if (states.length === 0) {
  //   return <h2>Chưa có task nào</h2>;
  // }

  return (
    <div>
      <h2>Task Management</h2>
      <button onClick={() => navigate("/new-task")}>Create New Task</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {states.length === 0 ? (
        <h3>Chưa có task nào</h3>
      ) : (
        states.map((state) => (
          <TaskItem
            key={state.id}
            task={state}
            onEdit={(id) => navigate(`/${id}/edit`)}
            onDelete={handleDelete}
            isDeleting={deletingId === state.id}
          />
        ))
      )}

      {/* {states.map((state) => {
        return (
          <TaskItem
            key={state.id}
            task={state}
            onEdit={function (id) {
              navigate(`/${id}/edit`);
            }}
            onDelete={handleDelete}
            isDeleting={deletingId === state.id}
          />
         
        );
      })}  */}

      {/* <div key={state.id}>
            <h3>{state.title}</h3>
            <button onClick={() => navigate(`/${state.id}/edit`)}>Edit</button>
            <button onClick={() => handleDelete(state.id)}>Delete</button>
          </div> */}
    </div>
  );
}

export default TaskList;
