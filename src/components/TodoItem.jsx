function TodoItem({ task, onDelete }) {
  return (
    <li className="todo-item">
      {task.title}
      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;