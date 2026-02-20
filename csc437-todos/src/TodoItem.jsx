import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

function TodoItem({ id, name, isComplete, onToggle, onDelete }) {
  return (
    <li className="flex items-center justify-between py-1">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isComplete}
          onChange={() => onToggle(id)}
        />
        {name}
      </label>

      <button
        title="Delete task"
        onClick={() => onDelete(id)}
        className="text-gray-400 hover:text-gray-600"
      >
        <FontAwesomeIcon icon={faTrash} />
      </button>
    </li>
  );
}

export default TodoItem;