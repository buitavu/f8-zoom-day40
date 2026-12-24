function TaskItem({ task, onEdit, onDelete, isDeleting }) {
  // Xử lý Edit
  function handlerEdit() {
    onEdit(task.id);
  }

  // Xử lý Delete
  function handlerDelete() {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa task này?");

    if (confirmDelete) {
      onDelete(task.id);
    }
  }

  return (
    <div className="task-item">
      <h3>{task.title}</h3>

      <div className="task-actions">
        <button type="button" disabled={isDeleting} onClick={handlerEdit}>
          Edit
        </button>

        <button type="button" disabled={isDeleting} onClick={handlerDelete}>
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
