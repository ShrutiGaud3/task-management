import { useDispatch } from "react-redux";
import { deleteTask, editTask, toggleTaskStatus } from "../feature/task/taskSlice";

 const TaskCard = ({ task }) => {
 
  const dispatch = useDispatch()

   const handleEdit = () => {
    dispatch(editTask(task)); 
  };

     const handleDelete = () => {
         
              dispatch(deleteTask(task._id));
          
      };

       const handleToggleStatus = () => {
              dispatch(toggleTaskStatus(task._id));
          };


      return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800 flex-1 pr-2">
              {task.title}
            </h3>
             <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                    task.status === 'completed' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                }`}>
                    {task.status === 'completed' ? 'Completed' : 'Pending'}
                </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {task.description}
          </p>
          
          <div className="flex flex-wrap gap-2">
            <button onClick={handleEdit} className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-md transition duration-200">
              Edit
            </button>
            <button onClick={handleToggleStatus} className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-md transition duration-200">
              Toggle Status
            </button>
            <button onClick={handleDelete} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-md transition duration-200">
              Delete
            </button>
          </div>
        </div>
      );
    };
export default TaskCard