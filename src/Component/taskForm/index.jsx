import { useState, useEffect, useRef } from "react";

function TaskForm({ initialData, onSubmit, submitText, isLoading }) {
  const [value, setValue] = useState(initialData?.title || "");

  const [error, setError] = useState("");

  const inputRef = useRef(null);

  useEffect(function () {
    inputRef.current.focus();
  }, []);

  // Xử lý thay đổi input
  function handlerChange(e) {
    setValue(e.target.value);
    setError("");
  }

  // Xử lý submit
  function handlerSubmit(e) {
    e.preventDefault();

    const title = value.trim();

    // Validate
    if (!title) {
      setError("Title không được để trống");
      return;
    }

    setError("");

    // Gửi dữ liệu về component cha
    onSubmit(title);
  }

  return (
    <form onSubmit={handlerSubmit}>
      <fieldset disabled={isLoading}>
        <input
          ref={inputRef}
          type="text"
          value={value}
          placeholder="Enter task..."
          onChange={handlerChange}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">{isLoading ? "Loading..." : submitText}</button>
      </fieldset>
    </form>
  );
}

export default TaskForm;
