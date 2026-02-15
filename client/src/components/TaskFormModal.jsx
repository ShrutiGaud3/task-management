import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, updateTask } from "../feature/task/taskSlice";

const TaskFormModal = ({ onClose }) => {
  const dispatch = useDispatch();

  const {edit} = useSelector((state)=> state.task)

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");


   useEffect(() => {
    if (edit.isEdit && edit.task) {
      setTitle(edit.task.title || "");
      setDescription(edit.task.description || "");
    }
  }, [edit]);


 const handleSubmit = (e) => {
  e.preventDefault();

  if (!title || !description) return;

  if (edit.isEdit) {
    dispatch(updateTask({
      taskId: edit.task._id,
      formData: { title, description }
    }));
  } else {
    dispatch(addTask({ title, description }));
  }

  setTitle("");
  setDescription("");

  if (onClose) onClose();
};


  

  return (
    <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
           {edit.isEdit ? "Edit Task" : "Create New Task"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              rows="6"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition resize-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-200"
            >
              Create Task
            </button>
            <button
              type="button"
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition duration-200"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskFormModal;
