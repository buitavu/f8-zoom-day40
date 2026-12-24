import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "../../libs/react-redux";
import TaskForm from "../../Component/taskForm";

function EditTask() {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [submiting, setSubmiting] = useState(false);
  const [error, setError] = useState("");

  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:3001/tasks/${id}`);
        if (response.status === 404) {
          navigate("/", { replace: true });
          return;
        }
        if (!response.ok) {
          throw new Error("Không thể lấy dữ liệu");
        }

        const result = await response.json();
        setValue(result.title);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id, navigate]);

  //Ham xu ly submit
  const handlerSubmit = async (title) => {
    // e.preventDefault();

    if (!value.trim()) {
      setError("Value không thể để trống");
      return;
    }

    try {
      setSubmiting(true);
      setError("");
      const response = await fetch(`http://localhost:3001/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
        }),
      });
      if (!response.ok) {
        throw new Error("Không thể cập nhật task");
      }

      const result = await response.json();
      dispatch({
        type: "UPDATE_TASK",
        payload: result,
      });

      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmiting(false);
    }
  };
  //Ham xu ly chang
  const handlerChange = (e) => {
    setValue(e.target.value);
    setError("");
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>EditTask</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <TaskForm
        key={value}
        initialData={{ title: value }}
        onSubmit={handlerSubmit}
        submitText="Update"
        isLoading={submiting}
      />
      <button type="button" onClick={() => navigate("/")}>
        Cancel
      </button>
      {/* <form action="" onSubmit={handlerSubmit}>
        <input
          value={value}
          placeholder="Enter..."
          type="text"
          onChange={handlerChange}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">{submiting ? "Updating..." : "Update"}</button>
        <button type="button" onClick={() => navigate("/")}>
          Canle
        </button>
      </form> */}
    </div>
  );
}

export default EditTask;
